import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import sharp from 'sharp';
const mocks = vi.hoisted(() => ({ create: vi.fn(), batch: vi.fn() }));
vi.hoisted(() => { process.env.ANTHROPIC_API_KEY = 'synthetic-test-key'; });
vi.mock('@anthropic-ai/sdk', () => ({ default: class { messages = { create: mocks.create, batches: { create: mocks.batch } }; } }));
vi.mock('../server/db', async () => (await import('./helpers/forbidden-database')).forbiddenDatabase());
vi.mock('../server/services/cost-tracker', () => ({ recordAICost: vi.fn(), isRequestCostAcceptable: () => true }));
import { summarizeDocument, createSummaryBatch } from '../server/services/document-summarizer';
import { extractImageText } from '../server/services/document-image-text';

async function image(format: 'png' | 'jpeg' | 'webp' = 'png') {
  const lines = ['Court document for a fictional test only.', 'My name is Avery Exampleton.', 'Email: avery@example.invalid', 'Phone: 202-555-0147', 'SSN: 123-45-6789', 'Hearing date: December 10, 2030.', '18 U.S.C. 1343 is a statutory reference.'];
  const svg = `<svg width="1400" height="600"><rect width="100%" height="100%" fill="white"/><g font-family="Arial" font-size="36" fill="black">${lines.map((line, i) => `<text x="40" y="${60 + i * 65}">${line}</text>`).join('')}</g></svg>`;
  return sharp(Buffer.from(svg)).toFormat(format).toBuffer();
}
function assertTextOnly(request: unknown, file: Buffer) {
  const serialized = JSON.stringify(request);
  expect(serialized).not.toContain('"type":"image"');
  expect(serialized).not.toContain(file.toString('base64'));
  for (const value of ['Avery Exampleton', 'avery@example.invalid', '202-555-0147', '123-45-6789', 'private-filename']) expect(serialized).not.toContain(value);
  expect(serialized).toContain('1343');
  expect(serialized).toContain('2030');
}
beforeAll(() => { execFileSync(process.execPath, ['scripts/privacy/prepare-ocr-models.mjs']); });
beforeEach(() => {
  mocks.create.mockReset(); mocks.batch.mockReset();
  mocks.create.mockResolvedValue({ content: [{ type: 'text', text: JSON.stringify({ summary: 'Summary', keyPoints: [], importantDates: [], legalTermsExplained: [], potentialConcerns: [], recommendedActions: [], documentType: 'general' }) }], usage: { input_tokens: 1, output_tokens: 1 } });
  mocks.batch.mockResolvedValue({ id: 'synthetic-batch', created_at: '2030-01-01' });
});
describe('real local image extraction before provider calls', () => {
  for (const lang of ['en','es','zh'] as const) it(`redacts the retained ${lang} Linux fixture in single and batch payloads`, async()=>{
    const file=readFileSync(`tests/fixtures/ocr/${lang}.png`);
    const extracted=await extractImageText(file);
    const name={en:'Avery Exampleton',es:'Ana Inventada',zh:'张小明'}[lang];
    expect(extracted.replace(/\s/g,'')).toContain(name.replace(/\s/g,''));
    const document={file,mimeType:'image/png',filename:'private-filename.png',language:lang};
    await summarizeDocument(document);await createSummaryBatch([document]);
    for(const request of [mocks.create.mock.calls.at(-1)?.[0],mocks.batch.mock.calls.at(-1)?.[0]]){
      const serialized=JSON.stringify(request);
      expect(serialized.replace(/\s/g,'')).not.toContain(name.replace(/\s/g,''));
      for(const identifier of ['example.invalid','202-555-0147','123-45-6789','private-filename'])expect(serialized).not.toContain(identifier);
      expect(serialized).toContain('1343');expect(serialized).toContain('2000e-2');expect(serialized).toContain('2030');
      expect(serialized).not.toContain('"type":"image"');expect(serialized).not.toContain(file.toString('base64'));
    }
  },120_000);
  for (let i=0;i<8;i++) it(`redacts names and birth dates in the retained Linux layout ${i} through real OCR`, async()=>{
    const file=readFileSync(`tests/fixtures/ocr/zh-split-${i}.png`);
    const extracted=await extractImageText(file);
    expect(extracted.replace(/\s/g,'')).toContain('张小明');expect(extracted).toContain('1990');
    const document={file,mimeType:'image/png',filename:'synthetic-layout.png',language:'zh' as const};
    await summarizeDocument(document);await createSummaryBatch([document]);
    for(const request of [mocks.create.mock.calls.at(-1)?.[0],mocks.batch.mock.calls.at(-1)?.[0]]){
      const payload=JSON.stringify(request);
      expect(payload).toContain('[REDACTED_NAME]');expect(payload).toContain('[REDACTED_DOB]');
      expect(payload.replace(/\s/g,'')).not.toContain('张小明');expect(payload).not.toContain('1990');
      expect(payload).toContain('2030');expect(payload).toContain('1343');expect(payload).toContain('2000e-2');
      expect(payload).not.toContain('"type":"image"');expect(payload).not.toContain(file.toString('base64'));
    }
  },120_000);
  it('preserves literal section symbols through actual OCR and redaction',async()=>{
    const file=readFileSync('tests/fixtures/ocr/citations.png');
    await summarizeDocument({file,mimeType:'image/png',filename:'citations.png'});
    const serialized=JSON.stringify(mocks.create.mock.calls.at(-1)?.[0]);
    expect(serialized).toContain('18 U.S.C. § 1343');expect(serialized).toContain('42 U.S.C. § 2000e-2');
  },120_000);

  for (const format of ['png', 'jpeg', 'webp'] as const) it(`redacts ${format} text and sends no image to the SDK`, async () => {
    const file = await image(format);
    // Confirm the fixture actually contains recognizable identifiers before testing removal.
    const extracted = await extractImageText(file);
    expect(extracted).toContain('Avery Exampleton');
    expect(extracted).toContain('avery@example.invalid');
    expect(extracted).toContain('123-45-6789');
    await summarizeDocument({ file, mimeType: `image/${format}`, filename: 'private-filename.png' });
    expect(mocks.create).toHaveBeenCalledOnce();
    assertTextOnly(mocks.create.mock.calls[0][0], file);
  }, 120_000);
  it('uses the same redacted text-only path for batches', async () => {
    const file = await image();
    await createSummaryBatch([{ file, mimeType: 'image/png', filename: 'private-filename.png' }]);
    expect(mocks.batch).toHaveBeenCalledOnce();
    assertTextOnly(mocks.batch.mock.calls[0][0], file);
  }, 120_000);
  it('rejects corrupt and blank images without contacting the provider', async () => {
    const blank = await sharp({ create: { width: 100, height: 100, channels: 3, background: 'white' } }).png().toBuffer();
    for (const file of [Buffer.from('corrupt fictional image'), blank]) {
      await expect(summarizeDocument({ file, mimeType: 'image/png', filename: 'private-filename.png' })).rejects.toThrow('Could not read');
    }
    expect(mocks.create).not.toHaveBeenCalled(); expect(mocks.batch).not.toHaveBeenCalled();
  }, 120_000);
  it('rejects excessive decoded dimensions and oversized input', async () => {
    const file = await sharp({ create: { width: 4000, height: 4000, channels: 3, background: 'white' } }).png().toBuffer();
    await expect(extractImageText(file)).rejects.toThrow('Could not read');
    await expect(extractImageText(Buffer.alloc(5 * 1024 * 1024 + 1))).rejects.toThrow('5 MB');
  }, 120_000);
});

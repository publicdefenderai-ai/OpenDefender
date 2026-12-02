import { beforeEach, expect, it, vi } from 'vitest';
const mocks = vi.hoisted(() => ({ run: vi.fn() }));
vi.mock('node:child_process', () => ({ execFile: mocks.run }));
import { extractImageText } from '../server/services/document-image-text';
beforeEach(() => { mocks.run.mockReset(); });
it('bounds the isolated process and refuses to queue more private uploads', async () => {
  let complete: (error: Error | null, stdout: string, stderr?: string) => void = () => {};
  const end = vi.fn();
  mocks.run.mockImplementation((_node, _args, options, callback) => {
    complete = callback;
    expect(options).toMatchObject({ timeout: 60_000, killSignal: 'SIGKILL', maxBuffer: 128 * 1024 });
    expect(Object.keys(options.env).sort()).toEqual(['LANG', 'PATH']);
    return { stdin: { on: vi.fn(), end } };
  });
  const pending = extractImageText(Buffer.from('synthetic image'));
  await expect(extractImageText(Buffer.from('second image'))).rejects.toThrow('busy');
  expect(end).toHaveBeenCalledWith(Buffer.from('synthetic image'));
  complete(new Error('synthetic sensitive decoder details'), '');
  await expect(pending).rejects.toThrow('Could not read this image locally');
  // The slot is released even after a killed/timed-out child.
  const next = extractImageText(Buffer.from('next image'));
  complete(null, JSON.stringify({ text: 'A sufficiently long synthetic document that can now be processed.' }), '');
  await expect(next).resolves.toContain('synthetic document');
});
it('rejects malformed child output without surfacing it', async () => {
  mocks.run.mockImplementation((_node, _args, _options, callback) => {
    queueMicrotask(() => callback(null, 'sensitive malformed result'));
    return { stdin: { on: vi.fn(), end: vi.fn() } };
  });
  await expect(extractImageText(Buffer.from('image'))).rejects.toThrow('Could not read this image locally.');
});
it('rejects a model-load failure even if the OCR engine returns partial text', async () => {
  mocks.run.mockImplementation((_node, _args, _options, callback) => {
    queueMicrotask(() => callback(null, JSON.stringify({ text: 'A long partial document from an incomplete model initialization.' }), 'Failed loading language'));
    return { stdin: { on: vi.fn(), end: vi.fn() } };
  });
  await expect(extractImageText(Buffer.from('image'))).rejects.toThrow('Could not read this image locally');
});

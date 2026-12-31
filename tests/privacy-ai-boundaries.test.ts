import chineseOcrLayouts from './fixtures/privacy/chinese-ocr-layouts.json';
import { beforeEach, describe, expect, it, vi } from 'vitest';
const mocks=vi.hoisted(()=>({ create:vi.fn(), batchCreate:vi.fn() }));
vi.hoisted(()=>{ process.env.ANTHROPIC_API_KEY='synthetic-test-key'; });
vi.mock('@anthropic-ai/sdk',()=>({default:class { messages={create:mocks.create,batches:{create:mocks.batchCreate}}; }}));
vi.mock('../server/db',async()=> (await import('./helpers/forbidden-database')).forbiddenDatabase());
vi.mock('../server/services/cost-tracker',()=>({recordAICost:vi.fn(),isRequestCostAcceptable:()=>true}));
import { summarizeDocument, createSummaryBatch, getSupportedFileTypes, answerDocumentQuestion, buildBoundedDocumentTextContent } from '../server/services/document-summarizer';
import { generateLetter } from '../server/services/letter-generator';
import { polishMitigationNarrative } from '../server/services/mitigation-polisher';
import { redactText } from '../server/services/pii-redactor';
const privateText='My name is Avery Exampleton. Email avery@example.invalid. Phone 202-555-0147. SSN 123-45-6789. Address 123 Fictional Street. DOB: 01/02/1990.';
function assertSanitized(){
 const request=JSON.stringify(mocks.create.mock.calls.at(-1)?.[0]);
 for(const value of ['Avery Exampleton','avery@example.invalid','202-555-0147','123-45-6789','123 Fictional Street','01/02/1990']) expect(request).not.toContain(value);
}
beforeEach(()=>{mocks.create.mockReset();mocks.batchCreate.mockReset();mocks.create.mockResolvedValue({content:[{type:'text',text:JSON.stringify({summary:'Summary',keyPoints:[],importantDates:[],legalTermsExplained:[],potentialConcerns:[],recommendedActions:[],documentType:'general',letter:'Letter',tips:[]})}],usage:{input_tokens:1,output_tokens:1}});});
describe('private input at actual SDK boundaries',()=>{
 it('uses the shared redactor for text documents and never sends the filename',async()=>{
  const result=await summarizeDocument({file:Buffer.from(privateText),mimeType:'text/plain',filename:'Avery-Exampleton-123-45-6789.txt'});
  assertSanitized();expect(JSON.stringify(mocks.create.mock.calls)).not.toContain('Avery-Exampleton');expect(result.extractedText).toBeUndefined();
 });
 it('rejects arbitrary letter answers and renders fixed choices without an SDK call',async()=>{
  await expect(generateLetter({letterType:'utility-hardship',answers:{[privateText]:privateText}})).rejects.toThrow();
  await generateLetter({letterType:'utility-hardship',answers:{response:'written'}});
  expect(mocks.create).not.toHaveBeenCalled();
 });
 it('redacts mitigation text while retaining the no-added-facts guard',async()=>{
  mocks.create.mockResolvedValueOnce({content:[{type:'text',text:'community support'}],usage:{input_tokens:1,output_tokens:1}});
  const result=await polishMitigationNarrative({clientName:'Avery Exampleton',additionalContext:privateText+' community support'});
  assertSanitized();expect(result).toMatchObject({success:true,polishedText:'community support'});
 });
 it('rejects free-form document questions without any SDK call',async()=>{
  await expect(answerDocumentQuestion({extractedText:privateText,question:privateText,conversationHistory:[],documentType:'general',language:'en'})).rejects.toThrow('no longer available');
  expect(mocks.create).not.toHaveBeenCalled();
 });
 it('recognizes explicitly labelled Spanish and Chinese identifiers',()=>{
  expect(redactText('Nombre: María García. Email maria@example.invalid. Fecha de nacimiento: 01/02/1990.')).not.toMatch(/María García|maria@example|01\/02\/1990/);
  expect(redactText('姓名：张三，出生日期：1990年1月2日。')).not.toMatch(/张三|1990/);
 });
 it('preserves legal references and uses an opaque upload label',()=>{
  const text=redactText('18 U.S.C. § 1343. Hearing on December 10, 2030.');
  expect(text).toContain('1343');expect(text).toContain('2030');
  expect(JSON.stringify(buildBoundedDocumentTextContent(text,'private-name.txt'))).not.toContain('private-name');
 });
});

const legalText = 'Charged with PC 12022 and HS 11350; prior VC 23152 in case CR1234567.\nCharge name: Theft of property.\nFilename: court-notice.txt';
it('preserves code citations, case numbers and non-person name labels', () => {
 expect(redactText(legalText)).toBe(legalText);
 expect(redactText('Name: Avery Exampleton.\nZIP: 90210. DL: A1234567.')).not.toMatch(/Avery Exampleton|90210|A1234567/);
});
it('preserves legal identifiers at the document SDK boundary while redacting personal data', async () => {
 await summarizeDocument({file:Buffer.from(legalText+'\n'+privateText),mimeType:'text/plain',filename:'notice.txt'});
 assertSanitized();expect(JSON.stringify(mocks.create.mock.calls.at(-1))).toContain('PC 12022');expect(JSON.stringify(mocks.create.mock.calls.at(-1))).toContain('CR1234567');
 assertSanitized();expect(JSON.stringify(mocks.create.mock.calls.at(-1))).toContain('HS 11350');expect(JSON.stringify(mocks.create.mock.calls.at(-1))).toContain('Charge name: Theft of property.');
});
it.each(['image/gif'])('rejects %s in single and batch services before any SDK call',async mimeType=>{
 const document={file:Buffer.from('synthetic private image'),mimeType,filename:'private-image'};
 await expect(summarizeDocument(document)).rejects.toThrow('Unsupported file type');
 await expect(createSummaryBatch([document])).rejects.toThrow('Unsupported file type');
 expect(mocks.create).not.toHaveBeenCalled();expect(mocks.batchCreate).not.toHaveBeenCalled();
 expect(getSupportedFileTypes().map(t=>t.mimeType)).not.toContain(mimeType);
});

// Synthetic reproduction from the Linux OCR assessment; no real client information.
const chineseOcrText = '本 文件 仅 用 于 虚构 的 文字 识别 测试 。\n我 的 姓名 是 张 小 明 。\n开庭 日 期 : 2030 年 12 月 10 日 。\n18 U.S.C. § 1343\n42 U.S.C. § 2000e-2';
it.each(['姓名：张小明。','姓名 是 张 小 明 。','姓 名 ： 张 小 明。','名 字 是 张\t小\t明。','我 叫 张\u00a0小\u3000明。','姓名：阿布·卡迪尔。'])('redacts spaced Chinese name fields: %s',text=>{
 const result=redactText(text);expect(result).toContain('[REDACTED_NAME]');expect(result.replace(/\s/g,'')).not.toMatch(/张小明|阿布·卡迪尔/);
});
it('keeps unlabelled Chinese context, hearing dates and legal identifiers unchanged',()=>{
 const context='开庭 日 期 : 2030 年 12 月 10 日 。\n18 U.S.C. § 1343\n42 U.S.C. § 2000e-2\nPC 12022; HS 11350; CR1234567';
 expect(redactText(context)).toBe(context);
 const result=redactText(chineseOcrText);expect(result).toContain('本 文件 仅 用 于 虚构 的 文字 识别 测试 。');expect(result).toContain('2030 年 12 月 10 日');expect(result).toContain('18 U.S.C. § 1343');expect(result.replace(/\s/g,'')).not.toContain('张小明');
});
it('removes the observed spaced name before both synchronous and batch provider payloads',async()=>{
 const document={file:Buffer.from(chineseOcrText),mimeType:'text/plain',filename:'synthetic-chinese.txt',language:'zh' as const};
 mocks.batchCreate.mockResolvedValue({id:'synthetic-batch',created_at:'2030-01-01'});
 await summarizeDocument(document);await createSummaryBatch([document]);
 for(const request of [mocks.create.mock.calls.at(-1)?.[0],mocks.batchCreate.mock.calls.at(-1)?.[0]]){
  const serialized=JSON.stringify(request);expect(serialized).toContain('[REDACTED_NAME]');expect(serialized.replace(/\s/g,'')).not.toContain('张小明');expect(serialized).toContain('18 U.S.C. § 1343');expect(serialized).toContain('42 U.S.C. § 2000e-2');
 }
});

const chineseNameLineBreaks = ['姓名:\n张小明','姓名\n张小明','姓名：\r\n张 小 明','姓名 是\n张小明','姓名\n是 张 小 明','姓 名： 是\r\n 张\t小\t明','我 叫\n张小明','名字\r张小明'];
it.each(chineseNameLineBreaks)('redacts a name separated from its label or connector by one line break: %s',input=>{
 const result=redactText(input);expect(result).toContain('[REDACTED_NAME]');expect(result.replace(/\s/g,'')).not.toContain('张小明');
});
it('redacts an adjacent birth date before name matching can consume its label',()=>{
 const result=redactText('姓名:张小明出生日期:1990年5月1日');
 expect(result).toContain('[REDACTED_NAME]');expect(result).toContain('[REDACTED_DOB]');expect(result).not.toMatch(/张小明|1990|5月1/);
});
it('does not join unrelated paragraphs after an empty name label',()=>{
 const input='姓名:\n\n法律引用：18 U.S.C. § 1343\n开庭日期：2030年12月10日';
 expect(redactText(input)).toBe(input);
});
it.each(chineseNameLineBreaks)('removes multiline names at both actual provider boundaries: %s',async input=>{
 const document={file:Buffer.from(input+'\n出生日期:1990年5月1日\n开庭日期:2030年12月10日\n18 U.S.C. § 1343; PC 12022; CR1234567'),mimeType:'text/plain',filename:'synthetic-form.txt',language:'zh' as const};
 mocks.batchCreate.mockResolvedValue({id:'synthetic-batch',created_at:'2030-01-01'});
 await summarizeDocument(document);await createSummaryBatch([document]);
 for(const request of [mocks.create.mock.calls.at(-1)?.[0],mocks.batchCreate.mock.calls.at(-1)?.[0]]){
  const payload=JSON.stringify(request);expect(payload).toContain('[REDACTED_NAME]');expect(payload).toContain('[REDACTED_DOB]');expect(payload.replace(/\s/g,'')).not.toContain('张小明');expect(payload).not.toContain('1990');
  for(const retained of ['2030年12月10日','18 U.S.C. § 1343','PC 12022','CR1234567'])expect(payload).toContain(retained);
 }
});

// Exact synthetic Linux OCR output, including blank lines and a misrecognized date bracket.
it.each(chineseOcrLayouts)('removes observed OCR name and DOB at both provider boundaries: $id', async ({text}) => {
 const document={file:Buffer.from(text),mimeType:'text/plain',filename:'synthetic-layout.txt',language:'zh' as const};
 mocks.batchCreate.mockResolvedValue({id:'synthetic-batch',created_at:'2030-01-01'});
 await summarizeDocument(document);await createSummaryBatch([document]);
 for (const request of [mocks.create.mock.calls.at(-1)?.[0],mocks.batchCreate.mock.calls.at(-1)?.[0]]) {
  const payload=JSON.stringify(request);
  expect(payload).toContain('[REDACTED_NAME]');expect(payload).toContain('[REDACTED_DOB]');
  expect(payload.replace(/\s/g,'')).not.toContain('张小明');expect(payload).not.toContain('1990');
  expect(payload).toContain('2030 年 12 月 10 日');expect(payload).toContain('18 U.S.C. 1343');expect(payload).toContain('42 U.S.C. 2000e-2');
 }
});
it.each(['法律引用：18 U.S.C. § 1343','开庭日期：2030年12月10日','这段文字说明案件的审理过程'])('does not consume a different field or paragraph after an empty name label: %s', context => {
 const input='姓名:\n\n'+context;
 expect(redactText(input)).toBe(input);
});

it('handles many CRLF blank lines without reinterpreting CRLF as two competing separators',()=>{
 const input='\u59d3\u540d:'+ '\r\n'.repeat(300) + '18 U.S.C. \u00a7 1343';
 expect(redactText(input)).toBe(input);
});

describe('multilingual identifiers in provider requests', () => {
  const examples = [
    ['A-Number: A123-456-789', '123', 'ID'],
    ['USCIS # 119887766', '119887766', 'ID'],
    ['A 011 223 344', '223', 'ID'],
    ['A# 09876543', '09876543', 'ID'],
    ['A7654321', '7654321', 'ID'],
    ['Número de registro de extranjero: 987654321', '987654321', 'ID'],
    ['外国人登记号码：１２３４５６７８９', '１２３４５６７８９', 'ID'],
    ['Passport number is X23233456', 'X23233456', 'PASSPORT'],
    ['Pasaporte n.º MX0987654', 'MX0987654', 'PASSPORT'],
    ['护 照 号 码 ： E 1 2 3 4 5 6 7 8', 'E12345678', 'PASSPORT'],
    ["Driver's Licence No. QX-8765123", '8765123', 'ID'],
    ['DL #: F123-4567-8901', '8901', 'ID'],
    ['Licencia de conducir: ZX4215687', 'ZX4215687', 'ID'],
    ['驾驶证号：B7823512', 'B7823512', 'ID'],
    ['Dirección: Calle de la Aurora 427, Piso 2, Madrid', 'Aurora', 'ADDRESS'],
    ['Vivo en la Calle Nube 672.', 'Nube', 'ADDRESS'],
    ['Domicilio: 456 Avenida del Bosque, apartamento 23', 'Bosque', 'ADDRESS'],
    ['住 址：北 京 市 海 淀 区 青 云 路 88 号 3 栋 102 室。', '青云', 'ADDRESS'],
    ['上海市浦东新区云杉路567号3单元', '云杉', 'ADDRESS'],
    ['Nombre del cliente: Zuleima Pérez del Valle', 'Valle', 'NAME'],
    ['Me llamo Zuleima Pérez y vivo en Madrid.', 'Zuleima', 'NAME'],
    ['Client: Riven Exampleton', 'Exampleton', 'NAME'],
    ['Respondent: Ji-Hyun Quill', 'Quill', 'NAME'],
    ['被告人：王小文', '王小文', 'NAME'],
  ];
  it.each(examples)('masks %s without swallowing the next field', (input, secret, kind) => {
    const result = redactText(input + '; 18 U.S.C. § 1343\nHearing: 2030-10-12');
    expect(result.replace(/\s/g, '')).not.toContain(secret);
    expect(result).toContain('[REDACTED_' + kind + ']');
    expect(result).toContain('18 U.S.C. § 1343');
    expect(result).toContain('2030-10-12');
  });

  const passage = [
    'A-Number: A123-456-789; Passport No. QZ4331122; Licencia de conducir: ZX4215687',
    'Nombre del cliente: Zuleima Pérez del Valle. Dirección: Calle de la Aurora 427, Piso 2, Madrid',
    '住址：北京市海淀区青云路88号3栋102室。护照号码：E12345678；驾驶证号：B7823512',
    'Client: Riven Exampleton; 被告人：王小文。 Hearing: 2030-10-12. 18 U.S.C. § 1343.',
    'community support',
  ].join('\n');
  function checkRequests(requests: unknown[]) {
    expect(requests.length).toBeGreaterThan(0);
    const sent = JSON.stringify(requests);
    for (const secret of ['123-456', '789', 'QZ4331122', 'ZX4215687', 'Zuleima', 'Pérez', 'Valle', 'Aurora', '427', 'Madrid', '海淀', '青云', '102室', 'E12345678', 'B7823512', 'Exampleton', '王小文']) {
      expect(sent).not.toContain(secret);
    }
    for (const retained of ['community support', '18 U.S.C. § 1343', '2030-10-12']) expect(sent).toContain(retained);
  }

  it('protects single and batch summaries', async () => {
    const document = { file: Buffer.from(passage), mimeType: 'text/plain', filename: 'synthetic-form.txt' };
    mocks.batchCreate.mockResolvedValue({ id: 'synthetic-batch', created_at: '2030-01-01' });
    await summarizeDocument(document);
    await createSummaryBatch([document]);
    checkRequests(mocks.create.mock.calls);
    checkRequests(mocks.batchCreate.mock.calls);
  });

  it('protects the mitigation narrative, including repeated client names', async () => {
    mocks.create.mockResolvedValueOnce({content:[{type:'text',text:'community support'}],usage:{input_tokens:1,output_tokens:1}});
    const result = await polishMitigationNarrative({clientName:'Vesper Testwell', additionalContext:'VESPER   TESTWELL has ' + passage});
    expect(result.success).toBe(true);
    checkRequests(mocks.create.mock.calls);
    expect(JSON.stringify(mocks.create.mock.calls)).not.toMatch(/Testwell/i);
  });

  it('keeps names on the local attorney document but out of generated sections', async () => {
    const {generateDocument, clearSessionDocuments} = await import('../server/services/attorney-docs/document-generator');
    const sessionId = 'synthetic-privacy';
    try {
      const doc = await generateDocument({sessionId, templateId:'motion-to-continue', jurisdiction:'CA', courtType:'state', formData:{
        courtName:'Trial Court', caseNumber:'CR1234567', defendantName:'Vesper Testwell', currentHearingDate:'2030-10-12',
        currentHearingTime:'09:00', hearingType:'trial', primaryReason:'other', priorContinuances:'0', custodyStatus:'out_of_custody',
        speedyTrialWaiver:'not_applicable', oppositionPosition:'unknown', attorneyName:'Tavi Demoquill',
        address:'Sample address', phone:'202-555-0147', email:'legal@example.invalid',
        reasonExplanation:'VESPER TESTWELL and Tavi Demoquill requested community support.\n' + passage,
      }});
      expect(JSON.stringify(doc.sections)).toContain('Vesper Testwell');
      checkRequests(mocks.create.mock.calls);
      expect(JSON.stringify(mocks.create.mock.calls)).not.toMatch(/Testwell|Demoquill/i);
    } finally {
      clearSessionDocuments(sessionId);
    }
  });
});

it('keeps hearing dates, license discussion and non-person headings intact', () => {
  const text = 'Passport renewal is pending. The court denied a license in 2023.\nCharge name: Theft of property.\n证人在法庭作证。';
  expect(redactText(text)).toBe(text);
  const fields = redactText('出生日期：【1990】年5月1日 18 U.S.C. § 1343\n住址：北京市海淀区青云路88号，开庭日期2030年1月1日');
  expect(fields).toContain('18 U.S.C. § 1343');
  expect(fields).toContain('开庭日期2030年1月1日');
  expect(fields).not.toMatch(/1990|青云/);
  expect(redactText('DOB: 1990-01-02. Driver’s license # is D4523901.')).not.toMatch(/1990|D4523901/);
});

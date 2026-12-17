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
import { redactText, redactCaseDetails } from '../server/services/pii-redactor';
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

describe('Chinese names in narratives', () => {
  it.each([
    '证人曾拒绝作证', '被告人向检察官说明了案情', '被告人于法院门口等候',
    '被告于当天出庭', '被告于十月出庭', '被告于五日出庭', '被告于月底出庭', '于五日', '于月底',
    '被告人于该日出庭', '被告人於當天出庭', '被告人于十二月出庭', '被告人于二十五号出庭',
    '被告向他表示同意', '被告向她表示同意', '证人曾说他看到了', '被告曾被捕。', '万一他不出庭',
    '（武汉）', '（安徽）', '毒品、武器、现金', '犯罪时间、地点、金额', '文件还没有签字',
    '被告人曾被捕。', '证人曾说她看到了', '嫌疑人向你表示同意', '（武器）和“现金”', '案件、金额、地点',
  ])('keeps factual context intact in %s', text => expect(redactText(text)).toBe(text));

  it.each([
    '王会明', '张无忌', '李在明', '王志能', '刘应明', '陈非凡', '王會明', '張無忌', '李明远',
  ])('keeps the full name masked for %s in a person context', name => {
    for (const verb of ['吃饭', '认为', '指出', '告诉', '乘车', '']) {
      const text = '我和' + name + verb + '。';
      const expected = '我和[REDACTED_NAME]' + verb + '。';
      expect(redactText(text)).toBe(expected);
      expect(redactText(expected)).toBe(expected);
    }
  });

  it.each([
    ['我和李明远吃饭','我和[REDACTED_NAME]吃饭'],
    ['被告人王志能指出','被告人[REDACTED_NAME]指出'],
    ['证人李在明搭乘地铁','证人[REDACTED_NAME]搭乘地铁'],
    ['我和王芳会出庭','我和[REDACTED_NAME]会出庭'],
    ['证人王芳能作证','证人[REDACTED_NAME]能作证'],
    ['证人王芳、李四、陈三、张五都出庭','证人[REDACTED_NAME]、[REDACTED_NAME]、[REDACTED_NAME]、[REDACTED_NAME]都出庭'],
    ['证人王芳、李四都出庭','证人[REDACTED_NAME]、[REDACTED_NAME]都出庭'],
  ])('protects names without consuming the verb in %s', (text,expected) => expect(redactText(text)).toBe(expected));

  it.each([
    ...'关關汤湯武乔喬文聂聶柳包甘祝翁季伍麦麥区區甄霍岳柯纪紀',
    '司徒', '东方', '東方', '皇甫', '公孙', '公孫', '令狐',
  ])('covers surname %s in person context', surname => {
    expect(redactText('证人'+surname+'明远看到。')).toBe('证人[REDACTED_NAME]看到。');
  });

  it.each([
    '被告于上午出庭', '被告于下周出庭', '周一出庭', '律师马上出庭', '万一不能出庭',
    '被告向我说明情况', '被告于周日出庭', '律師馬上出庭', '週五出庭', '週末出庭',
    ...['方面','于是','安排','常常','高法','江苏','江蘇','上午','下午','晚上','凌晨','当晚','同日','本周','上周','下周','白天'].map(word => '被告'+word+'出庭'),
  ])('preserves non-name expressions in %s', text => expect(redactText(text)).toBe(text));

  it.each([
    ['证人张三和李四都出庭', '证人[REDACTED_NAME]和[REDACTED_NAME]都出庭'],
    ['证人王芳、李明远都出庭', '证人[REDACTED_NAME]、[REDACTED_NAME]都出庭'],
    ['李明远对我说', '[REDACTED_NAME]对我说'],
    ['被告人李明远被判有罪', '被告人[REDACTED_NAME]被判有罪'],
    ['证人李明远看到了', '证人[REDACTED_NAME]看到了'],
    ['后来李明远说', '后来[REDACTED_NAME]说'],
    ['李明远还没有', '[REDACTED_NAME]还没有'],
    ['“李明远”说', '“[REDACTED_NAME]”说'],
    ['证人（李明远）', '证人（[REDACTED_NAME]）'],
    ['「李明遠」說', '「[REDACTED_NAME]」說'],
    ['证人王芳说。', '证人[REDACTED_NAME]说。'],
    ['我和王芳都出庭', '我和[REDACTED_NAME]都出庭'],
    ['我和周一鸣一起', '我和[REDACTED_NAME]一起'],
    ['证人张国才说', '证人[REDACTED_NAME]说'],
    ['我和王才一起', '我和[REDACTED_NAME]一起'],
    ['我叫张国才说', '我叫[REDACTED_NAME]说'],
  ])('keeps the predicate when redacting %s', (input, expected) => {
    expect(redactText(input)).toBe(expected);
    expect(redactText(expected)).toBe(expected);
  });

  it.each([
    ['我和李明远一起去了法院。', '我和[REDACTED_NAME]一起去了法院。'],
    ['我和李明远去了法院。', '我和[REDACTED_NAME]去了法院。'],
    ['李明远和我一起出庭。', '[REDACTED_NAME]和我一起出庭。'],
    ['我和李明远在法院见面。', '我和[REDACTED_NAME]在法院见面。'],
    ['我叫张三未能按时出庭。', '我叫[REDACTED_NAME]未能按时出庭。'],
    ['我和李明远都没有出庭。', '我和[REDACTED_NAME]都没有出庭。'],
    ['律师王小明表示无异议。', '律师[REDACTED_NAME]表示无异议。'],
    ['我与李明远见面了。', '我与[REDACTED_NAME]见面了。'],
    ['张三从未出庭。', '[REDACTED_NAME]从未出庭。'],
    ['张三未出庭。', '[REDACTED_NAME]未出庭。'],
    ['王芳昨天没有出庭。', '[REDACTED_NAME]昨天没有出庭。'],
    ['证人王芳不出庭。', '证人[REDACTED_NAME]不出庭。'],
    ['被告王芳没出庭。', '被告[REDACTED_NAME]没出庭。'],
    ['我叫李明远昨天去过法院。', '我叫[REDACTED_NAME]昨天去过法院。'],
    ['我跟王芳一同出庭。', '我跟[REDACTED_NAME]一同出庭。'],
    ['我 与 欧 阳 晓 明 一 起 去 了 法 院 。', '我 与 [REDACTED_NAME] 一 起 去 了 法 院 。'],
    ['我與陳小明一起去了法院。', '我與[REDACTED_NAME]一起去了法院。'],
    ['证人张三表示没有看到。', '证人[REDACTED_NAME]表示没有看到。'],
    ['被告人：李明远，案号 CR1234567。', '被告人：[REDACTED_NAME]，案号 CR1234567。'],
    ['我叫王芳今天出庭。', '我叫[REDACTED_NAME]今天出庭。'],
    ['我联系了周小雨。', '我联系了[REDACTED_NAME]。'],
    ['李明远说他会出庭。', '[REDACTED_NAME]说他会出庭。'],
    ['我和王芳一起到了法院，王芳说她会出庭。', '我和[REDACTED_NAME]一起到了法院，[REDACTED_NAME]说她会出庭。'],
  ])('redacts only the name in %s', (input, expected) => {
    expect(redactText(input)).toBe(expected);
    expect(redactText(expected)).toBe(expected);
  });

  it.each([
    '我和律师一起去了法院。被告人未出庭。证人保护计划。',
    '证人陈述。曾经出庭。被告人于今天出庭。被告人向法院表示同意。被告人于周一出庭。',
    '我与法院联系了。检方和辩方一起出庭。律师说要核对日期。',
    '我和高院一起开会。王律师表示同意。申请法律援助。',
    '今天出庭。刑法第十三条。何时出庭？申请人应当出庭。',
    '证人：\n开庭日期：2030年12月10日。案号 CR1234567。18 U.S.C. § 1343',
    '我和\n李明远\n一起。日期：2030年12月10日。',
  ])('preserves legal text, roles and line boundaries in %s', input => {
    expect(redactText(input)).toBe(input);
  });

  it('uses the same rule for structured guidance narrative fields', () => {
    const {redactedDetails, stats} = redactCaseDetails({
      jurisdiction: 'CA', caseStage: 'arrest', custodyStatus: 'released', charges: [],
      incidentDescription: '我和李明远一起去了法院。', evidenceNotes: '证人张三表示没有看到。',
    });
    expect(stats.name).toBe(2);
    expect(redactedDetails.incidentDescription).toBe('我和[REDACTED_NAME]一起去了法院。');
    expect(redactedDetails.evidenceNotes).toBe('证人[REDACTED_NAME]表示没有看到。');
  });

  it('keeps names out of single, batch and mitigation provider requests while preserving the legal context', async () => {
    const text = '证人张国才说。被告于上午出庭。证人王芳、李明远都出庭。我和李明远一起去了法院。开庭日期：2030年12月10日。案号 CR1234567。18 U.S.C. § 1343';
    const document = { file: Buffer.from(text), mimeType:'text/plain', filename:'fictional.txt', language:'zh' as const };
    mocks.batchCreate.mockResolvedValue({id:'synthetic-batch',created_at:'2030-01-01'});
    await summarizeDocument(document);
    await createSummaryBatch([document]);
    const payloads = [mocks.create.mock.calls.at(-1)?.[0], mocks.batchCreate.mock.calls.at(-1)?.[0]];
    mocks.create.mockClear();
    await polishMitigationNarrative({additionalContext: text});
    payloads.push(mocks.create.mock.calls.at(-1)?.[0]);
    for (const payload of payloads) {
      const body = JSON.stringify(payload);
      expect(body).not.toMatch(/李明远|张国才|王芳/);
      expect(body).toContain('证人[REDACTED_NAME]说。被告于上午出庭。证人[REDACTED_NAME]、[REDACTED_NAME]都出庭。');
      for (const part of ['[REDACTED_NAME]', '一起去了法院', '2030年12月10日', 'CR1234567', '18 U.S.C. § 1343']) {
        expect(body).toContain(part);
      }
    }
  });
});

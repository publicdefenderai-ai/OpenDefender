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
 it('redacts letter answers and arbitrary answer keys inside the service',async()=>{
  await generateLetter({letterType:'utility-hardship',answers:{[privateText]:privateText}});assertSanitized();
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
it('preserves legal identifiers at document and letter SDK boundaries while redacting personal data', async () => {
 await summarizeDocument({file:Buffer.from(legalText+'\n'+privateText),mimeType:'text/plain',filename:'notice.txt'});
 assertSanitized();expect(JSON.stringify(mocks.create.mock.calls.at(-1))).toContain('PC 12022');expect(JSON.stringify(mocks.create.mock.calls.at(-1))).toContain('CR1234567');
 await generateLetter({letterType:'utility-hardship',answers:{context:legalText+'\n'+privateText}});
 assertSanitized();expect(JSON.stringify(mocks.create.mock.calls.at(-1))).toContain('HS 11350');expect(JSON.stringify(mocks.create.mock.calls.at(-1))).toContain('Charge name: Theft of property.');
});
it.each(['image/png','image/jpeg','image/webp','image/gif'])('rejects %s in single and batch services before any SDK call',async mimeType=>{
 const document={file:Buffer.from('synthetic private image'),mimeType,filename:'private-image'};
 await expect(summarizeDocument(document)).rejects.toThrow('Unsupported file type');
 await expect(createSummaryBatch([document])).rejects.toThrow('Unsupported file type');
 expect(mocks.create).not.toHaveBeenCalled();expect(mocks.batchCreate).not.toHaveBeenCalled();
 expect(getSupportedFileTypes().map(t=>t.mimeType)).not.toContain(mimeType);
});

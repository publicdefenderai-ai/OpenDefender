import { describe, expect, it } from 'vitest';
import { guidancePdfLabels, chinesePdfCaseValue } from '../client/src/locales/guidance-pdf';
import zh from '../client/src/locales/zh';
import { LEGAL_DOCUMENTS } from '../shared/legal-documents';

describe('downloaded guidance PDF translations', () => {
  it('translates questionnaire custody values without treating every release as bail', () => {
    expect(chinesePdfCaseValue('detained', 'custody')).toBe('正在被拘留');
    expect(chinesePdfCaseValue('released', 'custody')).toBe('保释获释');
    expect(chinesePdfCaseValue('ownRecognizance', 'custody')).toBe('具结释放（无需缴纳保释金）');
    expect(chinesePdfCaseValue('notArrested', 'custody')).toBe('目前未被拘留');
    expect(chinesePdfCaseValue('notInCustody', 'custody')).toBe('目前未被拘留');
    expect(chinesePdfCaseValue('unsure', 'custody')).toBe('不确定');
    expect(chinesePdfCaseValue(undefined, 'custody')).toBe('未提供');
    expect(chinesePdfCaseValue('Saved custom condition', 'custody')).toBe('Saved custom condition');
    expect(chinesePdfCaseValue('investigation', 'stage')).toBe('调查阶段');
    expect(chinesePdfCaseValue('appeals', 'stage')).toBe('上诉程序');
  });
  it('has complete Spanish and Simplified Chinese interface dictionaries', () => {
    for (const language of ['es', 'zh'] as const) {
      expect(Object.keys(guidancePdfLabels[language]).sort()).toEqual(Object.keys(guidancePdfLabels.en).sort());
      for (const value of Object.values(guidancePdfLabels[language])) expect(value.trim()).not.toBe('');
    }
    for (const value of Object.values(guidancePdfLabels.zh)) expect(value).toMatch(/[\u3400-\u9fff]/);
  });
  it('provides published Chinese titles and descriptions for every criminal document used in PDFs', () => {
    for (const doc of LEGAL_DOCUMENTS.filter(doc => doc.category === 'criminal')) {
      for (const key of [doc.titleKey, doc.descriptionKey]) {
        const value = key.split('.').reduce<any>((node, part) => node?.[part], zh.translation);
        expect(value, key).toEqual(expect.any(String));
        expect(value, key).toMatch(/[\u3400-\u9fff]/);
      }
    }
  });
});

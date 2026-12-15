import { attorneyUploadOptions } from '../shared/document-input-policy';
import { describe, it, expect } from 'vitest';
import { publicUploadSchema, summaryMode } from '../shared/document-input-policy';
import { buildLetter, letterTypes } from '../shared/neutral-letter-templates';

describe('public document privacy boundaries', () => {
  it('accepts police reports with explicit confirmation and rejects broad or unconfirmed categories', () => {
    expect(publicUploadSchema.safeParse({ summaryType: 'police_report', permittedDocumentConfirmed: 'true' }).success).toBe(true);
    expect(summaryMode('police_report')).toBe('police_report');
    for (const summaryType of ['', 'general', 'evidence', 'legal_document', 'unsure', 'defense_notes']) {
      expect(publicUploadSchema.safeParse({ summaryType, permittedDocumentConfirmed: 'true' }).success).toBe(false);
    }
    expect(publicUploadSchema.safeParse({ summaryType: 'police_report' }).success).toBe(false);
  });
});
describe('local neutral letters', () => {
  it('produces all purposes in every language without user narratives', () => {
    for (const language of ['en', 'es', 'zh']) for (const letterType of letterTypes) {
      const written = buildLetter({ letterType, language, answers: { response: 'written' } });
      const conversation = buildLetter({ letterType, language, answers: { response: 'conversation' } });
      expect(written.letter).not.toBe(conversation.letter);
      expect(written.letter).toContain('[');
      expect(written.letter).not.toMatch(/I (owe|was arrested|was convicted|admit)|I waive/i);
      expect(written.tips.length).toBeGreaterThan(0);
    }
  });
  it('rejects arbitrary fields and values rather than incorporating them into output', () => {
    for (const answers of [{ response: 'I confess' }, { response: 'written', narrative: 'My defense' }, {}]) {
      expect(() => buildLetter({ letterType: 'employer-record-disclosure', answers })).toThrow();
    }
  });
});

it('limits attorney summary modes and languages to the structured options', () => {
  expect(attorneyUploadOptions.parse({})).toEqual({ language: 'en', summaryType: 'legal_document' });
  expect(attorneyUploadOptions.parse({ language: 'zh', summaryType: 'charging_document' }).summaryType).toBe('court_filing');
  expect(attorneyUploadOptions.safeParse({ summaryType: 'private narrative' }).success).toBe(false);
  expect(attorneyUploadOptions.safeParse({ language: 'private narrative' }).success).toBe(false);
});

import { z } from 'zod';
export const publicUploadSchema = z.object({
  summaryType: z.enum(['notice', 'charging_document', 'court_order', 'police_report']),
  language: z.enum(['en', 'es', 'zh']).default('en'),
  permittedDocumentConfirmed: z.literal('true'),
});
export function summaryMode(category: string): 'general' | 'court_filing' | 'police_report' {
  return category === 'police_report' ? 'police_report' : category === 'notice' ? 'general' : 'court_filing';
}

// Attorney uploads also support the older structured document modes.
export const attorneyUploadOptions = z.object({
  language: z.enum(['en', 'es', 'zh']).default('en'),
  summaryType: z.union([
    publicUploadSchema.shape.summaryType.transform(summaryMode),
    z.enum(['general', 'legal_document', 'court_filing', 'evidence']),
  ]).default('legal_document'),
});

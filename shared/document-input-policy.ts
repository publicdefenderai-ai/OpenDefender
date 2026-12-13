import { z } from 'zod';
export const publicUploadSchema = z.object({
  summaryType: z.enum(['notice', 'charging_document', 'court_order', 'police_report']),
  language: z.enum(['en', 'es', 'zh']).default('en'),
  permittedDocumentConfirmed: z.literal('true'),
});
export function summaryMode(category: string): 'general' | 'court_filing' | 'police_report' {
  return category === 'police_report' ? 'police_report' : category === 'notice' ? 'general' : 'court_filing';
}

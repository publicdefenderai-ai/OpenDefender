import { buildLetter, type LetterType } from '../../shared/neutral-letter-templates';
export type { LetterType };
export interface LetterRequest { letterType: LetterType; answers: Record<string, string>; language?: 'en' | 'es' | 'zh' }
export type LetterResult = ReturnType<typeof buildLetter>;
export async function generateLetter(request: LetterRequest): Promise<LetterResult> { return buildLetter(request); }

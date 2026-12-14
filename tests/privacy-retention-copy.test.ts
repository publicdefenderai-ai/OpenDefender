import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';

it.each([
  'client/src/locales/en.ts',
  'client/src/locales/es.ts',
  'client/src/locales/zh.ts',
  'client/src/pages/privacy-supplement-copy.ts',
  'client/src/pages/tech-docs.tsx',
  'docs/security/private-data-lifecycle.md',
])('omits the retired guidance response cache from %s', (file) => {
  const text = readFileSync(file, 'utf8');
  expect(text.match(/(?:guidance|orientación|指导)[^.!?。\n"]{0,65}(?:cach[eé]|缓存)[^.!?。\n"]{0,50}15[ -]?(?:min|分钟)|caché de orientación de unos 15 minutos/iu)).toBeNull();
});

import { createRequire } from 'node:module';
import { dirname, join, resolve } from 'node:path';
import { mkdirSync, copyFileSync } from 'node:fs';
const require = createRequire(import.meta.url);
const destination = resolve('dist/ocr-models');
mkdirSync(destination, { recursive: true });
for (const code of ['eng', 'spa', 'chi_sim']) {
  copyFileSync(join(dirname(require.resolve(`@tesseract.js-data/${code}`)), '4.0.0_best_int', `${code}.traineddata.gz`), join(destination, `${code}.traineddata.gz`));
}

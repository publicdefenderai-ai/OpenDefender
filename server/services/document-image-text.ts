import { execFile } from 'node:child_process';
import { resolve } from 'node:path';

const OCR_TIMEOUT_MS = 60_000;
let processing = false;

/** Extract in a disposable local process; errors never fall back to provider vision. */
export async function extractImageText(file: Buffer): Promise<string> {
  if (file.length > 5 * 1024 * 1024) throw new Error('Image exceeds the 5 MB limit.');
  if (processing) throw new Error('Image processing is busy. Please try again shortly.');
  processing = true;
  try {
    return await new Promise<string>((resolveText, reject) => {
      const workerPath = resolve(process.cwd(), process.env.NODE_ENV === 'production'
        ? 'dist/document-ocr-worker.cjs' : 'server/services/document-ocr-worker.cjs');
      const child = execFile(process.execPath, ['--max-old-space-size=512', workerPath], {
        timeout: OCR_TIMEOUT_MS,
        killSignal: 'SIGKILL',
        maxBuffer: 128 * 1024,
        // Do not give the extractor API keys, database URLs or hosting secrets.
        env: { PATH: process.env.PATH, LANG: 'en_US.UTF-8' },
      }, (error, stdout, stderr) => {
        if (error || /Failed loading language|Error opening data file/.test(stderr)) return reject(new Error('Could not read this image locally. Try a clear image or a document with selectable text.'));
        try {
          const result = JSON.parse(stdout);
          if (typeof result.text !== 'string' || result.text.trim().length < 50) throw new Error('Invalid OCR result');
          resolveText(result.text);
        } catch {
          reject(new Error('Could not read this image locally.'));
        }
      });
      // A decoder failure or timeout may close stdin early. Never log its error payload.
      child.stdin?.on('error', () => {});
      child.stdin?.end(file);
    });
  } finally {
    processing = false;
  }
}

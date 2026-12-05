/* Isolated local OCR. No provider credentials, network models, caches or upload files. */
const { resolve } = require('node:path');
const { accessSync, statSync, constants } = require('node:fs');
const sharp = require('sharp');
const { createWorker, OEM } = require('tesseract.js');

async function main() {
  const langPath = resolve(process.cwd(), 'dist/ocr-models');
  // Fail before OCR initialization if the packaged models are absent or unreadable.
  for (const code of ['eng', 'spa', 'chi_sim']) {
    const model = resolve(langPath, `${code}.traineddata.gz`);
    accessSync(model, constants.R_OK);
    if (!statSync(model).isFile() || statSync(model).size === 0) throw new Error('model');
  }
  const chunks = [];
  let bytes = 0;
  for await (const chunk of process.stdin) {
    bytes += chunk.length;
    if (bytes > 5 * 1024 * 1024) throw new Error('limit');
    chunks.push(chunk);
  }
  const input = Buffer.concat(chunks);
  const decoder = sharp(input, { limitInputPixels: 12_000_000, failOn: 'warning' });
  const metadata = await decoder.metadata();
  if (!['png', 'jpeg', 'webp'].includes(metadata.format) || (metadata.pages || 1) > 1) throw new Error('format');
  // Normalize orientation and discard image metadata before OCR, entirely in memory.
  const raster = await decoder.rotate().flatten({ background: '#ffffff' }).png().toBuffer();
  const worker = await createWorker('eng+spa+chi_sim', OEM.LSTM_ONLY, {
    langPath,
    cacheMethod: 'none', logger: () => {},
    // This process is disposable. Engine initialization failures must not leave
    // a pending promise occupying the extractor until the outer 60-second limit.
    errorHandler: () => { process.exit(1); },
  });
  try {
    const { data } = await worker.recognize(raster, {}, { text: true });
    if (data.confidence < 70 || data.text.trim().length < 50) throw new Error('unreadable');
    // Bound the unredacted IPC response, which never leaves this host.
    if (Buffer.byteLength(data.text, 'utf8') > 64 * 1024) throw new Error('text limit');
    process.stdout.write(JSON.stringify({ text: data.text }));
  } finally {
    await worker.terminate();
  }
}
main().catch(() => { process.exitCode = 1; });

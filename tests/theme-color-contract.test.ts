import { describe, it, expect } from 'vitest';
import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';

// Theme variables contain complete colors (hex or hsl()), not HSL channels.
// Wrapping them again makes the browser silently discard the declaration.
function sourceFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const file = path.join(dir, entry.name);
    return entry.isDirectory() ? sourceFiles(file) : /\.(css|tsx?|jsx?)$/.test(file) ? [file] : [];
  });
}
describe('complete-color theme tokens', () => {
  it('does not nest complete color variables inside hsl()', () => {
    const offenders = [...sourceFiles('client/src'), 'tailwind.config.ts'].filter(file => /hsl\(\s*var\(/.test(readFileSync(file, 'utf8')));
    expect(offenders).toEqual([]);
  });
});

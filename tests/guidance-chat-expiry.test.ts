import { afterEach, expect, it, vi } from 'vitest';
import { legalDataApi } from '../client/src/lib/legal-data';

afterEach(() => vi.unstubAllGlobals());

it.each([403, 409])('preserves terminal session expiry for ordinary chat guidance on HTTP %s', async status => {
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue(
    Response.json({ success: false, code: 'SESSION_EXPIRED' }, { status }),
  ));
  await expect(legalDataApi.generateLegalGuidance({})).rejects.toMatchObject({ code: 'SESSION_EXPIRED' });
});

it.each([['Captcha failed', 403], ['Unexpected failure', 500], ['Other conflict', 409]] as const)(
  'keeps %s distinct from a session clear', async (message, status) => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response(message, { status })));
    await expect(legalDataApi.generateLegalGuidance({})).rejects.toThrow(`${status}: ${message}`);
  },
);

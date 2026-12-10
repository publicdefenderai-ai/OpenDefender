import { describe, expect, it } from 'vitest';
import { createRequire } from 'node:module';
import { JSDOM } from 'jsdom';
import createDOMPurify from 'dompurify';
import { createInstance } from 'i18next';
import { execFileSync } from 'node:child_process';
import { once } from 'node:events';
import { WebSocket, WebSocketServer } from 'ws';
const require = createRequire(import.meta.url);
const proxyaddr = require('proxy-addr');
const qs = require('qs');
describe('targeted security dependency compatibility', () => {
  it('preserves local WebSocket messages and normal ping/pong after the patch', async () => {
    const server = new WebSocketServer({ host: '127.0.0.1', port: 0 });
    let client: WebSocket | undefined;
    try {
      await once(server, 'listening');
      const address = server.address();
      if (typeof address === 'string') throw new Error('Expected a local TCP port');
      const connected = once(server, 'connection');
      client = new WebSocket(`ws://127.0.0.1:${address.port}`);
      const [peer] = await connected;
      await once(client, 'open');
      peer.on('message', (data: Buffer) => peer.send(data));
      const message = once(client, 'message');
      client.send('bounded compatibility fixture');
      expect((await message)[0].toString()).toBe('bounded compatibility fixture');
      const pong = once(client, 'pong');
      client.ping('check');
      expect((await pong)[0].toString()).toBe('check');
    } finally {
      client?.terminate();
      for (const peer of server.clients) peer.terminate();
      await new Promise<void>(resolve => server.close(() => resolve()));
    }
  });

  it('keeps resource merging from mutating inherited built-in functions', () => {
    // Isolate the advisory payload so an accidental vulnerable downgrade cannot corrupt Vitest.
    const output = execFileSync(process.execPath, ['--input-type=module', '-e', `
      import { createInstance } from 'i18next';
      const i18n = createInstance();
      await i18n.init({ lng: 'en', resources: { en: { translation: {} } } });
      i18n.addResourceBundle('en', 'translation', { hasOwnProperty: { call: 'corrupted' } }, true, true);
      if (Object.prototype.hasOwnProperty.call({ present: true }, 'present') !== true) process.exit(1);
      console.log('built-in intact');
    `], { encoding: 'utf8' });
    expect(output).toContain('built-in intact');
  });
  it('preserves switching, fallback and interpolation with the patched i18next major', async () => {
    const i18n = createInstance();
    await i18n.init({ lng: 'en', fallbackLng: 'en', resources: {
      en: { translation: { home: 'Home', greeting: 'Hello {{name}}', fallback: 'Available' } },
      es: { translation: { home: 'Inicio' } }, zh: { translation: { home: '首页' } },
    } });
    expect(i18n.t('greeting', { name: 'Reader' })).toBe('Hello Reader');
    await i18n.changeLanguage('es'); expect(i18n.t('home')).toBe('Inicio');
    await i18n.changeLanguage('zh'); expect(i18n.t('home')).toBe('首页');
    expect(i18n.t('fallback')).toBe('Available');
  });
  it('keeps template delimiters inert after sanitized nested forms are reparsed', () => {
    const dom = new JSDOM('');
    try {
      const clean = createDOMPurify(dom.window as any).sanitize('<form><div>{</form><form>{7*7}</form>}', { SAFE_FOR_TEMPLATES: true });
      const target = dom.window.document.createElement('div');
      target.innerHTML = clean;
      expect(target.textContent).not.toContain('{{7*7}}');
    } finally { dom.window.close(); }
  });

  it('preserves safe formatted content while removing executable markup', () => {
    const dom = new JSDOM('');
    const purify = createDOMPurify(dom.window as any);
    const output = purify.sanitize('<p>Public information <strong>only</strong><img src=x onerror="alert(1)"><script>alert(2)</script></p>');
    expect(output).toContain('<strong>only</strong>');
    expect(output).not.toMatch(/onerror|<script/);
    dom.window.close();
  });
  it('does not trust an unrelated IPv4 address through an IPv4-mapped IPv6 subnet', () => {
    const trusted = proxyaddr.compile(['::ffff:192.0.2.0/120']);
    expect(trusted('192.0.2.5')).toBe(true);
    expect(trusted('198.51.100.5')).toBe(false);
  });
  it('preserves ordinary nested query parsing without prototype mutation', () => {
    expect(qs.parse('filter[state]=OH&ids[]=one&ids[]=two')).toEqual({filter:{state:'OH'},ids:['one','two']});
    qs.parse('__proto__[polluted]=yes&constructor[prototype][polluted]=yes');
    expect(({} as any).polluted).toBeUndefined();
  });
});

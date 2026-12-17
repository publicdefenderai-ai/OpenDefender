import type { Pool } from 'pg';
import { SessionClear } from '../server/utils/session-clear';
import { browserSession, createPrivateSessionStore } from '../server/utils/private-session-store';
import express from 'express';
import request from 'supertest';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import crypto from 'node:crypto';
import { MemStorage } from '../server/storage';
import { PRIVATE_RECORD_TTL_MS, PRIVATE_CLEANUP_INTERVAL_MS } from '../server/config/privacy-retention';
import { ExpiringMap } from '../server/utils/expiring-map';
import { requestLogLine, requestLogger } from '../server/utils/request-log';
import { errLog } from '../server/utils/dev-logger';

describe('private data lifecycle', () => {
 let store: MemStorage;
 beforeEach(() => { vi.useFakeTimers(); store = new MemStorage(); });
 afterEach(() => { store.stopCleanup(); vi.useRealTimers(); vi.restoreAllMocks(); });
 async function seed() {
  const sessionId = 'fictional-session';
  const hash = crypto.createHash('sha256').update(sessionId).digest('hex');
  await store.createLegalCase({ sessionId, jurisdiction:'CA', charges:'test', caseStage:'arrest', consentGiven:true } as any);
  await store.createCaseFeedback({ sessionId, caseId:'case', caseName:'test', jurisdiction:'CA', isHelpful:true });
  await store.recordPrivacyConsent({ sessionHash:hash, consentType:'ai', consentVersion:'1', granted:true, userAgent:'private agent', ipHash:'private hash' });
  await store.createGuidanceFlag({ sessionIdHash:hash, flagReason:'inaccurate' } as any);
  return sessionId;
 }
 it('removes untouched cases, feedback, consent, flags and secondary indexes within six hours plus one sweep', async () => {
  const id=await seed();
  expect(await store.getLegalCase(id)).toBeDefined();
  await vi.advanceTimersByTimeAsync(PRIVATE_RECORD_TTL_MS + PRIVATE_CLEANUP_INTERVAL_MS);
  for(const field of ['legalCases','caseFeedback','feedbackBySession','privacyConsents','consentIndex','guidanceFlags']) expect((store as any)[field].size,field).toBe(0);
 });
 it('explicit deletion clears associated metadata as well as content',async()=>{
  const id=await seed();await store.deleteSessionData(id);
  expect(await store.getPrivacyConsentStats()).toMatchObject({total:0});
  expect(await store.getGuidanceFlags()).toEqual([]);
  expect(store.hasSessionVotedOnCase(id,'case')).toBe(false);
 });
 it('read-time expiry works even with the cleanup timer stopped',async()=>{
  const id=await seed();store.stopCleanup();vi.setSystemTime(Date.now()+PRIVATE_RECORD_TTL_MS);
  expect(await store.getLegalCase(id)).toBeUndefined();
  expect(await store.getCaseFeedbackBySession(id)).toEqual([]);
  expect(await store.getPrivacyConsentStats()).toMatchObject({total:0});
 });
 it('does not retain unnecessary IP hashes or user-agent strings in consent',async()=>{
  await seed();expect([...(store as any).privacyConsents.values()][0]).toMatchObject({ipHash:null,userAgent:null});
 });
 it('expires ownership and batch bindings without requiring a read',async()=>{
  const map=new ExpiringMap<string,string>();map.set('private-session','private-owner');
  await vi.advanceTimersByTimeAsync(PRIVATE_RECORD_TTL_MS+PRIVATE_CLEANUP_INTERVAL_MS);
  expect(map.size).toBe(0);map.close();
 });
 it('all iteration methods withhold expired bindings before the scheduled sweep',()=>{
  const map=new ExpiringMap<string,string>(1000);map.set('private-session','private-owner');
  vi.setSystemTime(Date.now()+1000);
  expect([...map.values()]).toEqual([]);expect([...map.keys()]).toEqual([]);
  map.set('second','private');vi.setSystemTime(Date.now()+1000);expect([...map]).toEqual([]);
  map.set('third','private');vi.setSystemTime(Date.now()+1000);const visit=vi.fn();map.forEach(visit);expect(visit).not.toHaveBeenCalled();map.close();
 });
 it('session touches do not extend the original six-hour deadline',async()=>{
  const sessions=createPrivateSessionStore();
  const value={cookie:{maxAge:PRIVATE_RECORD_TTL_MS}} as any;
  sessions.set('sid',value);
  await vi.advanceTimersByTimeAsync(PRIVATE_RECORD_TTL_MS-60_000);
  sessions.touch('sid',value);
  await vi.advanceTimersByTimeAsync(60_000+PRIVATE_CLEANUP_INTERVAL_MS);
  const record=await new Promise((resolve,reject)=>sessions.get('sid',(err,data)=>err?reject(err):resolve(data)));
  expect(record).toBeUndefined();sessions.stopInterval();
 });
 it('logs static route metadata without response bodies, URL identifiers or exceptions',()=>{
  expect(requestLogLine('POST','/api/generate-letter',200,12)).toBe('POST /api/generate-letter 200 in 12ms');
  expect(requestLogLine('GET','/api/session/:sessionId',200,12)).not.toContain('private-session');
  expect(requestLogLine('GET',undefined,404,2)).toContain('[unmatched]');
  const spy=vi.spyOn(console,'error').mockImplementation(()=>{});
  errLog('Generation failed',new Error('Avery Exampleton SSN 123-45-6789'));
  expect(spy).toHaveBeenCalledWith('[ERROR] Generation failed');
 });
});

 it('real HTTP responses and URL identifiers never enter the request log', async () => {
  const write=vi.fn();const app=express();app.use(express.json(),requestLogger(write));
  app.post('/api/mitigation/:sessionId',(_req,res)=>res.json({polishedText:'Avery Exampleton SSN 123-45-6789'}));
  await request(app).post('/api/mitigation/private-session').send({text:'private input'}).expect(200);
  expect(write).toHaveBeenCalledTimes(1);
  expect(write.mock.calls[0][0]).toMatch(/^POST \/api\/mitigation\/:sessionId 200 in \d+ms$/);
 });

describe('multi-server public deletion safeguards', () => {
  afterEach(() => { vi.useRealTimers(); vi.unstubAllEnvs(); });

  it('restores only the verified identity on a new instance, without extending its lifetime', async () => {
    vi.useFakeTimers({ toFake: ['Date'] });
    function worker(secret: string) {
      const app = express();
      app.use(browserSession(secret, false));
      app.get('/', (req, res) => {
        const values = req.session as typeof req.session & { marker?: string };
        const prior = values.marker;
        values.marker = 'local';
        res.json({ id: req.sessionID, prior, ...(req.query.age ? { age: req.session.cookie.originalMaxAge } : {}) });
      });
      return app;
    }
    const a = worker('shared');
    const b = worker('shared');
    const first = await request(a).get('/');
    const cookie = first.headers['set-cookie'][0].split(';')[0];
    const id = first.body.id;
    expect(id).toMatch(/^od1-/);
    expect((await request(worker('different')).get('/').set('Cookie', cookie)).body.id).not.toBe(id);
    const issued = Date.now();
    vi.setSystemTime(issued - 1000);
    expect((await request(worker('shared')).get('/?age=1').set('Cookie', cookie)).body)
      .toEqual({ id, age: PRIVATE_RECORD_TTL_MS });
    vi.setSystemTime(issued - 60_001);
    expect((await request(worker('shared')).get('/').set('Cookie', cookie)).body.id).not.toBe(id);
    vi.setSystemTime(issued + PRIVATE_RECORD_TTL_MS - 1000);
    expect((await request(b).get('/').set('Cookie', cookie)).body).toEqual({ id });
    vi.setSystemTime(Date.now() + 1001);
    for (const app of [a,b,worker('shared')]) {
      expect((await request(app).get('/').set('Cookie', cookie)).body.id).not.toBe(id);
    }
  });

  it('does not silently switch off coordination for production without a database', () => {
    vi.stubEnv('NODE_ENV', 'production');
    vi.stubEnv('DATABASE_URL', '');
    vi.stubEnv('RELEASE_CHECK', 'true');
    expect(SessionClear.required()).toBe(true);
  });

  it('retires local tickets ten seconds before DB expiry despite a stalled heartbeat', async () => {
    vi.useFakeTimers({ toFake: ['performance','setInterval','clearInterval','setTimeout','clearTimeout','Date'] });
    let release!: (value: { rowCount: number }) => void;
    const stalled = new Promise(resolve => { release = resolve; });
    const query = vi.fn(() => stalled).mockResolvedValueOnce({ rowCount: 1 });
    const service = new SessionClear({ query } as unknown as Pool, 'test');
    const purge = vi.fn(async () => {});
    const start = performance.now();
    const worker = await service['lease']();
    expect(service['deadline']).toBe(start + 80_000);
    expect(query).toHaveBeenCalledWith(expect.objectContaining({values:[worker,90_000],query_timeout:4000}));
    service['local'].set('old', { worker, expires: Date.now() + 180_000, purge });
    await vi.advanceTimersByTimeAsync(30_000);
    expect(service.usable('old')).toBe(true);
    expect(purge).not.toHaveBeenCalled();
    await vi.advanceTimersByTimeAsync(50_001);
    expect(purge).toHaveBeenCalledWith('unavailable');
    expect(service.usable('old')).toBe(false);
    expect(service['local'].size).toBe(0);
    expect(service['worker']).toBeUndefined();
    expect(service['heartbeat']).toBeUndefined();
    query.mockResolvedValueOnce({rowCount:1});
    const successor = await service['lease']();
    expect(successor).not.toBe(worker);
    release({ rowCount: 1 });
    await vi.advanceTimersByTimeAsync(1);
    expect(service['worker']).toBe(successor);
    await service.close();
  });

  it('bounds even the first heartbeat and ignores its late reply', async () => {
    vi.useFakeTimers();
    let release!: (value: { rowCount: number }) => void;
    const stalled = new Promise(resolve => { release = resolve; });
    const query = vi.fn(async () => ({rowCount:1})).mockImplementationOnce(() => stalled as Promise<{rowCount:number}>);
    const service = new SessionClear({ query } as unknown as Pool, 'test');
    clearInterval(service['timer']);
    const failed = expect(service['lease']()).rejects.toThrow('Worker heartbeat timeout');
    await vi.advanceTimersByTimeAsync(4001);
    await failed;
    const replacement = await service['lease']();
    release({rowCount:1});
    await vi.advanceTimersByTimeAsync(1);
    expect(service['worker']).toBe(replacement);
    await service.close();
  });

  it('rejects a positive reply when a stalled worker resumes past the local deadline before polling', async () => {
    let release!: (value: unknown) => void;
    const pending = new Promise(resolve => { release = resolve; });
    const service = new SessionClear({ query: () => pending } as unknown as Pool, 'test');
    clearInterval(service['timer']);
    const purge = vi.fn(async () => {});
    service['worker'] = 'stalled';
    service['deadline'] = performance.now() + 90_000;
    service['local'].set('old', { worker: 'stalled', expires: Date.now() + 180_000, purge });
    const check = service.active('old');
    service['deadline'] = performance.now() - 1;
    release({ rowCount: 1, rows: [{ revoked: false }] });
    expect(await check).toBe(false);
    expect(purge).toHaveBeenCalledWith('unavailable');
    await service.close();
  });

  it('times out a stalled connection without starting a late deletion', async () => {
    vi.useFakeTimers();
    let connect!: (client: unknown) => void;
    const waiting = new Promise(resolve => { connect = resolve; });
    const service = new SessionClear({ connect: () => waiting } as unknown as Pool, 'test');
    service.close();
    const clearing = service.clear('owner');
    await vi.advanceTimersByTimeAsync(3501);
    expect(await clearing).toBe(false);
    const queries: string[] = [];
    const release = vi.fn();
    connect({ query: async (sql: string) => { queries.push(sql); }, release });
    await vi.advanceTimersByTimeAsync(1);
    expect(release).toHaveBeenCalled();
    expect(queries.join(' ')).not.toContain('UPDATE');
  });
});

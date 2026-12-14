import { afterEach, expect, it, vi } from 'vitest';
import { clearSessionCache, startOptionalSourceEnrichment } from '../server/services/claude-guidance';
import { validateLegalGuidance } from '../server/services/legal-accuracy-validator';

vi.mock("../server/services/cost-tracker", () => ({ recordAICost: vi.fn(), isRequestCostAcceptable: vi.fn() }));
vi.mock('../server/services/legal-accuracy-validator', () => ({ validateLegalGuidance: vi.fn() }));

afterEach(() => {
  clearSessionCache();
  vi.clearAllMocks();
});

function pending(id: string) {
  let finish!: (value: any) => void;
  let fail!: (error: Error) => void;
  const work = new Promise<any>((resolve, reject) => { finish = resolve; fail = reject; });
  vi.mocked(validateLegalGuidance).mockReturnValueOnce(work);
  const guidance = { validation: { sourceEnrichment: { status: 'pending' } } };
  const updated = vi.fn();
  startOptionalSourceEnrichment(guidance as any, { jurisdiction: 'NY', charges: [] },
    Date.now(), id + ':synthetic', updated, id);
  return {
    updated,
    status: () => guidance.validation.sourceEnrichment.status,
    finish: () => finish({ issues: [], sourceEnrichment: { status: 'complete' } }),
    fail: () => fail(new Error('synthetic')),
  };
}

it('isolates cancellations with and without keys from other cases, including the rules path', async () => {
  const a = pending('a'), b = pending('b');
  clearSessionCache('unknown');
  clearSessionCache('a');
  const replacement = pending('a');
  a.finish();
  b.finish();
  replacement.finish();
  await new Promise(resolve => setImmediate(resolve));
  expect(b.updated).toHaveBeenCalledOnce();
  expect(b.status()).toBe('complete');
  expect(a.updated).not.toHaveBeenCalled();
  expect(a.status()).toBe('pending');
  expect(replacement.updated).toHaveBeenCalledOnce();
});

it('ignores late errors for cleared cases and still invalidates all work on a global clear', async () => {
  const a = pending('a'), b = pending('b');
  clearSessionCache();
  a.fail();
  b.finish();
  await new Promise(resolve => setImmediate(resolve));
  expect(a.status()).toBe('pending');
  expect(b.updated).not.toHaveBeenCalled();
});

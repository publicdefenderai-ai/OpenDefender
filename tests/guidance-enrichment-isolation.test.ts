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
    Date.now(), updated, id);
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

it('preserves core findings and merges distinct source findings without rescoring',async()=>{
  const core={type:'timeline_issue',message:'Filing trigger',severity:'warning'};
  const more={type:'weak_precedents',message:'Optional sources',severity:'info'};
  const plan={validation:{issues:[core],confidenceScore:0.6,isValid:false}};
  vi.mocked(validateLegalGuidance).mockResolvedValueOnce({issues:[core,more],confidenceScore:1,isValid:true,sourceEnrichment:{status:'complete'}} as any);
  const done=vi.fn();
  startOptionalSourceEnrichment(plan as any,{jurisdiction:'AZ',charges:[]},Date.now(),done,'merge');
  await vi.waitFor(()=>expect(done).toHaveBeenCalled());
  expect(plan.validation).toMatchObject({issues:[core,more],isValid:false,confidenceScore:0.6,sourceEnrichment:{status:'complete'}});
});

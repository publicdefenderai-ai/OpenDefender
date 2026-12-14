import { describe, expect, it } from 'vitest';
import { getChargeById } from '../shared/criminal-charges';
import { getChargeExplanation, matchesNewYorkReference } from '../shared/charge-explanations';

describe.each(['en', 'es', 'zh'])('NY charge-specific explanations in %s', language => {
  const explain = (id: string) => getChargeExplanation(getChargeById(id)!.name, 'NY', language, id);

  it('does not revive a disputed reference via the generic name matcher', () => {
    for (const id of ['ny-trespass-after-warning', 'ny-assault-with-deadly-weapon',
      'ny-aggravated-assault', 'ny-alcohol-in-park', 'ny-curfew-violation']) {
      expect(explain(id), id).toBeNull();
    }
  });

  it('does not mix sections, laws, subdivisions or degrees', () => {
    for (const id of ['ny-menacing', 'ny-vehicular-homicide', 'ny-tax-fraud',
      'ny-noise-violation', 'ny-burglary-in-the-second-degree', 'ny-identity-theft']) {
      expect(explain(id), id).toBeNull();
    }
  });

  it('withholds explanations without a NY reference or with grouped degrees', () => {
    for (const id of ['ny-criminal-contempt', 'ny-protective-order-violation', 'ny-contempt-of-court',
      'ny-petit-larceny', 'ny-voluntary-manslaughter', 'ny-involuntary-manslaughter']) {
      expect(explain(id), id).toBeNull();
    }
  });

  it('keeps supported single references and other jurisdictions', () => {
    for (const id of ['ny-trespassing', 'ny-assault-in-the-first-degree', 'ny-vandalism',
      'ny-reckless-driving', 'ny-loitering', 'ny-rape-in-the-first-degree']) {
      expect(explain(id)?.jurisdictionDetail?.citation, id).toBeTruthy();
    }
    expect(getChargeExplanation('Trespass', 'TX', language)).toBeTruthy();
  });
});

it('distinguishes trailing degree labels from roman, numeric and letter subdivisions', () => {
  const section = 'N.Y. Penal Law § 145.00';
  for (const suffix of [' (4th degree)', ' (fourth degree)']) {
    expect(matchesNewYorkReference(section + suffix, section)).toBe(true);
  }
  for (const suffix of [' (former)', ' (Repealed)', ' (superseded)', ' (former statute)', ' (ii)', ' (IV)', ' (b)', ' (1)', '(ii)', ' (4th degree) (ii)']) {
    expect(matchesNewYorkReference(section + suffix, section)).toBe(false);
  }
  expect(matchesNewYorkReference(section + '(1) (ii)', section + '(1) (ii)')).toBe(true);
});

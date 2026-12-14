import { describe, expect, it } from 'vitest';
import { getChargeById } from '../shared/criminal-charges';
import { getChargeExplanation } from '../shared/charge-explanations';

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

  it('keeps supported single and grouped references and other jurisdictions', () => {
    for (const id of ['ny-trespassing', 'ny-assault-in-the-first-degree', 'ny-vandalism',
      'ny-petit-larceny', 'ny-involuntary-manslaughter', 'ny-reckless-driving']) {
      expect(explain(id)?.jurisdictionDetail?.citation, id).toBeTruthy();
    }
    expect(getChargeExplanation('Trespass', 'TX', language)).toBeTruthy();
  });
});

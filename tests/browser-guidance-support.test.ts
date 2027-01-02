import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { reopenedTopics, supportTopics } from "../client/src/lib/guidance-support";
import { supportCopy, type SupportTopic } from "../client/src/locales/guidance-support";

const concerns = ["familyCare", "childcare", "housing", "employment", "immigration"];

describe("Browser preparation material", () => {
  it("distinguishes supervision orders without treating uncertainty as a violation", () => {
    for (const [status, result] of Object.entries({
      probation: ["probation"], parole: ["parole"], both: ["both"], unsure: ["supervision"], none: [], "": [],
    })) expect(supportTopics({supervisionStatus: status})).toEqual(result);
    expect(supportCopy(["both"], "en").items[0].title).toMatch(/probation and parole/i);
  });

  it("uses care arrangements rather than predicting custody issues or assuming a child", () => {
    expect(supportTopics({hasMinorChildren: true})).toEqual(["children"]);
    const care = {selectedConcerns: ["familyCare"], hasMinorChildren: false};
    expect(supportTopics(care)).toEqual(["dependents"]);
    const civilUrgency = {dependents: "active"} as const;
    expect(supportTopics({...care, civilUrgency})).toEqual(["careGap"]);
    expect(supportTopics({...care, civilUrgency, custodyStatus: "detained"})).toEqual(["careWhileDetained"]);
    expect(supportTopics({...care, civilUrgency: {dependents: "emergency"}})).toEqual(["agency"]);
    expect(supportTopics({...care, civilUrgency: {dependents: "none"}})).toEqual(["dependents"]);
  });

  it("orders contact and deadline questions before routine preparation without duplicating shared topics", () => {
    const answers = {
      supervisionStatus: "both", hasMinorChildren: true, hasHousingAssistance: true,
      selectedConcerns: concerns, citizenshipStatus: "non_citizen",
      civilUrgency: {housing:"active", immigration:"emergency", dependents:"active", employment:"emergency"} as const,
    };
    expect(supportTopics(answers)).toEqual(["immigrationNotice","workChange","careGap","landlord","both","immigrationReview","assistance"]);
    expect(supportTopics({...answers, selectedConcerns: []})).toEqual(["both","immigrationReview","children","assistance"]);
    expect(supportTopics({...answers, selectedConcerns: ["childcare"]})).toContain("careGap");
  });

  it("does not turn skipped, declined or invalid answers into personal facts", () => {
    expect(supportTopics({})).toEqual([]);
    expect(supportTopics({citizenshipStatus:"prefer_not", priorConvictions:null, hasMinorChildren:null,
      hasProfessionalLicense: null, hasHousingAssistance: null, selectedConcerns:["private notes","constructor"]})).toEqual([]);
    expect(supportTopics({citizenshipStatus:"prefer_not",selectedConcerns:["immigration"]})).toEqual(["immigrationHelp"]);
    expect(supportTopics({supervisionStatus:"unexpected",hasMinorChildren: "false" as any})).toEqual([]);
    expect(supportTopics({priorConvictions:true, hasProfessionalLicense:true})).toEqual(["prior","license"]);
  });

  it("covers every practical selection and retains distinct topics in each language", () => {
    const rest = ["mentalHealth","personalHealth","reputation","finances","courtLogistics","transportation"] as const;
    const selected = supportTopics({selectedConcerns:[...rest,...concerns]});
    expect(selected.sort()).toEqual([...rest,"dependents","housing","work","immigrationHelp"].sort());
    const keys: SupportTopic[] = [...selected, "savedLimit", "detainedTransport", "detainedHealth", "detainedWork","probation","parole","both","supervision","prior","children","careWhileDetained",
      "careGap","agency","immigrationCase","immigrationNotice","immigrationReview","housingNotice","landlord","assistance","workChange","employer","license"];
    const routes = readFileSync("client/src/App.tsx","utf8");
    const all = ["en", "es-MX", "zh-CN"].map(language => supportCopy(keys, language));
    for (const [i,key] of keys.entries()) {
      const entries = all.map(copy => copy.items[i]);
      expect(new Set(entries.map(e=>e.detail)).size,key).toBe(3);
      for (const entry of entries) {
        expect(entry.title.length).toBeGreaterThan(0);
        expect(entry.detail.length).toBeGreaterThan(10);
        if (entry.href) expect(routes).toContain('path="'+entry.href+'"');
      }
    }
  });
});

it('preserves separate care, agency, supervision and plea questions even with four emergencies', () => {
  const keys = supportTopics({
    custodyStatus: 'detained', supervisionStatus: 'parole', citizenshipStatus: 'non_citizen',
    selectedConcerns: concerns, hasMinorChildren: true,
    civilUrgency: {dependents:'emergency', housing:'emergency', employment:'emergency', immigration:'emergency'},
  });
  expect(keys).toEqual(['agency','careWhileDetained','immigrationNotice','housingNotice','workChange','parole','immigrationReview']);
  for (const locale of ['en','es','zh']) {
    const {items} = supportCopy(keys, locale);
    expect(items.every(item => item.pinned)).toBe(true);
    expect(items.filter(item => item.priority)).toHaveLength(5);
    expect(items.find(item => item.key === 'immigrationNotice')?.href).toBe('/immigration-guidance/know-your-rights');
  }
});
it('distinguishes detention from routine arrangements and limits restored topics', () => {
  const answers = {custodyStatus:'detained', hasMinorChildren:true, selectedConcerns:[...concerns, 'transportation','personalHealth']};
  const topics = supportTopics(answers);
  expect(topics).toContain('routineDetainedCare');
  expect(topics).toContain('detainedWork');
  expect(topics).toContain('detainedTransport');
  expect(topics).toContain('detainedHealth');
  expect(supportTopics({custodyStatus:'detained',hasMinorChildren:true})).toEqual(['routineDetainedCare']);
  expect(reopenedTopics({selectedConcerns:concerns})).toEqual(['savedLimit']);
  expect(supportTopics({citizenshipStatus:'non_citizen',priorConvictions:true,supervisionStatus:'both',hasProfessionalLicense:true}))
    .toEqual(['both','immigrationReview','prior','license']);
});

it('requires a current care gap or agency answer for urgent detention care', () => {
  const base = { custodyStatus: 'detained', hasMinorChildren: true, selectedConcerns: ['familyCare'] };
  for (const language of ['en','es','zh']) {
    for (const dependents of ['none','active','emergency',undefined] as const) {
      const keys = supportTopics({...base, civilUrgency: {dependents}});
      const items = supportCopy(keys, language).items;
      const care = items.filter(item => item.key !== 'agency');
      expect(care).toHaveLength(1);
      expect(care[0].priority).toBe(dependents === 'active' || dependents === 'emergency');
    }
    expect(supportCopy(['supervision'], language).items[0]).toMatchObject({pinned:true});
  }
  expect(supportTopics({...base, selectedConcerns: [], civilUrgency:{dependents:'active'}})).toEqual(['routineDetainedCare']);
  expect(reopenedTopics(base)).toEqual(['savedLimit']);
});

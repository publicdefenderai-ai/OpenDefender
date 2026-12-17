import { expect, test } from "@playwright/test";
import { readFileSync } from "node:fs";
import { allTexasCharges } from "./helpers/texas-catalog";


const rows = JSON.parse(readFileSync("shared/texas-ranked-possession.json", "utf8")) as Array<{
  id: string; name: string; conduct: string; penalty: string; category: string;
}>;
test("Texas selector distinguishes six possession branches and preserves the marijuana ID", async ({ request }) => {
  const charges = await allTexasCharges(request);
  for (const row of rows) {
    const charge = charges.find((value: { id: string }) => value.id === row.id);
    expect(charge.instructionRef).toContain(row.id === "tx-possession-of-marijuana" ? "CPJC 81.8" : "CPJC 81.10");
    expect(charge).toMatchObject({ name: row.name, description: row.conduct, maxPenalty: row.penalty, category: row.category });
  }
  expect(charges.some((row: {id: string}) => row.id === "tx-possession-of-controlled-substance")).toBe(false);
});

test("Texas selector keeps value-based theft and repeat theft distinct", async ({ request }) => {
  const charges = await allTexasCharges(request);
  for (const [id, category, code] of [
    ["tx-pc-31-03-e-2-a", "misdemeanor", "31.03(e)(2)(A)"],
    ["tx-pc-31-03-e-4-d", "felony", "31.03(e)(4)(D)"],
  ]) {
    const selected = charges.find((row: {id:string}) => row.id === id);
    expect(selected).toMatchObject({id, category, code});
    expect(selected.instructionRef).toContain("CPJC 31.2");
  }
  expect(charges.some((row: {id:string}) => row.id === "tx-theft-under-2500")).toBe(false);
});

test("Texas property choices replace the ambiguous under-$2,500 guidance", async ({ request }) => {
  const charges = await allTexasCharges(request);
  for (const [id, code] of [
    ["tx-pc-31-03-e-1", "31.03(e)(1)"], ["tx-pc-31-03-e-2-b", "31.03(e)(2)(B)"],
    ["tx-pc-31-03-e-3", "31.03(e)(3)"], ["tx-criminal-trespass", "30.05(d)(1)"],
    ["tx-pc-31-07-unauthorized-use", "31.07(b)"],
  ]) expect(charges.find((r:{id:string}) => r.id === id)).toMatchObject({id,code});
  expect(charges.some((r:{id:string}) => r.id === "tx-theft-under-2500")).toBe(false);
});

test("Texas selector separates force, flight and identification branches", async ({request}) => {
  const charges = await allTexasCharges(request);
  for (const [id, code] of [
    ["tx-pc-38-03-c","38.03(c)"], ["tx-pc-38-03-d","38.03(d)"],
    ["tx-evading-arrest","38.04(b)"], ["tx-pc-38-04-prior","38.04(b)(1)"],
    ["tx-pc-38-04-vehicle","38.04(b)(2)(A)"], ["tx-failure-to-identify","38.02(c)(1)"],
    ["tx-pc-38-02-fugitive-refusal","38.02(d)(1)"], ["tx-pc-38-02-false","38.02(c)(2)"],
    ["tx-pc-38-02-fugitive-false","38.02(d)(2)"],
  ]) expect(charges.find((r:{id:string}) => r.id === id)).toMatchObject({id,code});
  expect(charges.some((r:{id:string}) => r.id === "tx-resisting-arrest")).toBe(false);
});

test("Texas selector requires a specific weapons branch and returns the three ranked charge families", async ({ request }) => {
  const charges = await allTexasCharges(request);
  const reviewed = JSON.parse(readFileSync("shared/texas-priority-closeout.json", "utf8"));
  for (const {id, code, category, penalty} of reviewed) {
    expect(charges.find((r: {id: string}) => r.id === id)).toMatchObject({id, code, category, maxPenalty: penalty});
  }
  expect(charges.find((r: {id: string}) => r.id === "tx-unlawful-carrying-of-weapon")).toBeUndefined();
});

test("Texas offers only the reviewed handgun carrying branches", async ({request}) => {
  const charges = await allTexasCharges(request);
  const reviewed = JSON.parse(readFileSync("shared/texas-carry-branches.json", "utf8"));
  for (const row of reviewed) {
    expect(charges.find((charge: {id: string}) => charge.id === row.id)).toMatchObject({
      id: row.id, code: row.code, category: row.category, maxPenalty: row.penalty,
    });
  }
  expect(charges.some((charge: {code: string}) => charge.code === "46.02(a)(2)(A)")).toBe(false);
  expect(charges.some((charge: {id: string}) => charge.id === "tx-unlawful-carrying-of-weapon")).toBe(false);
});

test("Texas selector returns the reviewed theft and criminal-mischief loss branches", async ({request}) => {
  const charges = await allTexasCharges(request);
  const reviewed = JSON.parse(readFileSync("shared/texas-property-loss.json","utf8"));
  for (const row of reviewed) {
    expect(charges.find((r: {id:string})=>r.id===row.id))
      .toMatchObject({id:row.id,code:row.code,maxPenalty:row.penalty,category:row.category});
  }
});

test("Texas selector exposes specific burglary and trespass branches and preserves the legacy holds", async ({request}) => {
  const charges = await allTexasCharges(request);
  const reviewed = JSON.parse(readFileSync("shared/texas-ranked-burglary.json","utf8"));
  for (const row of reviewed) {
    expect(charges.find((r: {id:string}) => r.id===row.id)).toMatchObject({
      id:row.id, code:row.code, category:row.category, maxPenalty:row.penalty,
    });
  }
  expect(charges.some((r: {id:string}) => r.id==="tx-commercial-burglary")).toBe(false);
});

test("Texas selector exposes source-bound possession grades and the residential treatment center choice", async ({request}) => {
  const charges = await allTexasCharges(request);
  const reviewed=JSON.parse(readFileSync("shared/texas-possession-weights.json","utf8"));
  for (const row of reviewed) {
    expect(charges.find((r:{id:string})=>r.id===row.id)).toMatchObject({
      id:row.id,code:row.code,category:row.category,maxPenalty:row.penalty,
    });
  }
  expect(charges.find((r:{id:string})=>r.id==="tx-pc-30-05-shelter")).toBeUndefined();
});

test("Texas manufacturing and delivery choices preserve group-specific weight penalties", async ({request}) => {
  const charges = await allTexasCharges(request);
  const delivery=JSON.parse(readFileSync("shared/texas-ranked-delivery.json","utf8"));
  for (const row of delivery) {
    const choice=charges.find((charge:{id:string})=>charge.id===row.id);
    expect(choice).toMatchObject({id:row.id,name:row.name,code:row.code,description:row.conduct,maxPenalty:row.penalty,category:"felony"});
    expect(choice.instructionRef).toContain("transfer theory only");
    expect(choice.searchAliases).toContain(row.dpsCode);
  }
  for (const id of ["tx-possession-with-intent-to-distribute","tx-distribution-of-controlled-substance","tx-manufacturing-controlled-substance","tx-drug-trafficking"]) {
    expect(charges.some((charge:{id:string})=>charge.id===id)).toBe(false);
  }
});

test("Texas family-safety choices distinguish mental states, duties and repeat grades", async ({request}) => {
  const charges = await allTexasCharges(request);
  const family=JSON.parse(readFileSync("shared/texas-family-safety.json","utf8"));
  for (const r of family) {
    const choice=charges.find((c:{id:string})=>c.id===r.id);
    expect(choice).toMatchObject({id:r.id,name:r.name,code:r.code,description:r.conduct,maxPenalty:r.penalty,category:r.category});
  }
  expect(charges.find((c:{id:string})=>c.id==="tx-pc-22-041-endanger").instructionRef).toContain("child and act theory only");
  expect(charges.find((c:{id:string})=>c.id==="tx-pc-25-11-continuous").instructionRef).toContain("CPJC 25.22");
});

test("Texas justice-process choices preserve ordinary, corpse and juror grades and speech defenses", async ({request}) => {
  const charges = await allTexasCharges(request);
  const reviewed=JSON.parse(readFileSync("shared/texas-justice-process.json","utf8"));
  for (const row of reviewed) expect(charges.find((r:{id:string})=>r.id===row.id)).toMatchObject({name:row.name,code:row.code,description:row.conduct,maxPenalty:row.penalty,category:row.category});
  expect(charges.find((r:{id:string})=>r.id==="tx-pc-38-15-a-1").description).toContain("speech only");
  expect(charges.find((r:{id:string})=>r.id==="tx-pc-37-09-unreported-corpse").category).toBe("misdemeanor");
  expect(charges.find((r:{id:string})=>r.id==="tx-pc-36-06-obstruction-juror").maxPenalty).toContain("Second-degree felony");
});

test("Texas road-safety choices correct reckless driving and replace generic hit-and-run", async ({request}) => {
  const charges = await allTexasCharges(request);
  const reviewed=JSON.parse(readFileSync("shared/texas-road-safety.json","utf8"));
  for(const row of reviewed) expect(charges.find((r:{id:string})=>r.id===row.id)).toMatchObject({name:row.name,code:row.code,description:row.conduct,maxPenalty:row.penalty,category:row.category});
  expect(charges.find((r:{id:string})=>r.id==="tx-hit-and-run")).toBeUndefined();
  expect(charges.find((r:{id:string})=>r.id==="tx-reckless-driving").maxPenalty).toContain("30 days");
  expect(charges.find((r:{id:string})=>r.id==="tx-tn-550-021-other-injury").maxPenalty).toContain("$5,000");
});


test("Texas fraud selector distinguishes quantities, duties and legacy identities", async ({request})=>{
 const charges = await allTexasCharges(request);
 const rows=JSON.parse(readFileSync("shared/texas-card-identity-fraud.json","utf8"));
 for(const r of rows)expect(charges.find((c:{id:string})=>c.id===r.id)).toMatchObject({id:r.id,code:r.code,description:r.conduct,maxPenalty:r.penalty});
 expect(charges.some((c:{id:string})=>["tx-identity-theft","tx-credit-card-fraud"].includes(c.id))).toBe(false);
});


test("Texas protected assault selector preserves injury, threat and contact grades", async ({request})=>{
 const charges = await allTexasCharges(request);const rows=JSON.parse(readFileSync("shared/texas-protected-assault.json","utf8"));
 for(const r of rows)expect(charges.find((c:{id:string})=>c.id===r.id)).toMatchObject({id:r.id,code:r.code,description:r.conduct,maxPenalty:r.penalty,category:r.category});
 expect(charges.some((c:{id:string})=>c.id==="tx-assault-on-peace-officer")).toBe(false);
});


test("Texas robbery IDs stay unique and restraint/jugging branches retain exact guidance", async ({request})=>{
 const charges = await allTexasCharges(request);const rows=JSON.parse(readFileSync("shared/texas-robbery-restraint.json","utf8"));
 for(const r of rows){expect(charges.filter((c:{id:string})=>c.id===r.id)).toHaveLength(1);expect(charges.find((c:{id:string})=>c.id===r.id)).toMatchObject({id:r.id,name:r.name,code:r.code,description:r.conduct,maxPenalty:r.penalty,category:r.category});}
 for(const id of ["tx-bank-robbery","tx-attempted-robbery"])expect(charges.some((c:{id:string})=>c.id===id)).toBe(false);
});


test("Texas threats and false alerts expose exact intent and grading while withholding the old blanket ID", async ({request})=>{
 const charges = await allTexasCharges(request);const rows=JSON.parse(readFileSync("shared/texas-threats-alerts.json","utf8"));
 for(const r of rows)expect(charges.find((c:{id:string})=>c.id===r.id)).toMatchObject({id:r.id,name:r.name,code:r.code,description:r.conduct,maxPenalty:r.penalty,category:r.category});
 expect(charges.some((c:{id:string})=>c.id==="tx-terroristic-threat")).toBe(false);
});


test("Texas prohibited possession preserves source-specific authorizations and special death penalties", async ({request})=>{
 const charges = await allTexasCharges(request);const rows=JSON.parse(readFileSync("shared/texas-prohibited-possession.json","utf8"));
 for(const r of rows)expect(charges.find((c:{id:string})=>c.id===r.id)).toMatchObject({id:r.id,name:r.name,code:r.code,description:r.conduct,maxPenalty:r.penalty,category:r.category});
 for(const r of rows.filter((r:{id:string})=>r.id.endsWith("employee-death")))expect(charges.find((c:{id:string})=>c.id===r.id).maxPenalty).toContain("$250,000");
});


test("Texas intoxication-harm selector preserves child, injury and death grading", async ({request})=>{
 const charges = await allTexasCharges(request);const rows=JSON.parse(readFileSync("shared/texas-intoxication-harm.json","utf8"));
 for(const r of rows){expect(charges.filter((c:{id:string})=>c.id===r.id)).toHaveLength(1);expect(charges.find((c:{id:string})=>c.id===r.id)).toMatchObject({id:r.id,name:r.name,code:r.code,description:r.conduct,maxPenalty:r.penalty,category:r.category});}
 expect(charges.find((c:{id:string})=>c.id==="tx-vehicular-homicide").maxPenalty).toContain("not once the recipient is 19");
});


test("Texas child sexual-offense choices preserve age, conduct and enhanced penalty distinctions", async ({request})=>{
 const charges = await allTexasCharges(request);const rows=JSON.parse(readFileSync("shared/texas-child-sexual-offenses.json","utf8"));
 for(const r of rows){expect(charges.filter((c:{id:string})=>c.id===r.id)).toHaveLength(1);expect(charges.find((c:{id:string})=>c.id===r.id)).toMatchObject({id:r.id,name:r.name,code:r.code,description:r.conduct,maxPenalty:r.penalty,category:r.category});}
 expect(charges.find((c:{id:string})=>c.id==="tx-pc-22-021-a-under10").maxPenalty).toContain("25 to 99");
});


test("Texas communications choices preserve speech limits and grade distinctions", async ({request})=>{
 const charges = await allTexasCharges(request);const rows=JSON.parse(readFileSync("shared/texas-communications-stalking.json","utf8"));
 for(const r of rows)expect(charges.find((c:{id:string})=>c.id===r.id)).toMatchObject({id:r.id,name:r.name,code:r.code,description:r.conduct,maxPenalty:r.penalty,category:r.category});
 expect(charges.find((c:{id:string})=>c.id==="tx-pc-42-07-internet-publication").description).toContain("matter of public concern");
});


test("Texas animal-cruelty selector preserves separate conduct and repeat grading", async ({request})=>{
 const charges = await allTexasCharges(request);const rows=JSON.parse(readFileSync("shared/texas-animal-cruelty.json","utf8"));
 for(const r of rows)expect(charges.find((c:{id:string})=>c.id===r.id)).toMatchObject({id:r.id,name:r.name,code:r.code,description:r.conduct,maxPenalty:r.penalty,category:r.category});
 expect(charges.some((c:{id:string})=>c.id==="tx-animal-cruelty-misdemeanor")).toBe(false);
});


test("Texas protective-firearm choices preserve notice and finite-term review boundaries",async({request})=>{
 const charges = await allTexasCharges(request);const rows=JSON.parse(readFileSync("shared/texas-protective-firearms.json","utf8"));
 for(const r of rows){expect(charges.filter((c:{id:string})=>c.id===r.id)).toHaveLength(1);expect(charges.find((c:{id:string})=>c.id===r.id)).toMatchObject({id:r.id,name:r.name,code:r.code,description:r.conduct,maxPenalty:r.penalty,category:r.category});}
});


test("Texas indecent-contact selector preserves intent, nonconsent and special-grading boundaries", async ({request})=>{
 const charges = await allTexasCharges(request);const rows=JSON.parse(readFileSync("shared/texas-indecent-contact.json","utf8"));
 for(const r of rows)expect(charges.find((c:{id:string})=>c.id===r.id)).toMatchObject({id:r.id,name:r.name,code:r.code,description:r.conduct,maxPenalty:r.penalty,category:r.category});
 expect(charges.some((c:{id:string})=>c.id==="tx-indecent-exposure")).toBe(false);
});


test("Texas sexual-commerce selector distinguishes receiving, paying and promotion roles", async ({request})=>{
 const charges = await allTexasCharges(request);const rows=JSON.parse(readFileSync("shared/texas-sexual-commerce.json","utf8"));
 for(const r of rows)expect(charges.find((c:{id:string})=>c.id===r.id)).toMatchObject({id:r.id,name:r.name,code:r.code,description:r.conduct,maxPenalty:r.penalty,category:r.category});
 expect(charges.some((c:{id:string})=>c.id==="tx-solicitation")).toBe(false);
});

test("Texas public-peace choices keep branch grades and retire generic disorderly conduct", async ({request})=>{
 const charges = await allTexasCharges(request);const rows=JSON.parse(readFileSync("shared/texas-public-peace.json","utf8"));
 for(const r of rows){expect(charges.filter((c:{id:string})=>c.id===r.id)).toHaveLength(1);expect(charges.find((c:{id:string})=>c.id===r.id)).toMatchObject({id:r.id,name:r.name,code:r.code,description:r.conduct,maxPenalty:r.penalty,category:r.category});}
 expect(charges.some((c:{id:string})=>c.id==="tx-disorderly-conduct")).toBe(false);
 expect(charges.some((c:{id:string})=>c.id==="tx-discharge-of-firearm-in-city")).toBe(false);
 expect(charges.find((c:{id:string})=>c.id==="tx-pc-42-01-road-discharge").maxPenalty).toContain("Class C misdemeanor");
 expect(charges.find((c:{id:string})=>c.id==="tx-pc-42-03-obstruct-exhibition").description).toContain("All three acts are required");
 expect(charges.find((c:{id:string})=>c.id==="tx-pc-42-03-obstruct-emergency-vehicle").description).toContain("audible OR visual");
});

test("Texas records and bail branches remain complete beyond the first 500 catalog choices", async ({ request }) => {
  const charges = await allTexasCharges(request);
  expect(charges).toHaveLength(1493);
  const batch = JSON.parse(readFileSync("shared/texas-records-bail.json", "utf8"));
  for (const row of batch) expect(charges.find(c => c.id === row.id)).toMatchObject({name:row.name,code:row.code,description:row.conduct,maxPenalty:row.penalty,category:row.category});
  for (const id of ["tx-failure-to-appear", "tx-false-info-to-police"]) expect(charges.some(c => c.id === id)).toBe(false);
});


test("Texas deadly-conduct and fluid-contact branches retain distinct predicates", async ({request}) => {
 const charges=await allTexasCharges(request);const rows=JSON.parse(readFileSync("shared/texas-deadly-fluid.json","utf8"));
 for(const row of rows)expect(charges.find(c=>c.id===row.id)).toMatchObject({id:row.id,name:row.name,code:row.code,category:row.category,description:row.conduct,maxPenalty:row.penalty});
 expect(charges.find(c=>c.id==="tx-pc-22-05-reckless-danger").maxPenalty).toMatch(/^Class A/);
 expect(charges.find(c=>c.id==="tx-pc-22-05-discharge-vehicle").description).toContain("reckless as to whether it is occupied");
 expect(charges.find(c=>c.id==="tx-pc-22-11-public-duty-other-liquid").maxPenalty).toContain("not backdated");
 expect(charges.find(c=>c.id==="tx-pc-22-11-tcco-retaliation-listed").description).toContain("applicable duty or retaliation nexus");
});

test("Texas Class C disorderly branches preserve speech limits and exact privacy locations", async ({request}) => {
 const charges=await allTexasCharges(request);
 const batch=JSON.parse(readFileSync("shared/texas-disorderly-class-c.json","utf8"));
 for(const row of batch)expect(charges.find(c=>c.id===row.id)).toMatchObject({id:row.id,name:row.name,code:row.code,category:"misdemeanor",description:row.conduct,maxPenalty:row.penalty});
 expect(charges.some(c=>c.id==="tx-disorderly-conduct")).toBe(false);
 expect(charges.some(c=>c.code==="42.01(a)(4)")).toBe(false);
 expect(charges.find(c=>c.id==="tx-pc-42-01-fighting-words").description).toContain("insults, or a listener’s offense alone are insufficient");
 expect(charges.find(c=>c.id==="tx-pc-42-01-public-noise").description).toContain("AFTER notice");
 expect(charges.find(c=>c.id==="tx-pc-42-01-looking-dwelling").description).toContain("entering another’s property AND");
});


test("Texas service and forgery choices preserve value, age and legacy boundaries", async ({request})=>{
 const charges=await allTexasCharges(request);const batch=JSON.parse(readFileSync("shared/texas-service-forgery.json","utf8"));
 expect(charges.some(c=>c.id==="tx-forgery")).toBe(false);
 for(const row of batch)expect(charges.find(c=>c.id===row.id)).toMatchObject({code:row.code,category:row.category,description:row.conduct,maxPenalty:row.penalty});
 expect(charges.find(c=>c.id==="tx-pc-32-21-value-100-750")?.maxPenalty).toMatch(/^Class A/);
 expect(charges.find(c=>c.id==="tx-pc-32-21-value-100-750-elderly")?.maxPenalty).toMatch(/^State jail/);
 expect(charges.find(c=>c.id==="tx-pc-31-04-nonpayment-100-750")?.description).toContain("but not (c)’s separate notice conditions");
});


test("Texas roadway duties preserve specific fines and conditional duties",async({request})=>{
 const charges=await allTexasCharges(request);const batch=JSON.parse(readFileSync("shared/texas-roadway-duties.json","utf8"));
 expect(batch).toHaveLength(22);expect(charges.some(c=>c.id==="tx-forgery")).toBe(false);
 for(const row of batch)expect(charges.find(c=>c.id===row.id)).toMatchObject({code:row.code,category:row.category,description:row.conduct,maxPenalty:row.penalty});
 expect(charges.find(c=>c.id==="tx-trc-504-945-number-color-one-prior")?.maxPenalty).toContain("maximum fine of $600");
 expect(charges.find(c=>c.id==="tx-trc-545-421-imminent-danger")?.maxPenalty).toMatch(/^Class A/);
 expect(charges.find(c=>c.id==="tx-trc-550-025-license-under-200")?.description).toContain("ONLY IF REQUESTED AND AVAILABLE");
});


test("Texas supervision and obstruction scopes require exact conduct and status",async({request})=>{
 const charges=await allTexasCharges(request);const batch=JSON.parse(readFileSync("shared/texas-supervision-obstruction.json","utf8"));
 expect(batch).toHaveLength(10);expect(charges.some(c=>c.id==="tx-accessory-after-the-fact")).toBe(false);expect(charges.some(c=>c.id==="tx-forgery")).toBe(false);
 for(const row of batch)expect(charges.find(c=>c.id===row.id)).toMatchObject({code:row.code,category:row.category,description:row.conduct,maxPenalty:row.penalty});
 expect(charges.find(c=>c.id==="tx-pc-38-05-warn-ordinary")?.maxPenalty).toMatch(/^Class A/);expect(charges.find(c=>c.id==="tx-pc-38-14-attempt")?.maxPenalty).toMatch(/^State jail/);
 expect(charges.find(c=>c.id==="tx-pc-38-112-super-intensive")?.description).toContain("not merely on ordinary parole");
});


test("Texas mail and identifier scopes retain addressee and instrument thresholds",async({request})=>{
 const charges=await allTexasCharges(request);const batch=JSON.parse(readFileSync("shared/texas-mail-identity.json","utf8"));
 expect(batch).toHaveLength(23);expect(charges.some(c=>c.id==="tx-pc-32-56-mail-key-ordinary")).toBe(true);
 for(const row of batch)expect(charges.find(c=>c.id===row.id)).toMatchObject({code:row.code,category:row.category,description:row.conduct,maxPenalty:row.penalty});
 expect(charges.find(c=>c.id==="tx-pc-31-20-negotiable-up-to-5")?.maxPenalty).toMatch(/^State jail/);expect(charges.find(c=>c.id==="tx-pc-31-20-negotiable-6-9")?.maxPenalty).toMatch(/^Third-degree/);
 expect(charges.find(c=>c.id==="tx-pc-31-11-reasonable")?.description).toContain("AFFIRMATIVE DEFENSE");
});


test("Texas protective-order followups preserve exact predicates and exclude held aliases",async({request})=>{
 const charges=await allTexasCharges(request);const batch=JSON.parse(readFileSync("shared/texas-protective-order-followups.json","utf8"));
 expect(batch).toHaveLength(10);
 for(const row of batch)expect(charges.find(c=>c.id===row.id)).toMatchObject({code:row.code,category:row.category,description:row.conduct,maxPenalty:row.penalty});
 expect(charges.find(c=>c.id==="tx-pc-25-072-qualifying-weapon")?.description).toContain("WHILE POSSESSING");
 expect(charges.find(c=>c.id==="tx-pc-25-071-no-contact-ordinary")?.description).toContain("prohibits ANY communication");
 expect(charges.some(c=>c.id==="tx-pc-32-56-mail-key-ordinary")).toBe(true);
});


test("Texas drug-test and inhalant scopes retain intent, lawful-test and recipient conditions",async({request})=>{
 const charges=await allTexasCharges(request);const batch=JSON.parse(readFileSync("shared/texas-drug-test-inhalants.json","utf8"));expect(batch).toHaveLength(12);
 for(const row of batch)expect(charges.find(c=>c.id===row.id)).toMatchObject({code:row.code,category:row.category,description:row.conduct,maxPenalty:row.penalty});
 expect(charges.find(c=>c.id==="tx-hsc-481-133-use")?.description).toContain("LAWFULLY ADMINISTERED");
 expect(charges.find(c=>c.id==="tx-hsc-485-033-deliver")?.description).toContain("AT THE TIME");
 expect(charges.some(c=>c.id==="tx-pc-32-56-mail-key-ordinary")).toBe(true);
});

test("Texas arson and reckless damage preserve branch-specific grades and exceptions",async({request})=>{
 const charges=await allTexasCharges(request);const batch=JSON.parse(readFileSync("shared/texas-arson-damage.json","utf8"));expect(batch).toHaveLength(11);
 for(const row of batch)expect(charges.find(c=>c.id===row.id)).toMatchObject({code:row.code,category:row.category,description:row.conduct,maxPenalty:row.penalty});
 expect(charges.find(c=>c.id==="tx-pc-28-02-open-land")?.description).toContain("EXCEPTS controlled burning");
 expect(charges.find(c=>c.id==="tx-pc-28-02-reckless-injury")?.maxPenalty).toMatch(/^State jail felony/);
 expect(charges.find(c=>c.id==="tx-pc-28-04-reckless-damage")?.maxPenalty).toMatch(/^Class C misdemeanor/);
 expect(charges.some(c=>c.id==="tx-pc-32-56-mail-key-ordinary")).toBe(true);
});

test("Texas graffiti and electrical infrastructure preserve exact loss and outage gates",async({request})=>{
 const charges=await allTexasCharges(request);const batch=JSON.parse(readFileSync("shared/texas-property-interference.json","utf8"));expect(batch).toHaveLength(11);
 for(const row of batch)expect(charges.find(c=>c.id===row.id)).toMatchObject({code:row.code,category:row.category,description:row.conduct,maxPenalty:row.penalty});
 expect(charges.find(c=>c.id==="tx-pc-28-08-750-2500")?.maxPenalty).toMatch(/^Class A/);
 expect(charges.find(c=>c.id==="tx-pc-28-08-protected-place")?.maxPenalty).toMatch(/^State jail/);
 expect(charges.find(c=>c.id==="tx-pc-28-09-specified-method")?.description).toContain("AT LEAST TWO HOURS OR");
 expect(charges.find(c=>c.id==="tx-pc-28-09-specified-method")?.description).toContain("completed offense still requires the extended outage");
 expect(charges.find(c=>c.id==="tx-pc-28-08-protected-place")?.description).toContain("at least $750 but less than $30,000");
 expect(charges.some(c=>c.id==="tx-pc-32-56-mail-key-ordinary")).toBe(true);
});

test("Texas railroad scopes retain exact injury, loss and labor-right boundaries",async({request})=>{
 const charges=await allTexasCharges(request);const batch=JSON.parse(readFileSync("shared/texas-railroad-interference.json","utf8"));expect(batch).toHaveLength(24);
 for(const row of batch)expect(charges.find(c=>c.id===row.id)).toMatchObject({code:row.code,category:row.category,description:row.conduct,maxPenalty:row.penalty});
 expect(charges.find(c=>c.id==="tx-pc-28-07-entry")?.description).toContain("AS LONG AS");
 expect(charges.find(c=>c.id==="tx-pc-28-07-projectile-injury")?.maxPenalty).toMatch(/^Third-degree/);
 expect(charges.find(c=>c.id==="tx-pc-28-07-obstruct-100-750")?.maxPenalty).toMatch(/^Class B/);
 expect(charges.find(c=>c.id==="tx-pc-28-07-derail-300000-plus")?.description).toContain("MOVES ON TRACKS");
 expect(charges.some(c=>c.id==="tx-pc-32-56-mail-key-ordinary")).toBe(true);
});

test("Texas theft instruments retain intended-grade and coin-machine boundaries",async({request})=>{
 const charges=await allTexasCharges(request);const batch=JSON.parse(readFileSync("shared/texas-theft-instruments.json","utf8"));expect(batch).toHaveLength(18);
 for(const row of batch)expect(charges.find(c=>c.id===row.id)).toMatchObject({code:row.code,category:row.category,description:row.conduct,maxPenalty:row.penalty});
 expect(charges.find(c=>c.id==="tx-pc-16-01-possess-intended-sj")?.maxPenalty).toMatch(/^Class A/);
 expect(charges.find(c=>c.id==="tx-pc-16-01-sell")?.maxPenalty).toMatch(/^State jail/);
 expect(charges.find(c=>c.id==="tx-pc-31-15-possess")?.description).toContain("WITH INTENT TO USE THE INSTRUMENT TO COMMIT THEFT");
 expect(charges.find(c=>c.id==="tx-pc-30-03-coin-machine")?.maxPenalty).toContain("minimum confinement to 180 days");
 expect(charges.some(c=>c.id==="tx-pc-16-01-possess-intended-c")).toBe(false);
});

test("Texas organized retail scopes retain concert, repetition, value and presumption boundaries",async({request})=>{
 const charges=await allTexasCharges(request);const batch=JSON.parse(readFileSync("shared/texas-organized-retail.json","utf8"));expect(batch).toHaveLength(24);
 for(const row of batch)expect(charges.find(c=>c.id===row.id)).toMatchObject({code:row.code,category:row.category,description:row.conduct,maxPenalty:row.penalty});
 expect(charges.find(c=>c.id==="tx-pc-31-16-concert-under100")?.maxPenalty).toMatch(/^Class B/);
 expect(charges.find(c=>c.id==="tx-pc-31-16-repeated-150000-plus")?.maxPenalty).toMatch(/^First-degree/);
 expect(charges.find(c=>c.id==="tx-pc-31-16-benefit-750-2500")?.description).toContain("COMMITTED BY ANOTHER PERSON");
 expect(charges.find(c=>c.id==="tx-pc-31-16-overwhelm-100-750")?.description).toContain("permits, but does not require");
 expect(charges.some(c=>c.id==="tx-pc-32-56-mail-key-ordinary")).toBe(true);
});

test("Texas escape scopes distinguish actual custody, facilitation and implements",async({request})=>{
 const charges=await allTexasCharges(request);const batch=JSON.parse(readFileSync("shared/texas-escape-custody.json","utf8"));expect(batch).toHaveLength(16);
 for(const row of batch)expect(charges.find(c=>c.id===row.id)).toMatchObject({code:row.code,category:row.category,description:row.conduct,maxPenalty:row.penalty});
 expect(charges.find(c=>c.id==="tx-pc-38-06-ordinary")?.maxPenalty).toMatch(/^Class A/);
 expect(charges.find(c=>c.id==="tx-pc-38-07-employee-secure-felony-confinement")?.description).toContain("AFTER CONVICTION OF A FELONY");
 expect(charges.find(c=>c.id==="tx-pc-38-09-provide-deadly-weapon")?.description).toContain("person in custody OR an inmate");
 expect(charges.find(c=>c.id==="tx-pc-38-09-introduce-ordinary")?.description).toContain("Introduction into a correctional facility and provision to an inmate are separate");
 expect(charges.some(c=>c.id==="tx-pc-32-56-mail-key-ordinary")).toBe(true);
});

test("Texas commitment and remaining custody scopes retain independent predicates and exceptions",async({request})=>{
 const charges=await allTexasCharges(request);const batch=JSON.parse(readFileSync("shared/texas-commitment-custody.json","utf8"));expect(batch).toHaveLength(35);
 for(const row of batch)expect(charges.find(c=>c.id===row.id)).toMatchObject({code:row.code,category:row.category,description:row.conduct,maxPenalty:row.penalty});
 expect(charges.find(c=>c.id==="tx-pc-38-07-juvenile-felony-status")?.description).toContain("SEPARATELY");
 expect(charges.find(c=>c.id==="tx-pc-38-113-fail-report")?.description).toContain("ALL THREE");
 expect(charges.find(c=>c.id==="tx-pc-38-114-provide-ordinary")?.description).toContain("EXCLUDES ITEMS SPECIFICALLY PROHIBITED BY §38.11");
 expect(charges.find(c=>c.id==="tx-pc-38-115-overflight-ordinary")?.description).toContain("Exactly 400 feet is included");
 expect(charges.some(c=>c.id==="tx-pc-32-56-mail-key-ordinary")).toBe(true);
});
test("Texas mail-key choices use distinct ordinary and same-enactment repeat scopes",async({request})=>{
 const charges=await allTexasCharges(request);const batch=JSON.parse(readFileSync("shared/texas-mail-key.json","utf8"));expect(batch).toHaveLength(2);
 for(const row of batch)expect(charges.find(c=>c.id===row.id)).toMatchObject({code:row.code,category:row.category,description:row.conduct,maxPenalty:row.penalty});
 expect(charges.find(c=>c.id==="tx-pc-32-56-mail-key-ordinary")?.maxPenalty).toContain("2–10 years");
 expect(charges.find(c=>c.id==="tx-pc-32-56-mail-key-repeat")?.maxPenalty).toContain("2–20 years");
 expect(charges.find(c=>c.id==="tx-pc-32-56-mail-key-repeat")?.description).toContain("prior offense’s actual statutory identity");
 expect(charges.filter(c=>c.code==="32.56(b)").map(c=>c.id).sort()).toEqual(batch.map((r:{id:string})=>r.id).sort());
});
test("Texas vulnerable-person exploitation and financial abuse keep definition and value limits",async({request})=>{
 const charges=await allTexasCharges(request);const batch=JSON.parse(readFileSync("shared/texas-vulnerable-financial.json","utf8"));expect(batch).toHaveLength(9);
 for(const row of batch)expect(charges.find(c=>c.id===row.id)).toMatchObject({code:row.code,category:row.category,description:row.conduct,maxPenalty:row.penalty});
 expect(charges.find(c=>c.id==="tx-pc-32-53-exploitation-child")?.description).toContain("14 years");
 expect(charges.find(c=>c.id==="tx-pc-32-53-exploitation-disabled")?.maxPenalty).toContain("shall run concurrently");
 expect(charges.find(c=>c.id==="tx-pc-32-55-financial-abuse-under-100")?.description).toContain("may, but need not");
 expect(charges.find(c=>c.id==="tx-pc-32-55-financial-abuse-150000-plus")?.maxPenalty).toContain("5–99 years or life");
});

test("Texas document execution and writing grades retain consent, price-difference and record limits",async({request})=>{
 const charges=await allTexasCharges(request);const batch=JSON.parse(readFileSync("shared/texas-document-writing.json","utf8"));expect(batch).toHaveLength(25);
 for(const row of batch)expect(charges.find(c=>c.id===row.id)).toMatchObject({code:row.code,category:row.category,description:row.conduct,maxPenalty:row.penalty});
 expect(charges.find(c=>c.id==="tx-pc-32-46-document-under-100-elderly-medicaid")?.maxPenalty).toContain("Class B misdemeanor");
 expect(charges.find(c=>c.id==="tx-pc-32-46-purported-court")?.description).toContain("without the public servant’s effective consent");
 expect(charges.find(c=>c.id==="tx-pc-32-47-price-300000-plus")?.description).toContain("price difference, not the whole property value");
 expect(charges.find(c=>c.id==="tx-pc-32-47-writing-recordable")?.description).toContain("governmental-record exclusion applies to every scope");
});

test("Texas gift-card scopes keep enactment identity, item counts and presumption limits",async({request})=>{
 const charges=await allTexasCharges(request);const batch=JSON.parse(readFileSync("shared/texas-gift-card.json","utf8"));expect(batch).toHaveLength(16);
 for(const row of batch)expect(charges.find(c=>c.id===row.id)).toMatchObject({code:row.code,category:row.category,description:row.conduct,maxPenalty:row.penalty});
 expect(charges.find(c=>c.id==="tx-pc-32-56-gift-use-5-9")?.description).toContain("with knowledge");
 expect(charges.find(c=>c.id==="tx-pc-32-56-gift-tamper-under-5")?.description).toContain("packaging alone is not automatically");
 expect(charges.find(c=>c.id==="tx-pc-32-56-gift-display-50-plus")?.maxPenalty).toContain("5–99 years or life");
 expect(charges.filter(c=>c.code?.startsWith("32.56")).map(c=>c.id).sort()).toEqual([...batch.map((r:{id:string})=>r.id),"tx-pc-32-56-mail-key-ordinary","tx-pc-32-56-mail-key-repeat","tx-pc-32-56-false-property-instrument",...JSON.parse(readFileSync("shared/texas-media-phishing.json","utf8")).map((r:{id:string})=>r.id)].sort());
});

test("Texas real-property instruments and transactions keep distinct scope and exception",async({request})=>{
 const charges=await allTexasCharges(request);const batch=JSON.parse(readFileSync("shared/texas-real-property.json","utf8"));expect(batch).toHaveLength(3);
 for(const row of batch)expect(charges.find(c=>c.id===row.id)).toMatchObject({code:row.code,category:row.category,description:row.conduct,maxPenalty:row.penalty});
 expect(charges.find(c=>c.id==="tx-pc-32-56-false-property-instrument")?.maxPenalty).toContain("Class A misdemeanor");
 expect(charges.find(c=>c.id==="tx-pc-32-57-advertise")?.maxPenalty).toContain("5–99 years or life");
 expect(charges.find(c=>c.id==="tx-pc-32-57-transaction")?.description).toContain("prosecution must negate the exception");
});

test("Texas media and phishing use exact enacted identities and incorporated federal definitions",async({request})=>{
 const charges=await allTexasCharges(request);const batch=JSON.parse(readFileSync("shared/texas-media-phishing.json","utf8"));expect(batch).toHaveLength(12);
 for(const row of batch)expect(charges.find(c=>c.id===row.id)).toMatchObject({code:row.code,category:row.category,description:row.conduct,maxPenalty:row.penalty});
 expect(charges.find(c=>c.id==="tx-pc-32-56-media-under-100")?.description).toContain("disseminated to another person");
 expect(charges.find(c=>c.id==="tx-pc-32-56-phishing-150000-plus")?.description).toContain("requires the person to provide the information");
 expect(charges.find(c=>c.id==="tx-pc-32-56-phishing-150000-plus")?.maxPenalty).toContain("5–99 years or life");
 for(const row of batch)expect(row.conduct).toContain("for content provided by another person");
});


test("Texas commercial bribery and fiduciary property scopes keep exact roles and elderly grades", async ({request}) => {
 const charges=await allTexasCharges(request);const rows=JSON.parse(readFileSync("shared/texas-fiduciary-property.json","utf8"));
 expect(rows).toHaveLength(15);for(const row of rows)expect(charges.find(c=>c.id===row.id)).toMatchObject({id:row.id,name:row.name,code:row.code,description:row.conduct,maxPenalty:row.penalty,category:row.category});
 expect(charges.find(c=>c.id==="tx-pc-32-43-commercial-bribery-giver").description).toContain("not strict liability");
 expect(charges.find(c=>c.id==="tx-pc-32-45-misapplication-under-100").maxPenalty).toMatch(/^Class C/);
 expect(charges.find(c=>c.id==="tx-pc-32-45-misapplication-under-100-elderly").maxPenalty).toMatch(/^Class B/);
 expect(charges.find(c=>c.id==="tx-pc-32-45-misapplication-under-100").description).toContain("military power of attorney");
});

test("Texas checks and business practices expose precise misdemeanor branches and retire the legacy felony", async ({request}) => {
 const charges=await allTexasCharges(request);const rows=JSON.parse(readFileSync("shared/texas-checks-business.json","utf8"));
 expect(rows).toHaveLength(22);for(const row of rows)expect(charges.find(c=>c.id===row.id)).toMatchObject({id:row.id,name:row.name,code:row.code,description:row.conduct,maxPenalty:row.penalty,category:'misdemeanor'});
 expect(charges.some(c=>c.id==='tx-check-fraud')).toBe(false);
 expect(charges.find(c=>c.id==='tx-pc-32-41-bad-check-ordinary').maxPenalty).toMatch(/^Class C/);
 expect(charges.find(c=>c.id==='tx-pc-32-41-bad-check-child-support').maxPenalty).toMatch(/^Class B/);
 expect(charges.find(c=>c.id==='tx-pc-32-42-false-measure-negligent').description).toContain('no previous conviction');
});

test('secured-creditor and transaction records retain exact branches and grades', async ({ request }) => {
 const charges = await allTexasCharges(request);
 const batch=JSON.parse(readFileSync('shared/texas-secured-transactions.json','utf8'));
 expect(batch).toHaveLength(41);for(const row of batch)expect(charges.find(c=>c.id===row.id)).toMatchObject({id:row.id,name:row.name,code:row.code,description:row.conduct,maxPenalty:row.penalty,category:row.category});
 expect(charges.find(c=>c.id==='tx-pc-32-33-hinder-under-100').maxPenalty).toMatch(/^Class C/);
 expect(charges.find(c=>c.id==='tx-pc-32-33-proceeds-300000-plus').maxPenalty).toMatch(/^First-degree/);
 expect(charges.find(c=>c.id==='tx-pc-32-34-location').maxPenalty).toMatch(/^Class A/);
 expect(charges.find(c=>c.id==='tx-pc-32-35-arranger-2500-29999').maxPenalty).toMatch(/^State jail/);
});

test('Texas credit, appraisal and contest fraud preserve distinct conduct and grading',async({request})=>{
 const charges=await allTexasCharges(request),rows=JSON.parse(readFileSync('shared/texas-credit-contests.json','utf8'));expect(rows).toHaveLength(18);
 for(const row of rows)expect(charges.find(c=>c.id===row.id)).toMatchObject({id:row.id,name:row.name,code:row.code,description:row.conduct,maxPenalty:row.penalty,category:row.category});
 expect(charges.find(c=>c.id==='tx-pc-32-32-appraisal-under-100').description).toContain('not the appraisal fee');
 expect(charges.find(c=>c.id==='tx-pc-32-44-recipient').maxPenalty).toMatch(/^Class A misdemeanor/);
 expect(charges.find(c=>c.id==='tx-pc-32-35-arranger-under-100').description).toContain('when §6.02 requires a culpable mental state');
});

test('Texas fraudulent instruments preserve specific predicates and incorporated property evidence',async({request})=>{
 const charges=await allTexasCharges(request),rows=JSON.parse(readFileSync('shared/texas-fraud-instruments.json','utf8'));expect(rows).toHaveLength(18);
 for(const row of rows)expect(charges.find(c=>c.id===row.id)).toMatchObject({id:row.id,name:row.name,code:row.code,description:row.conduct,maxPenalty:row.penalty,category:row.category});
 expect(charges.find(c=>c.id==='tx-pc-32-49-owner-public-servant').description).toContain('actor must know');
 expect(charges.find(c=>c.id==='tx-pc-37-101-forged-enhanced').maxPenalty).toMatch(/^Second-degree felony/);
 expect(charges.find(c=>c.id==='tx-pc-37-101-false-enhanced').description).toContain('intent to defraud or harm');
});

test('counterfeit objects, marks and unsigned checks retain their independent legal limits',async({request})=>{const charges=await allTexasCharges(request),rows=JSON.parse(readFileSync('shared/texas-counterfeit-objects.json','utf8'));expect(rows).toHaveLength(19);for(const r of rows)expect(charges.find(c=>c.id===r.id)).toMatchObject({id:r.id,name:r.name,code:r.code,description:r.conduct,maxPenalty:r.penalty,category:r.category});expect(charges.find(c=>c.id==='tx-pc-32-24-receiving').maxPenalty).toContain('former Class A');expect(charges.find(c=>c.id==='tx-pc-32-23-b2-under-100').description).toContain('knows or should have known');});

test('academic and military credential scopes preserve distinct uses and grade limits',async({request})=>{const charges=await allTexasCharges(request),rows=JSON.parse(readFileSync('shared/texas-credential-fraud.json','utf8'));expect(rows).toHaveLength(44);for(const r of rows)expect(charges.find(c=>c.id===r.id)).toMatchObject({id:r.id,name:r.name,code:r.code,description:r.conduct,maxPenalty:r.penalty,category:r.category});expect(charges.find(c=>c.id==='tx-pc-32-50-product').maxPenalty).toMatch(/^Class C/);expect(charges.find(c=>c.id==='tx-pc-32-54-fraudulent-priority').description).toContain('Chapter 302, Subchapter G');expect(charges.find(c=>c.id==='tx-pc-32-52-substandard-employment').description).toContain('religious');});


test('reviewed homicide replacements preserve separate grades without reviving historical identities',async({request})=>{const charges=await allTexasCharges(request),rows=JSON.parse(readFileSync('shared/texas-homicide-replacements.json','utf8'));expect(rows).toHaveLength(3);for(const r of rows)expect(charges.find(c=>c.id===r.id)).toMatchObject({id:r.id,name:r.name,code:r.code,description:r.conduct,maxPenalty:r.penalty,category:r.category});for(const id of ['tx-involuntary-manslaughter','tx-criminally-negligent-homicide'])expect(charges.some(c=>c.id===id)).toBe(false);expect(charges.find(c=>c.id==='tx-pc-19-04-critical-infrastructure-death').description).toContain('extended power outage');expect(charges.find(c=>c.id==='tx-pc-19-05-criminal-negligence-death').maxPenalty).toContain('180 days–2 years');});


test('critical-infrastructure homicide returns the general consent limits and applicable enhancement', async ({ request }) => {
 const row = (await allTexasCharges(request)).find(charge => charge.id === 'tx-pc-19-04-critical-infrastructure-death');
 expect(row).toBeDefined();
 expect(row.description).toContain('the actor knows lacks legal authority to act for the owner');
 expect(row.description).toContain('the actor knows cannot make reasonable decisions because of youth, mental disease or defect, or intoxication');
 expect(row.description).not.toMatch(/advanced.age/i);
 expect(row.maxPenalty).not.toContain('raise second-degree punishment to first degree');
 expect(row.maxPenalty).toContain('a first-degree offense with a qualifying prior has a 15-year minimum');
});


test('preparatory offenses preserve target-grade mappings and the peace-officer parole exception',async({request})=>{const charges=await allTexasCharges(request),rows=JSON.parse(readFileSync('shared/texas-preparatory-offenses.json','utf8'));expect(rows).toHaveLength(15);for(const r of rows)expect(charges.find(c=>c.id===r.id)).toMatchObject({id:r.id,name:r.name,code:r.code,description:r.conduct,maxPenalty:r.penalty,category:r.category});for(const id of ['tx-criminal-attempt','tx-conspiracy','tx-criminal-solicitation'])expect(charges.some(c=>c.id===id)).toBe(false);expect(charges.find(c=>c.id==='tx-pc-15-01-capital-peace-officer').maxPenalty).toContain('bars parole');expect(charges.find(c=>c.id==='tx-pc-15-02-conspiracy-state-jail').maxPenalty).toMatch(/^Class A/);expect(charges.find(c=>c.id==='tx-pc-15-03-solicitation-first').maxPenalty).toMatch(/^Second-degree/);});

test('minor solicitation and grooming preserve age, gang and registration distinctions',async({request})=>{const charges=await allTexasCharges(request),rows=JSON.parse(readFileSync('shared/texas-minor-solicitation.json','utf8'));expect(rows).toHaveLength(23);for(const r of rows)expect(charges.find(c=>c.id===r.id)).toMatchObject({id:r.id,name:r.name,code:r.code,description:r.conduct,maxPenalty:r.penalty,category:r.category});expect(charges.find(c=>c.id==='tx-pc-15-031-a-ordinary-second').description).toContain('actual minor younger than 17');expect(charges.find(c=>c.id==='tx-pc-15-031-b-gang-class-b').maxPenalty).toMatch(/^Class B/);expect(charges.find(c=>c.id==='tx-pc-15-032-grooming-2-prior').maxPenalty).toContain('H.B.2000');expect(charges.find(c=>c.id==='tx-pc-15-032-grooming-1-ordinary').description).toContain('either section but not both');for(const id of ['tx-criminal-solicitation','tx-sexual-exploitation-of-minor'])expect(charges.some(c=>c.id===id)).toBe(false);});

test('public identity and false reports keep exact recipient, hearing and defense scopes', async ({request}) => {
 const charges=await allTexasCharges(request);
 const family=JSON.parse(readFileSync('shared/texas-public-identity.json','utf8'));
 expect(family).toHaveLength(9);
 for(const row of family)expect(charges.find(c=>c.id===row.id)).toMatchObject({id:row.id,name:row.name,code:row.code,category:row.category,description:row.conduct,maxPenalty:row.penalty});
 expect(charges.find(c=>c.id==='tx-pc-37-082-port-entry').description).toContain('intent to commit a trafficking offense');
 expect(charges.find(c=>c.id==='tx-pc-37-081-report').maxPenalty).toMatch(/^Class C/);
 expect(charges.find(c=>c.id==='tx-pc-37-11-unauthorized-function').description).toContain('consensual interview');
 expect(charges.find(c=>c.id==='tx-pc-37-12-agency-property').description).toContain('separate exception');
 expect(charges.find(c=>c.id==='tx-pc-37-14-chapter-152').description).toContain('hearing under Family Code Chapter 152');
 expect(charges.find(c=>c.id==='tx-pc-37-14-abduction-hearing').description).toContain('Chapter 153, Subchapter I');
});

test('Texas perjury separates sworn and Chapter 132 conduct and preserves materiality safeguards', async ({request}) => {
 const charges=await allTexasCharges(request),family=JSON.parse(readFileSync('shared/texas-perjury.json','utf8'));
 expect(family).toHaveLength(6);
 for(const row of family)expect(charges.find(c=>c.id===row.id)).toMatchObject({id:row.id,name:row.name,code:row.code,category:row.category,description:row.conduct,maxPenalty:row.penalty});
 expect(charges.find(c=>c.id==='tx-pc-37-02-declaration').description).toContain('actual Chapter 132 declaration');
 expect(charges.find(c=>c.id==='tx-pc-37-02-prior-statement').maxPenalty).toMatch(/^Class A/);
 expect(charges.find(c=>c.id==='tx-pc-37-03-false-oath').description).toContain('jury in a jury trial');
 expect(charges.find(c=>c.id==='tx-pc-37-03-prior-statement').description).toContain('not merely one true material statement');
 expect(charges.find(c=>c.id==='tx-pc-37-03-declaration').description).toContain('before it became manifest');
});


test('Texas kidnapping keeps conduct, safe-release punishment and registration branches distinct',async({request})=>{
 const charges=await allTexasCharges(request),family=JSON.parse(readFileSync('shared/texas-kidnapping.json','utf8'));
 expect(family).toHaveLength(9);
 for(const group of ['Violent Crimes','Sexual Offenses']){
  const response=await request.get('/api/criminal-charges',{params:{jurisdiction:'TX',group,search:'kidnapping',limit:500}});
  expect(response.ok()).toBe(true);const body=await response.json();expect(body.success).toBe(true);expect(body.pagination.nextOffset).toBeNull();
  const familyIds=new Set(family.map((row:{id:string})=>row.id));
  const actual=body.charges.filter((row:{id:string})=>familyIds.has(row.id)).map((row:{id:string})=>row.id).sort();
  expect(actual).toEqual((group==='Violent Crimes'?family.map((row:{id:string})=>row.id):['tx-pc-20-04-sexual-abuse']).sort());
 }

 for(const row of family)expect(charges.find(c=>c.id===row.id)).toMatchObject({id:row.id,name:row.name,code:row.code,category:row.category,description:row.conduct,maxPenalty:row.penalty});
 expect(charges.find(c=>c.id==='tx-pc-20-03-kidnapping').maxPenalty).toMatch(/^Third-degree/);
 expect(charges.find(c=>c.id==='tx-pc-20-04-bodily-injury').description).toContain('injury alternative');
 expect(charges.find(c=>c.id==='tx-pc-20-04-sexual-abuse').description).toContain('without an under-17 victim condition');
 expect(charges.find(c=>c.id==='tx-pc-20-04-deadly-weapon').maxPenalty).toContain('at the punishment stage');
 expect(charges.find(c=>c.id==='tx-pc-20-04-hostage').description).toContain('not an aggravated-kidnapping defense');
});

test('Texas smuggling preserves all conduct routes, conditional minima and continuous-course safeguards',async({request})=>{
 const charges=await allTexasCharges(request),family=JSON.parse(readFileSync('shared/texas-smuggling.json','utf8'));
 expect(family).toHaveLength(29);
 for(const row of family)expect(charges.find(c=>c.id===row.id)).toMatchObject({id:row.id,name:row.name,code:row.code,category:row.category,description:row.conduct,maxPenalty:row.penalty});
 expect(charges.find(c=>c.id==='tx-pc-20-05-conceal-ordinary').maxPenalty).toMatch(/^Third-degree felony: a ten-year/);
 expect(charges.find(c=>c.id==='tx-pc-20-05-flight-flight').maxPenalty).toMatch(/^Second-degree felony: ten to twenty/);
 expect(charges.find(c=>c.id==='tx-pc-20-05-harbor-ordinary').description).toContain('mere provision of food or shelter alone');
 expect(charges.find(c=>c.id==='tx-pc-20-06-sexual').maxPenalty).toMatch(/^First-degree felony: twenty-five/);
 expect(charges.find(c=>c.id==='tx-pc-20-06-ordinary').description).toContain('must unanimously find');
 const ordinary=charges.find(c=>c.id==='tx-pc-20-06-ordinary');
 expect(ordinary.maxPenalty).toContain('Under subsection (f), the offense instead becomes a first-degree felony with a ten-year minimum');
 expect(ordinary.maxPenalty).toContain('substantial likelihood that the smuggled individual will suffer serious bodily injury or death');
 expect(ordinary.maxPenalty).toContain('younger than 18 at the time of the offense');
 expect(ordinary.maxPenalty).toContain('Actual injury is not required');
});


test("Texas stash-house choices preserve both conduct routes and conditional higher grades", async ({request}) => {
  const charges = await allTexasCharges(request);
  const packet = JSON.parse(readFileSync("shared/texas-stash-house.json", "utf8"));
  for (const row of packet) {
    const selected = charges.find((charge: {id:string}) => charge.id === row.id);
    expect(selected).toMatchObject({id:row.id,name:row.name,code:row.code,description:row.conduct,maxPenalty:row.penalty});
  }
  expect(charges.find((charge:{id:string}) => charge.id === "tx-pc-20-07-rent-ordinary").maxPenalty).toContain("Third-degree felony: five to ten");
  expect(charges.find((charge:{id:string}) => charge.id === "tx-pc-20-07-use-continuous-or-compelling").maxPenalty).toContain("Second-degree felony: five to twenty");
});

test("Texas public danger choices preserve conduct, grade and attendance thresholds", async ({request}) => {
  const charges = await allTexasCharges(request);
  const packet = JSON.parse(readFileSync("shared/texas-public-danger.json", "utf8"));
  expect(packet).toHaveLength(6);
  for (const row of packet) {
    const selected = charges.filter((charge: {id:string}) => charge.id === row.id);
    expect(selected).toHaveLength(1);
    expect(selected[0]).toMatchObject({name:row.name,code:row.code,category:row.category,description:row.conduct,maxPenalty:row.penalty});
  }
  const byId = (id: string) => charges.find(c=>c.id==="tx-pc-"+id);
  expect(byId("22-08-ordinary").description).toContain("166.096");
  expect(byId("22-08-qualifying-result").maxPenalty).toContain("180 days to two years");
  expect(byId("22-09-ordinary").maxPenalty).toContain("Second-degree felony");
  expect(byId("22-09-serious-injury").maxPenalty).toContain("First-degree felony");
  expect(byId("22-09-threat").maxPenalty).toContain("Third-degree felony");
  expect(byId("22-10-unattended").description).toContain("longer than five minutes");
  for (const suffix of ["ordinary","serious-injury","threat"]) {
    const row=byId("22-09-"+suffix);
    expect(row.description).toContain("to make it probable that the consumer product will cause serious bodily injury");
    expect(row.maxPenalty).toContain("If the judgment contains that deadly-weapon finding, Government Code §508.145(d)");
  }
  const groupedIds=async (group:string) => {
    const response=await request.get("/api/criminal-charges",{params:{jurisdiction:"TX",group,limit:500}});
    expect(response.ok()).toBe(true);
    const body=await response.json();
    expect(body.pagination.nextOffset).toBeNull();
    return body.charges.map((c:{id:string})=>c.id);
  };
  const assault=await groupedIds("Assault Crimes");
  for (const row of packet) expect(assault).toContain(row.id);
  expect(await groupedIds("Public Order")).toContain("tx-pc-22-10-unattended");
  expect(await groupedIds("Violent Crimes")).not.toContain("tx-pc-22-08-ordinary");
  expect(await groupedIds("DUI & Traffic")).not.toContain("tx-pc-22-10-unattended");
});

test('Texas recruitment, real property fraud and disaster choices retain exact conduct, grade and group membership',async({request})=>{
  const charges = await allTexasCharges(request);
  const packet = JSON.parse(readFileSync('shared/texas-fraud-recruitment.json','utf8'));
  expect(packet).toHaveLength(48);
  const response=await request.get('/api/criminal-charges',{params:{jurisdiction:'TX',group:'Fraud',limit:500}});
  expect(response.ok()).toBe(true);
  const filtered=await response.json();
  expect(filtered.pagination.nextOffset).toBeNull();
  const groupIds=new Set(filtered.charges.map((row:{id:string})=>row.id));
  for(const row of packet){
    const actual=charges.filter(c=>c.id===row.id);
    expect(actual, row.id).toHaveLength(1);
    expect(actual[0]).toMatchObject({name:row.name,code:row.code,description:row.conduct,maxPenalty:row.penalty,category:row.category});
    expect(groupIds.has(row.id)).toBe(true);
  }
  const find=(suffix:string)=>{
    const id='tx-pc-32-'+suffix;
    const charge=charges.find(c=>c.id===id);
    expect(charge, id).toBeDefined();
    return charge!;
  };
  expect(find('441-a-e-1').description).toContain('60th day');
  expect(find('441-b-e-7').maxPenalty).toContain('First-degree felony');
  expect(find('60-b-2-b-ii-low-d-2').description).toContain('residence homestead');
  expect(find('60-b-2-b-i-high').description).toContain('without a §32.60(d) increase');
  expect(find('61-b-3-d').maxPenalty).toContain('First-degree felony');
  expect(find('61-b-4-e').description).toContain('missing because of the disaster');
});

test('Texas custody, enticement and support choices preserve all nine applications and exclude legacy nonsupport',async({request})=>{
  const all = await allTexasCharges(request);
  const rows = JSON.parse(readFileSync('shared/texas-family-duty.json','utf8'));
  expect(rows).toHaveLength(9);
  const result=await request.get('/api/criminal-charges',{params:{jurisdiction:'TX',group:'Public Order',limit:500}});
  expect(result.ok()).toBe(true);
  const {charges,pagination}=await result.json();
  expect(pagination.nextOffset).toBeNull();
  for(const catalog of [all,charges]){
    expect(catalog.some((c:{id:string})=>c.id==='tx-failure-to-pay-child-support')).toBe(false);
    for(const row of rows){
      const actual=catalog.filter((c:{id:string})=>c.id===row.id);
      expect(actual,row.id).toHaveLength(1);
      expect(actual[0]).toMatchObject({name:row.name,code:row.code,description:row.conduct,maxPenalty:row.penalty,category:row.category});
    }
  }
});

test('Chapter 25 relationship choices retain exact subdivisions in their category and statewide',async({request})=>{
  const all=await allTexasCharges(request);
  const rows=JSON.parse(readFileSync('shared/texas-family-relationships.json','utf8'));
  expect(rows).toHaveLength(18);
  for(const [section,group] of [['25.01','Public Order'],['25.02','Sexual Offenses']]){
    const result=await request.get('/api/criminal-charges',{params:{jurisdiction:'TX',group,limit:500}});
    expect(result.ok()).toBe(true);
    const {charges,pagination}=await result.json();
    expect(pagination.nextOffset).toBeNull();
    for(const row of rows){
      if(!row.code.startsWith(section))continue;
      for(const catalog of [all,charges]){
        const actual=catalog.filter((c:{id:string})=>c.id===row.id);
        expect(actual,row.id).toHaveLength(1);
        expect(actual[0]).toMatchObject({name:row.name,code:row.code,description:row.conduct,maxPenalty:row.penalty,category:'felony'});
      }
    }
  }
});

test('Chapter 25 placement, runaway and guardian branches preserve grades and exact identities',async({request})=>{
  const all=await allTexasCharges(request);
  const rows=JSON.parse(readFileSync('shared/texas-family-placement.json','utf8'));
  expect(rows).toHaveLength(44);
  for(const group of ['Public Order','Public Order Crimes']){
    const response=await request.get('/api/criminal-charges',{params:{jurisdiction:'TX',group,limit:500}});
    expect(response.ok()).toBe(true);
    const {charges,pagination}=await response.json();
    expect(pagination.nextOffset).toBeNull();
    for(const catalog of [all,charges])for(const row of rows){
      const actual=catalog.filter((c:{id:string})=>c.id===row.id);
      expect(actual,row.id).toHaveLength(1);
      expect(actual[0]).toMatchObject({name:row.name,code:row.code,description:row.conduct,maxPenalty:row.penalty,category:row.category});
    }
  }
});
test('Trade secret and multichannel branches preserve grades and exact identities',async({request})=>{
  const all=await allTexasCharges(request);
  const rows=JSON.parse(readFileSync('shared/texas-special-theft.json','utf8'));
  expect(rows).toHaveLength(49);
  for(const group of ['Theft Crimes','Property Crimes']){
    const response=await request.get('/api/criminal-charges',{params:{jurisdiction:'TX',group,limit:500}});
    expect(response.ok()).toBe(true);
    const {charges,pagination}=await response.json();
    expect(pagination.nextOffset).toBeNull();
    for(const catalog of [all,charges])for(const row of rows){
      const actual=catalog.filter((c:{id:string})=>c.id===row.id);
      expect(actual,row.id).toHaveLength(1);
      expect(actual[0]).toMatchObject({name:row.name,code:row.code,description:row.conduct,maxPenalty:row.penalty,category:row.category});
    }
  }
});
test('Financial information, cargo and petroleum branches preserve grades and exact identities',async({request})=>{
  const all=await allTexasCharges(request);
  const rows=JSON.parse(readFileSync('shared/texas-cargo-petroleum.json','utf8'));
  expect(rows).toHaveLength(48);
  for(const group of ['Theft Crimes','Property Crimes']){
    const response=await request.get('/api/criminal-charges',{params:{jurisdiction:'TX',group,limit:500}});
    expect(response.ok()).toBe(true);
    const {charges,pagination}=await response.json();
    expect(pagination.nextOffset).toBeNull();
    for(const catalog of [all,charges])for(const row of rows){
      const actual=catalog.filter((c:{id:string})=>c.id===row.id);
      expect(actual,row.id).toHaveLength(1);
      expect(actual[0]).toMatchObject({name:row.name,code:row.code,description:row.conduct,maxPenalty:row.penalty,category:row.category});
    }
  }
});
test('Converter and copper or brass possession branches preserve grades and exact identities',async({request})=>{
  const all=await allTexasCharges(request);
  const rows=JSON.parse(readFileSync('shared/texas-converters-metals.json','utf8'));
  expect(rows).toHaveLength(18);
  for(const group of ['Theft Crimes','Property Crimes']){
    const response=await request.get('/api/criminal-charges',{params:{jurisdiction:'TX',group,limit:500}});
    expect(response.ok()).toBe(true);
    const {charges,pagination}=await response.json();
    expect(pagination.nextOffset).toBeNull();
    for(const catalog of [all,charges])for(const row of rows){
      const actual=catalog.filter((c:{id:string})=>c.id===row.id);
      expect(actual,row.id).toHaveLength(1);
      expect(actual[0]).toMatchObject({name:row.name,code:row.code,description:row.conduct,maxPenalty:row.penalty,category:row.category});
    }
  }
});

test('Real property theft branches preserve grades and exact identities',async({request})=>{
  const all=await allTexasCharges(request);
  const rows=JSON.parse(readFileSync('shared/texas-realty-theft.json','utf8'));
  expect(rows).toHaveLength(17);
  for(const group of ['Theft Crimes','Property Crimes']){
    const response=await request.get('/api/criminal-charges',{params:{jurisdiction:'TX',group,limit:500}});
    expect(response.ok()).toBe(true);
    const {charges,pagination}=await response.json();
    expect(pagination.nextOffset).toBeNull();
    for(const catalog of [all,charges])for(const row of rows){
      const actual=catalog.filter((c:{id:string})=>c.id===row.id);
      expect(actual,row.id).toHaveLength(1);
      expect(actual[0]).toMatchObject({name:row.name,code:row.code,description:row.conduct,maxPenalty:row.penalty,category:row.category});
    }
  }
});

test('Special criminal mischief branches preserve grades and exact identities',async({request})=>{
  const all=await allTexasCharges(request);
  const rows=JSON.parse(readFileSync('shared/texas-mischief-special.json','utf8'));
  expect(rows).toHaveLength(18);
  for(const group of ['Theft & Property','Property Crimes']){
    const response=await request.get('/api/criminal-charges',{params:{jurisdiction:'TX',group,limit:500}});
    expect(response.ok()).toBe(true);
    const {charges,pagination}=await response.json();
    expect(pagination.nextOffset).toBeNull();
    for(const catalog of [all,charges])for(const row of rows){
      const actual=catalog.filter((c:{id:string})=>c.id===row.id);
      expect(actual,row.id).toHaveLength(1);
      expect(actual[0]).toMatchObject({name:row.name,code:row.code,description:row.conduct,maxPenalty:row.penalty,category:row.category});
    }
  }
});

test('Service and inconvenience criminal mischief branches preserve grades and exact identities',async({request})=>{
  const all=await allTexasCharges(request);
  const rows=JSON.parse(readFileSync('shared/texas-mischief-services.json','utf8'));
  expect(rows).toHaveLength(39);
  for(const group of ['Theft & Property','Property Crimes']){
    const response=await request.get('/api/criminal-charges',{params:{jurisdiction:'TX',group,limit:500}});
    expect(response.ok()).toBe(true);
    const {charges,pagination}=await response.json();
    expect(pagination.nextOffset).toBeNull();
    for(const catalog of [all,charges])for(const row of rows){
      const actual=catalog.filter((c:{id:string})=>c.id===row.id);
      expect(actual,row.id).toHaveLength(1);
      expect(actual[0]).toMatchObject({name:row.name,code:row.code,description:row.conduct,maxPenalty:row.penalty,category:row.category});
    }
  }
});

test('Fence, animal death and habitation criminal mischief branches preserve grades and exact identities',async({request})=>{
  const all=await allTexasCharges(request);
  const rows=JSON.parse(readFileSync('shared/texas-mischief-residual.json','utf8'));
  expect(rows).toHaveLength(21);
  for(const group of ['Theft & Property','Property Crimes']){
    const response=await request.get('/api/criminal-charges',{params:{jurisdiction:'TX',group,limit:500}});
    expect(response.ok()).toBe(true);
    const {charges,pagination}=await response.json();
    expect(pagination.nextOffset).toBeNull();
    for(const catalog of [all,charges])for(const row of rows){
      const actual=catalog.filter((c:{id:string})=>c.id===row.id);
      expect(actual,row.id).toHaveLength(1);
      expect(actual[0]).toMatchObject({name:row.name,code:row.code,description:row.conduct,maxPenalty:row.penalty,category:row.category});
    }
  }
});

test('Weapon damage to a habitation and trespass exception branches preserve grades and exact identities',async({request})=>{
  const all=await allTexasCharges(request);
  const rows=JSON.parse(readFileSync('shared/texas-mischief-weapons.json','utf8'));
  expect(rows).toHaveLength(6);
  for(const group of ['Theft & Property','Property Crimes']){
    const response=await request.get('/api/criminal-charges',{params:{jurisdiction:'TX',group,limit:500}});
    expect(response.ok()).toBe(true);
    const {charges,pagination}=await response.json();
    expect(pagination.nextOffset).toBeNull();
    for(const catalog of [all,charges])for(const row of rows){
      const actual=catalog.filter((c:{id:string})=>c.id===row.id);
      expect(actual,row.id).toHaveLength(1);
      expect(actual[0]).toMatchObject({name:row.name,code:row.code,description:row.conduct,maxPenalty:row.penalty,category:row.category});
    }
  }
});

test('Licensed concealed and open carry trespass branches preserve grades and exact identities',async({request})=>{
  const all=await allTexasCharges(request);
  const rows=JSON.parse(readFileSync('shared/texas-licensed-trespass.json','utf8'));
  expect(rows).toHaveLength(8);
  for(const group of ['Theft & Property','Property Crimes','Weapons','Weapons Crimes']){
    const response=await request.get('/api/criminal-charges',{params:{jurisdiction:'TX',group,limit:500}});
    expect(response.ok()).toBe(true);
    const {charges,pagination}=await response.json();
    expect(pagination.nextOffset).toBeNull();
    for(const catalog of [all,charges])for(const row of rows){
      const actual=catalog.filter((c:{id:string})=>c.id===row.id);
      expect(actual,row.id).toHaveLength(1);
      expect(actual[0]).toMatchObject({name:row.name,code:row.code,description:row.conduct,maxPenalty:row.penalty,category:row.category});
    }
  }
});

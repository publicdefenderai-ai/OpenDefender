/** Earlier institutional-ground enactments. Research only; no runtime imports. */
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
const here = new URL('./', import.meta.url);
const read = name => JSON.parse(fs.readFileSync(new URL(name, here), 'utf8'));
export const hash = text => createHash('sha256').update(text).digest('hex');
const pins = read('pins.json');
const statutePins = {'ny:PEN:130.05':'edf002580e86e91277704899f18e100b046d79b1856e83c0367d29f82c6b3b32','ny:PEN:130.10':'20c2f789c1bf3f10d6fdd2d0e64d96d910f02dd970513897a0e15acd8cf01569'};
// Comparison only: printed headers, line numbering, printing hyphens and enacted deletions.
// Never used to alter retained evidence, punctuation, numbers or legal terminology.
export function prose(text) {
 return text.replace(/^\s*[SA]\. (?:8238|5012--A|2812--C|5455--B|2395) +\d+[^\n]*$/gm, '')
  .replace(/EXPLANATION--Matter in italics[^]*?LBD\d+-\d+-\d+/g, '')
  .replace(/^\s*\d+ +/gm, '').replace(/-\s*\n\s*/g, '').replace(/\[[^\]]*\]/g, '').replace(/\s+/g, ' ').replace(/ +([,;.])/g, '$1').trim();
}
function span(doc, role, from, until, offset = 0) {
 const start = doc.text.indexOf(from, offset), end = until ? doc.text.indexOf(until, start + from.length) : doc.text.length;
 if (start < 0 || end <= start) throw Error(`Missing ${role} boundary`);
 return {role, sourceKey:doc.sourceKey, contentSha256:doc.contentSha256, start, end, text:doc.text.slice(start,end)};
}
const ground = (text, letter, next) => {
 const start = text.indexOf(`(${letter}) committed`), end = text.indexOf(next, start + 3);
 if (start < 0 || end <= start) throw Error('Ground identity missing');
 return text.slice(start,end).trim();
};
const terminology = text => text.replace(/\binmates\b/g,'incarcerated individuals').replace(/\binmate\b/g,'incarcerated individual');
export function build(acts = read('enactments.json'), sources = read('../new-york-institutional-consent/candidate-sources.json')) {
 if (acts.length !== 5) throw Error('Incomplete enacted chain');
 acts.forEach((a,i) => {
  for (const [key,value] of Object.entries(pins[i])) if (a[key] !== value) throw Error('Enacted identity/date changed');
  if (hash(a.text) !== pins[i].contentSha256 || hash(a.signatureRowHtml) !== pins[i].signatureRowSha256 || !Number.isFinite(Date.parse(a.retrievedAt))) throw Error('Enacted source changed');
 });
 const statutes = Object.entries(statutePins).map(([key,value]) => {
  const s = sources.find(s => s.sourceKey === key);
  if (!s || s.contentSha256 !== value || hash(s.text) !== value) throw Error('Current statute binding changed');
  return s;
 });
 const [initial,providers,merger,expansion,terms] = acts;
 const amendments = [span(initial,'2000_ground_reenactment_and_OCFS_addition','§  3.','§ 4.'),span(providers,'2007_provider_routes','Section  1.','§ 3.'),span(merger,'2011_merger_e_f','§ 127-q.','§ 127-r.'),span(expansion,'2011_e_g_and_marriage_defense','Section 1.','§ 4.'),span(terms,'2021_e_f_terminology','§ 105.','§ 106.')];
 const commencements = [span(initial,'2000_full_commencement','§ 57.',null),span(providers,'2007_commencement','§ 3.',null),span(merger,'subpart_B_full_34_exceptions','§ 174.','§ 2. Severability',merger.text.indexOf('§ 127-q.')),span(expansion,'2011_commencement_and_offense_date','§ 4.',null),span(terms,'2021_full_30_exceptions','§  322.',null)];
 const wrappers = [span(merger,'Part_C_subpart_exception','§ 3. This act shall take effect immediately','PART D',commencements[2].end),span(merger,'global_part_exception','§  3.  This  act shall take effect immediately',null,merger.text.lastIndexOf('§ 2. Severability'))];
 if (!prose(commencements[0].text).startsWith('§ 57. This act shall take effect February 1, 2001;') || !prose(commencements[2].text).startsWith('§ 174. This act shall take effect immediately,') || !prose(commencements[4].text).startsWith('§ 322. This act shall take effect immediately,')) throw Error('Commencement rule changed');
 for (const i of [1,3]) {
  if (!prose(commencements[i].text).includes('first of November next succeeding')) throw Error('November rule missing');
  const signed = new Date(acts[i].signedDate+'T00:00:00Z'), year = signed.getUTCFullYear() + (signed.getUTCMonth() >= 10 ? 1 : 0);
  if (acts[i].effectiveDate !== `${year}-11-01`) throw Error('November calculation changed');
 }
 if (!prose(commencements[2].text).includes('34. the amendments') || prose(commencements[2].text).includes('one hundred twenty-seven-q') || !prose(commencements[4].text).includes('30. the amendments') || prose(commencements[4].text).includes('one hundred five')) throw Error('Exception scope changed');
 const p = amendments.map(a => prose(a.text)), current = prose(statutes[0].text);
 const currentGrounds = {e:ground(current,'e','(f) committed'),f:ground(current,'f','(g) committed'),g:ground(current,'g','(h) a client')};
 const finalGrounds = {e:ground(p[4],'e','(f) committed'),f:p[4].slice(p[4].indexOf('(f) committed')).trim(),g:ground(p[3],'g','§ 3.')};
 for (const g of ['e','f','g']) if (currentGrounds[g] !== finalGrounds[g]) throw Error(`Final enacted ${g} differs from current ground`);
 const priorE = ground(p[3],'e','§ 2.'), priorF = p[2].slice(p[2].indexOf('(f) committed')).trim();
 if (terminology(priorE) !== finalGrounds.e || terminology(priorF) !== finalGrounds.f) throw Error('2021 change exceeds exact inmate terminology');
 const oldG = ground(p[0],'g','(h) a client');
 if (!oldG.includes('in residential care') || oldG.includes('direct supervision') || !finalGrounds.g.includes('direct supervision') || !finalGrounds.g.includes('not married')) throw Error('OCFS amendment boundary lost');
 const historicalDefense = p[3].slice(p[3].indexOf('4. In any prosecution')).trim();
 const currentDefense = prose(statutes[1].text).slice(prose(statutes[1].text).indexOf('4. In any prosecution')).split('5.')[0].trim();
 // The later 2018 act added only the paragraph (j) law-enforcement ground to this retained defense.
 const restored2011Defense = currentDefense.replace(' detained or otherwise in custody of law enforcement under the circumstances described in paragraph (j) of subdivision three of section 130.05 of this article,','');
 if (historicalDefense !== restored2011Defense) throw Error('2011 defense differs beyond later paragraph j addition');
 const evidence = acts.map((a,i) => ({sourceKey:a.sourceKey,bill:a.bill,signedDate:a.signedDate,effectiveDate:a.effectiveDate,amendment:amendments[i],commencement:commencements[i],signatureRowSha256:a.signatureRowSha256}));
 const grounds = {};
 for (const g of ['e','f','g']) {
  const last = g === 'g' ? expansion : terms;
  const start = statutes[0].text.indexOf(`(${g}) committed`), next = statutes[0].text.indexOf(g==='g'?'(h) a client':`(${g==='e'?'f':'g'}) committed`,start+3);
  grounds[g] = {status:g==='g'?'initial_and_current_ground_chain_supplied_application_and_publication_still_blocked':'2000_forward_chain_supplied_1996_initial_enactment_still_held',effectiveDate:g==='g'?'2001-02-01':null,latestRetainedGroundAmendment:last.effectiveDate,evidenceKeys:(g==='g'?[initial,expansion]:g==='e'?acts:[initial,providers,merger,terms]).map(a=>a.sourceKey),currentGround:{role:`current_${g}_ground`,sourceKey:statutes[0].sourceKey,contentSha256:statutes[0].contentSha256,start,end:next,text:statutes[0].text.slice(start,next)},qualification:g==='g'?'OCFS residential incapacity began February 1, 2001. The November 1, 2011 amendment added the specified placement and employment-duty limits and direct supervision, while retaining nonmarriage. The 2011 ordinary marriage defense does not include this ground.':'The 2000 reenactment, November 1, 2007 provider expansion, March 31, 2011 merger amendment, and August 2, 2021 terminology amendment are supplied. Initial 1996 chapter 266 text and commencement remain unretained; no initial date is inferred.'};
  if (g==='e') grounds[g].qualification += ' November 1, 2011 added community supervision and changed employee duties and ordinary marriage-defense treatment; those rules are not backdated.';
 }
 return {status:'chronology_research_no_runtime_or_activation',counts:{existingApplications:9,newMappings:0,newStatutorySources:0,newEnactments:5,publishedChoices:0},grounds,evidence,wrappers,reconciliation:{finalGroundsMatchCurrent:true,terminologyChangeOnly:'inmate/inmates to incarcerated individual/individuals, bound to 2021 chapter 322, not silently normalized',historicalMarriageDefense:historicalDefense,currentMarriageDefense:currentDefense},remainingPrerequisites:['1996 chapter 266 initial e/f enactment and commencement remain unretained','All contact applications retain the separate September 1, 2024 definition rewrite; this packet does not backdate current contact definitions','Institutional and actor facts, complete judicial evidence, API comparison, registration application, translation and product integration remain required']};
}
export function validate(packet,acts,sources) {if (JSON.stringify(packet)!==JSON.stringify(build(acts,sources))) throw Error('Earlier chronology packet changed');return true;}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
 const out = new URL('candidate-chronology.json',here);
 if (process.argv.includes('--write')) fs.writeFileSync(out,JSON.stringify(build(),null,2)+'\n');
 else if (process.argv.includes('--check')) {validate(read('candidate-chronology.json'));console.log('9 existing applications / 5 enacted sources; no new mappings or activation');}
 else throw Error('Use --write or --check');
}

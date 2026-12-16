/** Source-bound qualifications only. No runtime, eligibility or translation changes. */
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';

const sha = s => createHash('sha256').update(s).digest('hex');
const read = (name, expected) => {
  const raw = readFileSync(new URL(name, import.meta.url), 'utf8');
  if (expected && sha(raw) !== expected) throw Error('Evidence changed: ' + name);
  return JSON.parse(raw);
};
const id = 'ny-criminal-possession-of-stolen-property';
const rule = 'ny:PEN:165.55';
const parent = 'ny:PEN:165.40';
const broker = 'ny:GBS:52';

function span(source, start, end) {
  if (!Number.isInteger(start) || start < 0 || !Number.isInteger(end) || end <= start || end > source.text.length)
    throw Error('Invalid statutory span');
  const {sourceKey, contentSha256} = source;
  return {sourceKey, contentSha256, start, end, text:source.text.slice(start,end)};
}

const conditions = [
  'Knowing possession of stolen property must already be proved. The possible inference is intent to benefit the possessor or another nonowner, or to impede recovery by an owner.',
  'A collateral loan broker or person in the business of buying, selling or otherwise dealing in property possesses stolen property obtained without determining through reasonable inquiry that the supplier had a legal right to possess it.',
  'The person possesses two or more stolen credit, debit or public benefit cards. The property must be stolen.',
  'The person possesses at least three air transportation tickets or equivalent instruments stolen by acquiring them from the issuer or its agent using at least one stolen or forged credit card.'
];

export function build() {
  const originals = read('../new-york-first-pass/candidate-sources.json','14311ab2b982245dbec8c9b22bf20a29edfcfb1530e49b5140fa42ae2311b8d3');
  const comparisons = read('comparison.json','85febe6d819c8c8c157c19c1afdee74219f79709364cd156987664b118607564');
  const [definition] = read('candidate-sources.json','76d9f10b70b762186109876294613bdb074a6ed9afefa50f2c63a9c824847d57');
  const instructions = read('instruction-checks.json','9c2246b14e5d0edafa9c918f2f910b3de5a72acb594ea6c1643c579fdd9cd4b0');
  const [offense,law] = [parent,rule].map(key=>{
    const rows=originals.filter(s=>s.sourceKey===key);
    const fresh=comparisons.find(s=>s.sourceKey===key);
    if(rows.length!==1 || !fresh || rows[0].sourceUrl!==fresh.sourceUrl ||
      rows[0].officialTitle!==fresh.officialTitle || rows[0].contentSha256!==fresh.contentSha256 ||
      sha(rows[0].text)!==fresh.contentSha256) throw Error('Senate comparison mismatch: '+key);
    return rows[0];
  });
  if(definition.sourceKey!==broker || sha(definition.text)!==definition.contentSha256)
    throw Error('Missing broker definition');
  const existing = read('../new-york-informational-copy/stolen-property-instruction-excerpts.json','8901eaa7e98c1cae9002d916fc3a71a6b9bfba9510a9b91e5293c5e86f21cadb');
  const intent = existing.excerpts.find(e=>e.id==='permissive-intent');
  if(!intent || sha(intent.text)!==instructions.checks[0].sentenceSha256 ||
     intent.page!==instructions.checks[0].page || existing.sourceUrl!==instructions.checks[0].sourceUrl)
    throw Error('Existing intent instruction mismatch');
  const starts = [...law.text.matchAll(/^([1-9]\d*)\. /gm)];
  if(starts.map(m=>m[1]).join()!=='1,2,3,4') throw Error('Unexpected presumption scope');
  const records=starts.map((mark,i)=>{
    const instruction=instructions.checks[i];
    if(instruction.subdivision!==mark[1]) throw Error('Court subdivision mismatch');
    const paragraph=law.text.slice(mark.index,starts[i+1]?.index).trimEnd();
    return {
      id, section:'165.40', scope:'PEN 165.55('+mark[1]+') for PEN 165.40',
      subdivision:'('+mark[1]+')', dependency:rule,
      inference:i===0?'intent':'knowledge_property_was_stolen',
      condition:conditions[i], permissive:true, requiresPredicateProofBeyondReasonableDoubt:true,
      bindings:[span(offense,0,offense.text.length),span(law,mark.index,mark.index+paragraph.length),
        ...(i===1?[span(definition,0,definition.text.length)]:[])],
      instruction,
      ...(i===1?{definitionReference:{page:2,footnote:4,sourceKey:broker,
        limitation:'The instruction cites the article-specific definition. The separate dealer alternative remains distinct.'}}:{}),
      status:'conditional_research_only', publicationReady:false, clearsHold:false
    };
  });
  return {status:'research_only', sourceComparison:comparisons, instructionMethod:instructions.method,
    instructionDate:instructions.observedOn, records,
    remainingRequirements:['No required inference or change in the burden of proof. No automatic inference from mere possession.',
      'Higher degrees, offense-date applicability, independent application review, authority API comparison, language review and integration remain open.']};
}

// Check the three explanatory sentences on the two pages of the separate
// additional instruction. The main instruction is checked above against the
// existing retained excerpt. Page text is supplied locally and never stored.
export function verifyAdditionalPages(pages) {
  if(!Array.isArray(pages)||pages.length!==2||!pages.every(p=>typeof p==='string'))
    throw Error('Expected two court pages');
  const rows=build().records.slice(1);
  for(const {instruction} of rows){
    const page=pages[instruction.page-1].replace(/\s+/gu,' ');
    const sentences=[...page.matchAll(/This means that, if the People[^.]+\./gu)];
    if(sentences.filter(m=>sha(m[0])===instruction.sentenceSha256).length!==1)
      throw Error('Court sentence mismatch for PEN 165.55('+instruction.subdivision+')');
  }
  return true;
}

if(process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href){
  const mode=process.argv[2];
  if(mode==='--report') console.log(JSON.stringify(build(),null,2));
  else if(mode==='--check'){
    if(JSON.stringify(build())!==JSON.stringify(read('candidate-profile.json')))
      throw Error('Stolen property inference replay mismatch');
    console.log('Four research applications match. No publication authority.');
  } else if(mode==='--check-instruction'){
    verifyAdditionalPages(JSON.parse(readFileSync(0,'utf8')));
    console.log('Three additional instruction sentences match the recorded pages.');
  } else throw Error('Use --report, --check or --check-instruction');
}

/** Read-only TX-03 reconciliation. No manifest or runtime imports. */
import fs from 'node:fs';
import { createHash } from 'node:crypto';
import { gunzipSync } from 'node:zlib';
import { fileURLToPath } from 'node:url';
import { extractDocument } from '../lib/texas-document-parser.ts';

const read = name => fs.readFileSync(new URL(name, import.meta.url));
const json = name => JSON.parse(read(name));
const sha = bytes => createHash('sha256').update(bytes).digest('hex');
const requireEvidence = (condition, label) => { if (!condition) throw Error(label); };
const clean = html => {
  const text=html.replace(/<[^>]*>/g,'').replaceAll('&#xA0;', ' ').replace(/\s+/gu,' ').trim();
  requireEvidence(!/&#?(?:[a-z][a-z0-9]+|\d+);/i.test(text),'Unreviewed enrolled HTML entity');
  return text;
};
const bills = {
  HB01778: {chapter:250, vote:'May 16, 2025', transition:'1.16', effective:'5.01', sections:{'1.10':'20A.02(a)','1.11':'20A.02(b)','1.12':'20A.02(b-1)'}},
  SB01212: {chapter:806, vote:'May 23, 2025', transition:'5', effective:'6', sections:{1:'20A.02(a)',2:'20A.02(b)',3:'20A.02(b-1)'}},
  HB02761: {chapter:602, vote:'May 26, 2025', transition:'4', effective:'5', sections:{1:'20A.02(e)',2:'20A.03(f)'}},
  SB00955: {chapter:788, vote:'May 28, 2025', transition:'3', effective:'4', sections:{1:'20A.02(b)',2:'20A.02(b-1)'}}
};

export function loadCaptures(readFile = read) {
  const bytes = readFile('captures.json');
  requireEvidence(sha(bytes)==='f715fd28124be0fe03222edbf613aa2d7cf383ea0eed82f5d754eccfa3618715','Capture identity changed');
  const sources = JSON.parse(bytes);
  for(const [id,d] of Object.entries(sources)) {
    const raw = gunzipSync(readFile(d.file));
    requireEvidence(sha(raw)===d.rawHtmlSha256,'Raw source changed '+id);
    d.html=raw.toString('utf8');
  }
  return sources;
}

export function readAct(id, capture) {
  const spec=bills[id];
  const body=capture.html.split(/<body[^>]*>/i)[1];
  const full=clean(body);
  const name=id[0]+'.B. No. '+Number(id.slice(2));
  requireEvidence(full.startsWith(name+' AN ACT '),'Bill identity changed');
  const votes=[...full.matchAll(/(?:House|Senate) on ([A-Z][a-z]+ \d+, 2025), by the following vote/g)].map(m=>m[1]);
  requireEvidence(votes.length===2 && votes.includes(spec.vote) && votes.every(v=>Date.parse(v)<=Date.parse(spec.vote)),'Last legislative vote changed');
  // All four pinned HTML files use <s> plus printed brackets for deletions.
  // Preserve a separate projection with the strikeouts and underlining intact.
  const marked=body.replace(/<(?!\/?[su]>)[^>]+>/gi,'').replaceAll('&#xA0;', ' ').replace(/\s+/g,' ');
  const parts=marked.split(/SECTION (\d+(?:\.\d+)?)\. /);
  const section=n=>{
    requireEvidence(parts.filter(v=>v===n).length===1,'Missing or duplicate act section '+n);
    return parts[parts.indexOf(n)+1].split('________')[0].trim();
  };
  const transition=clean(section(spec.transition));
  requireEvidence(transition.includes('any element of the offense') && transition.includes('former law is continued') &&
    clean(section(spec.effective)).includes('This Act takes effect September 1, 2025.'),'Transition or date mismatch');
  const provisions=Object.entries(spec.sections).map(([number,target])=>{
    const markup=section(number);
    const text=clean(markup.replace(/<s>.*?<\/s>/gi,'').replace(/[\[\]]/g,'')).replace(/\s+([.;:,])/g,'$1');
    const delimiter='as follows: ';
    const start=text.indexOf(delimiter);
    requireEvidence(start>=0,'Missing amendment text '+target);
    const enacted=text.slice(start+delimiter.length);
    requireEvidence(text.startsWith('Section '+target.split('(')[0]) && enacted?.startsWith(target.slice(6)+' '),'Wrong amendment target '+target);
    return {number,target,markup,enacted,sha256:sha(enacted)};
  });
  return {id,chapter:spec.chapter,votes,finalVote:spec.vote,effective:'2025-09-01',transitionSection:spec.transition,transition,provisions};
}

export function reconcile(acts,penal) {
  const direct=penal['20A.02'],continuous=penal['20A.03'];
  requireEvidence(direct && continuous,'Missing trafficking section baseline');
  const attributions=[
    '89th Leg., R.S., Ch. 788 (S.B. 955), Sec. 1',
    '89th Leg., R.S., Ch. 806 (S.B. 1212), Sec. 2, and Ch. 250 (H.B. 1778), Sec. 1.11',
    '89th Leg., R.S., Ch. 788 (S.B. 955), Sec. 2',
    '89th Leg., R.S., Ch. 806 (S.B. 1212), Sec. 3, and Ch. 250 (H.B. 1778), Sec. 1.12',
  ];
  const blocks=direct.split('Text of subsection as reenacted and amended by Acts 2025, ').slice(1);
  requireEvidence(blocks.length===4,'Expected both published versions of (b) and (b-1)');
  const versions=blocks.map((block,i)=>{
    const label=i<2?'(b)':'(b-1)';
    const start=block.indexOf(' '+label+' '), text=block.slice(start+1).split(' (c) If conduct')[0].trim();
    requireEvidence(start>0 && block.slice(0,start)===attributions[i],'Published version order or identity changed');
    return {label,attribution:block.slice(0,start),text,sha256:sha(text)};
  });
  const get=(id,n)=>acts.find(a=>a.id===id).provisions.find(p=>p.number===n).enacted;
  for(const a of acts)for(const p of a.provisions){
    const code=p.target.split('(')[0],name=a.id[0]+'.B. '+Number(a.id.slice(2));
    requireEvidence(penal[code].includes('Ch. '+a.chapter+' ('+name+'), Sec. '+p.number+', eff. September 1, 2025.'),'Act history mismatch');
  }
  const conduct=get('HB01778','1.10');
  requireEvidence(conduct===get('SB01212','1') && direct.startsWith('Sec. 20A.02. TRAFFICKING OF PERSONS. '+conduct+' (a-1)'),'Conduct comparison failed');
  requireEvidence(direct.includes(' '+get('HB02761','1')+' Added by') && continuous.includes(' '+get('HB02761','2')+' Added by'),'Limited defense amendment mismatch');
  const matches=[get('SB00955','1'),get('SB01212','2'),get('SB00955','2'),get('HB01778','1.12')];
  requireEvidence(versions.every((v,i)=>v.text===matches[i]),'Published and individually enrolled texts diverge');
  // Some published blocks carry joint attribution. Keep the two other
  // independently enrolled texts visible even though neither is a displayed block.
  requireEvidence(!versions.some(v=>v.text===get('HB01778','1.11') || v.text===get('SB01212','3')),'Recheck joint attributions');
  const branches=conduct.slice(conduct.indexOf(' (1) traffics')).trim().split(/ (?=\([1-8]\) (?:traffics|receives))/);
  requireEvidence(branches.length===8 && branches.every((text,i)=>text.startsWith('('+(i+1)+') ')),'Conduct subdivision missing');
  const rows=branches.map((text,i)=>{
    const n=i+1;
    const predicates=[...text.matchAll(/\(([A-K](?:-1)?)\) Section ([0-9.]+) \(/g)].map(m=>({paragraph:m[1],section:m[2]}));
    return {subdivision:'20A.02(a)('+n+')',mentalState:conduct.slice(0,conduct.indexOf(' (1) traffics')),text,
      via:n%2===0?'20A.02(a)('+(n-1)+')':null,predicates,
      publishedGrades:n<5?['second_degree_default_subject_to_b_and_b1','first_degree_subject_to_b1']:['first_degree_subject_to_b1','first_degree_subject_to_b1'],
      locationVersions:versions.slice(2).map(v=>v.sha256),
      prostitutionLimitation:n>=7?'20A.02(e) only on its alleged prostitution facts; 20A.03(f) separately for continuous conduct':null,
      sameVictimLimit:n===7?'20A.02(d) only for (a)(7)(A) and §21.02':null,
      publicationReady:false};
  });
  return {versions,rows,continuous:{subdivision:'20A.03(a)',predicateScopes:rows.map(r=>r.subdivision),
    text:continuous.split(' Added by')[0],publicationReady:false},
    holds:['20A.02(b) competing ordinary grades and reenacted text','20A.02(b-1) location scope and any-part language','Both sections require consumer-specific sentencing, consequence, chronology and judicial review']};
}

export function build() {
  const docs=loadCaptures();
  const prior=json('../output/texas-stash-house-evidence.json');
  const previous=json('../output/texas-sexual-commerce-enactments.json').documents.find(d=>d.id==='HB01778');
  requireEvidence(previous && previous.htmlSha256===docs.HB01778.rawHtmlSha256 && sha(previous.text)===previous.textSha256,'Reused bill mismatch');
  const newBills=json('../output/texas-trafficking-enactments.json');
  requireEvidence(newBills.length===3 && new Set(newBills.map(b=>b.id)).size===3,'Enactment count changed');
  for(const b of newBills){
    const source=docs[b.id];
    requireEvidence(b.id!=='HB01778' && bills[b.id] && b.sourceUrl===source.sourceUrl && b.rawHtmlSha256===source.rawHtmlSha256 && b.retrievedAt===source.retrievedAt &&
      b.text===clean(source.html.split(/<body[^>]*>/i)[1]) && sha(b.text)===b.textSha256,'Enactment projection changed');
  }
  const statutes={};
  for(const [key,code,sections] of [['txpe','PE',['20A.01','20A.02','20A.03']],['txpc1','PE',['1.05']],['txcode','GV',['311.002','311.025','311.031']]]){
    const doc=docs[key];
    for(const section of sections){
      const url=doc.sourceUrl+'#'+section;
      const d=extractDocument(doc.html,code,section,url,new Date(doc.retrievedAt));
      requireEvidence(d?.text.startsWith('Sec. '+section+'. '),'Missing official section');
      if(key==='txpe') {
        const old=prior[code+':'+section];
        requireEvidence(old && old.text===d.text && old.textSha256===sha(d.text) && old.sourceUrl===url,'Retained Penal Code text changed');
      }
      statutes[section]={code,section,url,title:d.title,text:d.text,sha256:sha(d.text),comparedAt:doc.retrievedAt};
    }
  }
  requireEvidence(statutes['1.05'].text.includes('311.021 through 311.032') &&
    statutes['311.025'].text.includes('shall be harmonized, if possible') &&
    statutes['311.025'].text.includes('last legislative vote') &&
    statutes['311.031'].text.includes('same legislature that enacted the code'),'Construction authority mismatch');
  const acts=Object.keys(bills).map(id=>readAct(id,docs[id]));
  return {status:'offline_enactment_comparison',publicationReady:false,statutes,acts,
    ...reconcile(acts,Object.fromEntries(Object.entries(statutes).map(([k,d])=>[k,d.text])))};
}

if(process.argv[1]===fileURLToPath(import.meta.url)){
  const result=JSON.stringify(build(),null,2)+'\n';
  if(process.argv.length!==3)throw Error('Use --check or --write');
  if(process.argv[2]==='--write')fs.writeFileSync(new URL('comparison.json',import.meta.url),result);
  else if(process.argv[2]!=='--check'||read('comparison.json').toString()!==result)throw Error('Expected --check with unchanged comparison or --write');
  console.log('4 enrolled acts, 10 amendment provisions, 8 conduct branches and continuous trafficking. No activation.');
}

/** NY-P07. Court instructions are evidence for specific applications only. */
import {extortionRoutes} from './extortion.mjs';
import {createHash} from 'node:crypto';
import {readFileSync,writeFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {build as inferences, verifyAdditionalPages} from '../new-york-stolen-property-inferences/review.mjs';

const read = name => readFileSync(new URL(name,import.meta.url));
const sha = bytes => createHash('sha256').update(bytes).digest('hex');
const compact = text => text.replace(/\s+/gu,' ').trim();
const court = {
  fourth:['https://www.nycourts.gov/judges/cji/2-PenalLaw/155/155.30%286%29.Extortion%204.pdf',5,'504b337984bdfdab64328ab5be45b72cb8ce4b91990330c0d157b177f9ba6876'],
  second:['https://www.nycourts.gov/judges/cji/2-PenalLaw/155/155.40%282%29.Extortion%202.pdf',4,'7eddf44f572a07b5aa78484527ec711c5945ead56e6ef99c5d347bba9da6d533'],
  "petit": [
    "https://www.nycourts.gov/judges/cji/2-PenalLaw/155/155.25.Petit%20Larceny.Revision.pdf",
    4,
    "1d07d83f3f8f123b93f4609b25d6cfebe8c1c1d3ae8f900e6d68027cf5334804"
  ],
  "theories": [
    "https://www.nycourts.gov/judges/cji/2-PenalLaw/155/AC.155.Theories.pdf",
    4,
    "9a267bcffc4e79b6c46cdd84bc4c3f34d3be1a21691bbcfb974535251c02ca63"
  ],
  "obtain": [
    "https://www.nycourts.gov/judges/cji/2-PenalLaw/155/AC.155.Obtain.pdf",
    1,
    "8b1dafc30090d3aa2de8206ca2320f43c8eb5a524544bf1c8437572b8623e58b"
  ],
  "claim": [
    "https://www.nycourts.gov/judges/cji/2-PenalLaw/155/AD.Claim_of_Right.pdf",
    2,
    "9bab21e2ebe8062fbe103d2a1f50c45d29c63f341d6adebab9d8d17715c89b21"
  ],
  "possession": [
    "https://www.nycourts.gov/judges/cji/2-PenalLaw/165/165-40.pdf",
    3,
    "2d803bbc60c6cbedb4dfd97c26097f246031a9c8770f219935084ff30c91776a"
  ],
  "inferences": [
    "https://www.nycourts.gov/judges/cji/2-PenalLaw/165/AC.CPSP.Presumptions.pdf",
    2,
    "264cfa4f818735ad7490f632a2823de48b904e0c5701924a1ee1cf1dfa70df64"
  ]
};
export const evidenceFiles = ['extortion.mjs','removal-bill.json','check-pages.py',...Object.keys(court).flatMap(k=>[k+'.json',k+'.pdf'])];
const statutoryPins = {
  '155.30':'7f56e5d5fa2016191d345a936682fbbb566d892194eae44f8b4ae5f588d2b139',
  '155.40':'90ad8725276917f367bd2d2c282c98bfdc64170e0dafcdfa6a4debb73d9a3cad',
  '155.25':'d1900f1162edd2c680409130fd5249b070a272d454978297c6a4de260f275f90',
  '155.00':'3aff351e379bef7701baa689a53cc45471cf3a32ce9447ac8f0327b045c21cd3',
  '155.05':'d66c1b0e09a6e31028c2307806b0a5366a2dae6dfdb5c7f7d95f04a65c634abc',
  '155.15':'18ff822295f0ec13eecea9dc2c8ecf52de1d46f426c7b6413d0aa716a4356722',
  '165.40':'100aea87ae2b144fdb4b3599c73dcfcb372bacbcba887a0bb9a14e1e077dba10',
  '165.55':'8f080892521fcc3d587bc5f24313bba6693d7a9763dfd6aa8c216fc2c54560f0'
};

export function originals(reader=read) {
  return Object.fromEntries(Object.entries(court).map(([key,[url,count,pin]])=>{
    const raw=reader(key+'.json');
    const doc=JSON.parse(raw);
    if(doc?.sourceUrl!==url || doc.rawDocumentRetained!==true || doc.pages?.length!==count)
      throw Error('Court document identity changed: '+key);
    if(sha(reader(key+'.pdf'))!==doc.pageSha256) throw Error('Court PDF changed: '+key);
    if(sha(raw)!==pin) throw Error('Court extraction changed: '+key);
    return [key,doc];
  }));
}

const degreesPath='../new-york-property-degrees/candidate-review.json';
export function compare(docs,sources,prior,degreeBytes=read(degreesPath)) {
  if (sha(degreeBytes)!=='d16e819aaf8b420fa6e33d94f9eb55cfc2d750131d1dbc159130a8e011e92468')
    throw Error('Property degree research changed');
  const cite=(key,page,...anchors)=>{
    const doc=docs[key];
    const text=compact(doc.pages[page-1]);
    if(!anchors.every(a=>text.includes(a))) throw Error('Court passage mismatch: '+key+' p.'+page);
    return {document:key,page,pageSha256:sha(doc.pages[page-1]),pdfSha256:doc.pageSha256};
  };
  const bind=(section,startMarker,endMarker)=>{
    const key='ny:PEN:'+section;
    const rows=sources.filter(s=>s.sourceKey===key);
    const [s]=rows;
    if(rows.length!==1 || s.contentSha256!==statutoryPins[section] || sha(s.text)!==s.contentSha256)
      throw Error('Statutory source mismatch: '+section);
    const start=startMarker?s.text.indexOf('\n'+startMarker)+1:0;
    const end=endMarker?s.text.indexOf('\n'+endMarker,start):s.text.length;
    if((startMarker&&!start)||end<=start) throw Error('Statutory boundary mismatch: '+section);
    return {sourceKey:key,contentSha256:s.contentSha256,start,end,text:s.text.slice(start,end)};
  };
  const nextLetter={a:'b',b:'c',c:'d',d:'e',f:'g'};
  const branch=(letter,role,source,extra={})=>({
    subdivision:'155.05(2)('+letter+')',role,source,
    binding:bind('155.05','('+letter+') ','('+nextLetter[letter]+') '),
    ...extra
  });
  const claim=[cite('claim',1,'trespassory taking or embezzlement','ordinary defense','subjective good faith, not reasonableness','Zona','under a claim of right made in good'),cite('claim',2,'faith.')];
  const defense={claimOfRight:{section:'155.15(1)',binding:bind('155.15','1. ','2. '),pages:claim,
    judicialQualification:'new-york-informational-copy/claim-of-right-judicial-excerpts.json'}};
  const bill=read('removal-bill.json');
  if(sha(bill)!=='15f9449ee3167543259282e49e330b8f29aec501b07299f46929a59958ce1390')throw Error('Removal bill evidence changed');
  const routes=[
    branch('a','trespassory_taking',cite('petit',3,'limited to larceny by trespassory taking'),defense),
    branch('a','embezzlement',cite('theories',3,'LARCENY BY EMBEZZLEMENT','having been entrusted'),defense),
    branch('a','trick',cite('theories',4,'LARCENY BY TRICK','fraudulent device')),
    branch('a','false_pretense',cite('theories',3,'LARCENY BY FALSE PRETENSE','possession and title')),
    branch('b','lost_property',cite('theories',1,'without taking reasonable measures')),
    branch('c','bad_check',cite('theories',1,'issuing a bad check','190.05'),{pending:'190.05 elements and application'}),
    branch('d','false_promise',cite('theories',3,'LARCENY BY FALSE PROMISE','fact alone','moral certainty')),
    ...extortionRoutes({cite,bind,bill:JSON.parse(bill),records:JSON.parse(degreeBytes).records}),
    branch('f','wage_theft',cite('theories',4,'LARCENY BY WAGE THEFT','155.05 (2)(f)','multiple counties'),{pending:'Aggregation, venue and applicable grade'}),
    ...['i','ii','iii'].map((part,i,list)=>({
      subdivision:'155.05(2)(g)('+part+')',role:['instrument','impersonation','title_transfer'][i],
      leadIn:bind('155.05','(g) By deed theft.','(i) Intentionally'),
      source:cite('theories',2,'LARCENY BY DEED THEFT',['Intentionally alters','misrepresents themselves','transfers title or ownership'][i]),
      binding:bind('155.05','('+part+') '+['Intentionally','with intent to defraud, misrepresents','with intent to defraud, takes'][i],
        i===2?undefined:'('+list[i+1]+') with intent to defraud'),
      pending:'Separate degree and definition review. Footnotes 4 to 6 are not incorporated as statutory definitions.'
    }))
  ];
  if(prior.sourceUrl!==docs.possession.sourceUrl || prior.excerpts.length!==2) throw Error('Possession excerpt identity changed');
  const excerpts=prior.excerpts.map(e=>{
    if(sha(e.text)!==e.excerptSha256)throw Error('Possession excerpt digest mismatch');
    return cite('possession',e.page,e.text);
  });
  verifyAdditionalPages(docs.inferences.pages);
  const applications=inferences().records.map((r,i)=>{
    const {page,sourceUrl,sentenceSha256,footnote}=r.instruction;
    const key=i===0?'possession':'inferences';
    const section='165.55('+ (i+1) +')';
    const text=compact(docs[key].pages[page-1]);
    if(sourceUrl!==docs[key].sourceUrl || r.subdivision!=='('+(i+1)+')' ||
      [...text.matchAll(/This means that, if the People[^.]+\./gu)].filter(m=>sha(m[0])===sentenceSha256).length!==1)
      throw Error('Wrong permissive inference: '+section);
    return {subdivision:section,inference:r.inference,permissive:r.permissive,
      source:cite(key,page,footnote+'See Penal Law § '+section+'.','you may, but you are not required to',...(i===1?['4See General Business Law § 52.']:[])),
      condition:r.condition,requiresPredicateProofBeyondReasonableDoubt:r.requiresPredicateProofBeyondReasonableDoubt,
      binding:bind('165.55',(i+1)+'. ',i===3?undefined:(i+2)+'. ')};
  });
  const common={publicationReady:false,clearsHold:false,status:'court_comparison_only'};
  return [
    {...common,id:'ny-petit-larceny',section:'155.25',scope:'155.25 with 155.05(1) and (2)(a) through (g)',
      bindings:[bind('155.25'),bind('155.05','1. ','2. '),bind('155.05','2. ','(a) By conduct'),bind('155.00','2. ','3. '),bind('155.05','(e) By extortion.','(i) Cause physical injury'),bind('155.05','(g) By deed theft.','(i) Intentionally')],
      model:[cite('petit',1,'Penal Law § 155.25'),cite('petit',2,'INTENT TO DEPRIVE'),cite('petit',4,'both of the following two elements'),cite('obtain',1,'transfer or purported transfer','155.00(2)')],routes},
    {...common,id:'ny-criminal-possession-of-stolen-property',section:'165.40',scope:'165.40 with 165.55(1) through (4)',
      bindings:[bind('165.40')],model:[...excerpts,cite('possession',3,'165.60(1)','165.60(2)','165.60(3)')],applications,
      pending:'Separate applicability of 165.60(1) through (3), possession, ownership and higher degrees'}
  ];
}
export function build(){
  const docs=originals();
  const records=compare(docs,JSON.parse(read('../new-york-first-pass/candidate-sources.json')),
    JSON.parse(read('../new-york-informational-copy/stolen-property-instruction-excerpts.json')));
  const theft=records.find(row=>row.id==='ny-petit-larceny');
  const holds=theft.routes.filter(route=>route.pending).map(route=>({
    id:theft.id,section:theft.section,subdivision:route.subdivision,scope:route.subdivision,
    status:'theory_application_hold',reason:route.pending
  }));
  return {records,holds,degreeResearchSha256:sha(read(degreesPath)),remainingRequirements:['Independent legal, date, authority, translation and product checks. No automatic selection from a theory.']};
}
if(process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href){
  if(process.argv.length!==3 || !['--check','--write'].includes(process.argv[2]))
    throw Error('Usage: node scripts/data-review/new-york-theft-court/review.mjs --check | --write');
  const path=new URL('candidate-profile.json',import.meta.url);
  const data=JSON.stringify(build(),null,2)+'\n';
  if(process.argv[2]==='--write')writeFileSync(path,data);
  else if(process.argv[2]!=='--check'||readFileSync(path,'utf8')!==data)throw Error('Theft court comparison mismatch');
}

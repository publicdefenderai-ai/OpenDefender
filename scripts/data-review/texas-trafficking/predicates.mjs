/** Research only. All output inherits the application packet's publication holds. */
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {gunzipSync} from 'node:zlib';
import {fileURLToPath} from 'node:url';
import {expandTexasManifest} from '../../../server/data/texas-manifest-format.ts';
import {extractDocument} from '../lib/texas-document-parser.ts';
import {build as applications} from './application.mjs';
import {loadCaptures} from './review.mjs';

const file=name=>new URL(name,import.meta.url);
const read=name=>fs.readFileSync(file(name));
const sha=bytes=>createHash('sha256').update(bytes).digest('hex');
function check(condition,label){ if(!condition) throw Error(label); }

const direct=Array.from({length:8},(_,i)=>'20A.02(a)('+(i+1)+')');
const continuous='20A.03(a)';
const family=[...direct,continuous];
const sex=[3,4,7,8].map(n=>direct[n-1]);
const protectedRoutes=direct.slice(4);
const service=['43.01','43.02','43.021'];

// The parent names entire sections. A group below is a distinct conduct
// alternative. '+' means conjunction. Exceptions remain at the predicate level.
const paragraphs={
  '20A.02(a)(3)':{A:'43.02',B:'43.03','B-1':'43.031',C:'43.04','C-1':'43.041',D:'43.05'},
  '20A.02(a)(7)':{A:'21.02',B:'21.11',C:'22.011',D:'22.021',E:'43.02','E-1':'43.021',
    F:'43.03','F-1':'43.031',G:'43.04','G-1':'43.041',H:'43.05',I:'43.25',J:'43.251',K:'43.26'},
};
const definitions={
  '21.02':{
    conduct:['(b)(1)+(b)(2)(A)','(b)(1)+(b)(2)(B)'],
    context:['(a)','(c)(1)-(8)','(d)-(f)'],qualifications:['(g) only for (b)(2)(A)-only cases'],
    references:['CR:62.001','CR:62.101','20.04','21.11','22.011','22.021','30.02','43.25','20A.02','43.05'],
    limits:'(c)(1) sexual intent, (c)(2) contact limitation and (c)(5) burglary restrictions stay attached. The (c)(7) return to trafficking requires independent underlying conduct.'},
  '21.11':{conduct:['(a)(1)','(a)(2)(A)','(a)(2)(B)'],context:['(c)'],references:['CR:62.001','CR:62.101'],qualifications:['(b)','(b-1)'],
    limits:'Under 17. The conditions in (b) are cumulative. The spousal provision is separate.'},
  '22.011':{conduct:['(a)(1)(A)-(C)','(a)(2)(A)-(E)'],context:['(b) for (a)(1)','(c)'],references:['CR:62.001','CR:62.101'],
    qualifications:['(d) defense for (a)(2)','(e) affirmative defense for (a)(2)']},
  '22.021':{conduct:['(a)(1)(A)(i)-(iii) + (a)(2)','(a)(1)(B)(i)-(v) + (a)(2)'],
    context:['(a)(2)(A)(i)-(vi)','(a)(2)(B)','(a)(2)(C)','(b)','(c)'],qualifications:['(d) incorporates 22.011(d)'],
    references:['22.011','22.04','20A.02'],limits:'Requires both a conduct alternative and an aggravator. (a)(2)(A)(ii)-(iii) reference trafficking in the fear and threat conditions.'},
  '43.02':{conduct:['(a)'],qualifications:['(d) defense where victimization caused the conduct'],references:['43.01','20A.02','43.05'],
    limits:'Knowing offer or agreement to receive a fee. Former (b) is not a current conduct route.'},
  '43.021':{conduct:['(a)'],references:['43.01'],limits:'Offer or agreement to pay. Only the (7)(E-1) list includes this section.'},
  '43.03':{conduct:['(a)(1)','(a)(2)'],references:service,qualifications:['(a) personally rendered services exclusion']},
  '43.031':{conduct:['(a)'],references:service,limits:'Online promotion or facilitation. Preserve the provider and service definitions in 43.01(1-c) and (1-d).'},
  '43.04':{conduct:['(a)'],references:service,limits:'Enterprise using two or more prostitutes.'},
  '43.041':{conduct:['(a)'],references:service,limits:'Online promotion or facilitation involving five or more persons.'},
  '43.05':{conduct:['(a)(1)','(a)(2)','(a)(3)'],context:['(c)','(d)'],qualifications:['(e) only for (a)(2) or (3)'],
    references:['43.01','43.02','22.021','1.07','49.01','HS:462.001'],
    limits:'Keep the two defense limitations separate from 20A.02(e) and 20A.03(f).'},
  '43.25':{conduct:['(b) first sentence','(b) second sentence','(d)'],context:['(a)','(g)','(h)'],qualifications:['(f)(1)-(3)'],
    limits:'Parent, guardian or custodian consent is a separate sentence within (b).'},
  '43.251':{conduct:['(b)(1)','(b)(2)'],context:['(a)','(d) both versions'],references:['OC:455.001'],
    limits:'The under-21 definition in (a)(1) does not displace Chapter 20A child or disability conditions. Both 2017 versions of (c) and (d) remain indexed.'},
  '43.26':{conduct:['(a-1)(1)+(2)','(a-2)(1)+(2)(A) or (B)','(e)(1)+(2)','(e-1)(1)+(2)(A) or (B)'],
    context:['(a)','(f) only for (a-1) or (e)'],qualifications:['(h)','(h-1)','(h-2) only for (a-2) or (e-1)'],
    references:['43.25','43.261','20A.02'],limits:'Separate actual-child and computer-generated branches. Preserve both published (g) texts and the (d) reference to (a) without inferring an offense from the definition.'},
};
const key=id=>'tx:'+(id.includes(':')?id:'PE:'+id);
const markers={
  'CR:42A.054':['(5) Section 20A.02','(6) Section 20A.03','(e) Notwithstanding Subsection (a)'],
  'CR:42A.056':['(6) is convicted of an offense under Section 20A.02, 20A.03'],
  'CR:42A.102':['(1) the defendant is charged with an offense: (A) under Section 20A.02, 20A.03'],
  'CR:62.001':['(5) "Reportable conviction or adjudication"','(K) a violation of Section 20A.02','(L) a violation of Section 20A.03'],
  'CR:62.051':['(a) A person who has a reportable','(c) The registration form','(8) the vehicle registration information'],
  'CR:62.101':['(2) an offense under Section 20A.02','(3) an offense under Section 20A.03','(b) Except as provided','(c) Except as provided'],
  'GV:508.145':['(1) Section 20A.02(a)(5)','(c-1) Repealed','(2) An inmate described by Subdivision (1)'],
  'GV:508.149':['(19) an offense under Section 20A.02','(20) an offense under Section 20A.03'],
  '12.42':['(2) Notwithstanding Subdivision (1), a defendant shall','(4) Notwithstanding Subdivision (1) or (2)','(h) In this section'],
  '3.03':['(5) an offense: (A) under Section 20A.02, 20A.03'],
  '21.02':['(c) For purposes','(7) trafficking of persons under Section 20A.02(a)(3), (4), (7), or (8)','(g) With respect'],
  '21.11':['(a) A person','(b) It is an affirmative defense','(b-1) It is an affirmative defense'],
  '22.011':['(a) A person','(b) A sexual assault','(d) It is a defense','(e) It is an affirmative defense'],
  '22.021':['(a) A person','(2) if: (A)','(d) The defense provided by Section 22.011(d)'],
  '43.02':['(a) A person','(d) It is a defense'],
  '43.021':['(a) A person'], '43.03':['(a) A person'], '43.031':['(a) A person'],
  '43.04':['(a) A person'], '43.041':['(a) A person'],
  '43.05':['(a) A person','(d) For purposes','(e) It is not a defense'],
  '43.25':['(b) A person','A parent or legal guardian or custodian','(d) A person','(f) It is an affirmative defense'],
  '43.251':['(1) "Child" means a person younger than 21','(b) A person'],
  '43.26':['(a-1) A person','(a-2) A person','(e) A person','(e-1) A person','(f) In the prosecution','(h) It is a defense','(h-1) It is an affirmative defense','(h-2) It is an affirmative defense'],
};

// Direct and continuous effects are separate. For continuous conditions keep
// the particular qualifying predicate set rather than copying all eight.
const consequences=[
  ['20A.04','(a)-(c)',family,'Compelled evidence, immunity, aggravated-perjury limitation and corroboration rule.'],
  ['20A.05','whole',family,'Attorney general prosecution subject to Government Code conditions.'],
  ['GV:402.101','whole',family,'Chapter 20A coverage.'],
  ['GV:402.102','(a)-(b)',family,'Report and information requirements.'],
  ['GV:402.103','(a)(1)-(3), (b)-(d)',family,'Report to both recipients, 180 days and no local prosecutorial action are cumulative. Preserve notice and hearing rules.'],
  ['CR:7B.001','(a)(1)',family,'Protective-order application eligibility.'],
  ['CR:17.292','(a)-(b)',family,'Discretionary emergency order. The mandatory family-violence conditions are separate.'],
  ['CR:42A.054','(a)(5)-(6), (e)',family,'Judge-ordered supervision restriction. The victim finding in (e) concerns convictions under 43.04 or 43.05.'],
  ['CR:42A.056','(6)',family,'Jury-recommended supervision restriction.'],
  ['CR:42A.102','(b)(1)(A)',family,'Deferred adjudication restriction.'],
  ['3.03','(a), (b)(5)(A)-(B)',family,'Concurrent or consecutive sentencing under the same-episode, single-action and applicable plea conditions.'],
  ['12.42','(c)(2)(A)(i), (B), (g)',direct.slice(6),'Life provision requires a qualifying prior conviction.'],
  ['12.42','(c)(4), (h)',[continuous],'Life without parole requires the age, offense and prior final conviction conditions.'],
  ['CR:62.001','(5)(K)-(L)',[...sex,continuous],'Reportable conviction or adjudication. Continuous predicate partly or wholly qualifying.',sex],
  ['CR:62.051','(a), (c)(8)(A)-(B)',[...sex,continuous],'Registration duty and owned vehicle information.',sex],
  ['CR:62.101','(a)(2)-(3), (b)-(c)',[...sex,continuous],'Lifetime provision subject to transferred cases, delinquent conduct rules and Subchapter I.',sex],
  ['GV:508.145','(a) three versions, (c), (c-1), (d)(1) two versions, (d)(2)',family,'Parole eligibility calculation and exclusions. Chapter 587 lists direct (5)-(8). Preserve competing versions, repealed (c-1) and distinct (d)(1) cross-references.'],
  ['GV:508.145','(a) ch. 557 (1), chs. 570 and 587 (2)',[continuous],'All three printings include continuous conduct based partly or wholly on the indicated routes.',protectedRoutes],
  ['GV:508.149','(a)(19)-(20)',family,'Mandatory supervision exclusion covers a current sentence or prior conviction.'],
].map(([source,clause,appliesTo,scope,continuousWhen])=>({source:key(source),clause,appliesTo,scope,continuousWhen}));

const editions={
  '20A.02':['788:b','806:b','788:b-1','806:b-1'],
  '43.251':['685:c','1038:c','685:d','1038:d'],
  '43.26':['250:g','847:g'],
  'GV:508.145':['557:a','570:a','587:a','570:d','587:d'],
  'GV:508.149':['557:25','570:25'],
  'CR:62.001':['1145:M','123:M'],
};
export function indexVersions(id,text) {
  const headers=[...text.matchAll(/Text of (?:subsection|subdivision|paragraph) as (?:reenacted and )?(?:amended|added) by Acts \d{4}, [^)]*?Ch\. (\d+) \([^)]+\), Sec\. [0-9.]+(?:, and Ch\. 250 \(H\.B\. 1778\), Sec\. 1\.1[12])?(?:, eff\. [A-Za-z]+ \d+, \d+\.)? \(([\w-]+)\)/g)];
  check(headers.length===(text.match(/Text of /g)??[]).length &&
    headers.map(m=>m[1]+':'+m[2]).join('|')===(editions[id]??[]).join('|'),'Version drift '+id);
  return headers.map(m=>({start:m.index,heading:m[0]}));
}

export function chapterSources(bytes=gunzipSync(read('GV.402.html.gz'))){
  const digest=sha(bytes);
  check(digest==='151137c19246fbb982c822481e871e574dbd6e8da388cffc2b65ae5129dcab4d','Government capture changed');
  const {txpe}=loadCaptures();
  const government={sourceUrl:'https://tcss.legis.texas.gov/resources/GV/htm/GV.402.htm',
    retrievedAt:'2026-12-14T03:56:03.614Z',html:bytes.toString(),rawHtmlSha256:digest};
  const result={};
  for(const [capture,code,sections] of [[txpe,'PE',['20A.04','20A.05']],[government,'GV',['402.101','402.102','402.103']]]){
    for(const section of sections){
      const url=capture.sourceUrl+'#'+section;
      const {title,text}=extractDocument(capture.html,code,section,url,new Date(capture.retrievedAt));
      check(text.startsWith('Sec. '+section+'. '),'Source identity '+section);
      result[key(code+':'+section)]={code,section,title,text,url,sha256:sha(text),
        rawHtmlSha256:capture.rawHtmlSha256,retrievedAt:capture.retrievedAt};
    }
  }
  return result;
}

export function link(rows){
  check(rows.length===8,'Conduct count');
  return rows.map((r,i)=>{
    const origin=direct[i-i%2];
    check(r.subdivision===direct[i] && r.via===(i%2?origin:null) && r.publicationReady===false &&
      r.holds.includes('combined_amendment_scope'),'Unbound or unheld route');
    const expected=Object.entries(paragraphs[origin]??{});
    const predicates=r.predicates.map((p,j)=>{
      const section=p.section.slice(3);
      check(expected[j] && p.subdivision===origin+'('+expected[j][0]+')' &&
        p.section==='PE:'+expected[j][1] && Object.hasOwn(definitions,section),'Predicate mismatch');
      return {paragraph:p.subdivision,source:key(section)};
    });
    check(predicates.length===[0,0,6,6,0,0,14,14][i],'Predicate count');
    return {subdivision:r.subdivision,via:r.via,predicates,
      definitionScopes:r.definitions,dependencies:r.dependencies,
      specialLimits:[r.sameVictimLimit,r.prostitutionLimitation].filter(Boolean),
      holds:r.holds,publicationReady:false};
  });
}

export function build(){
  const app=applications();
  check(JSON.stringify(app,null,2)+'\n'===read('applications.json').toString(),'Application drift');
  const rows=link(app.rows);
  const routes=new Map();
  function use(id,scope){
    if(!routes.has(id)) routes.set(id,new Set());
    routes.get(id).add(scope);
  }
  for(const r of rows){
    for(const id of r.dependencies) use(id,r.subdivision);
    for(const p of r.predicates){
      use(p.source,r.subdivision);
      for(const ref of definitions[p.source.slice(6)].references??[]) use(key(ref),r.subdivision);
    }
  }
  // Every direct predicate can feed continuous conduct, but a direct
  // sentencing enhancement does not itself become a continuous penalty.
  for(const scopes of routes.values()) scopes.add(continuous);
  for(const item of consequences) for(const s of item.appliesTo) use(item.source,s);
  const captures=chapterSources();
  const docs={...captures};
  const manifest=expandTexasManifest(JSON.parse(read('../output/tx-source-manifest.json')));
  for(const r of manifest.catalogRecords) for(const p of r.provisions) {
    const id=p.sourceKey;
    if(!routes.has(id)) continue;
    const digest=sha(p.content);
    check(!p.metadata?.enactmentEvidence && p.contentHash===sha(JSON.stringify(p.content)) &&
      (!docs[id] || (docs[id].sha256===digest && docs[id].url===p.sourceUrl)), 'Manifest conflict '+id);
    docs[id]={text:p.content,url:p.sourceUrl,sha256:digest};
  }
  const dependencies={};
  for(const [id,scopes] of routes){
    const doc=docs[id];
    check(doc,'Unbound provision '+id);
    const section=id.startsWith('tx:PE:')?id.slice(6):id.slice(3);
    const anchors=(markers[section]??[]).map(label=>{
      const start=doc.text.indexOf(label);
      check(start>=0 && start===doc.text.lastIndexOf(label),'Missing or ambiguous '+section+' '+label);
      return {start,label};
    });
    dependencies[id]={url:doc.url,sha256:doc.sha256,scopes:family.filter(s=>scopes.has(s)),
      anchors,versions:indexVersions(section,doc.text)};
  }
  check(app.continuous.holds.includes('combined_amendment_scope') && !app.continuous.publicationReady,'Continuous hold missing');
  return {status:'offline_dependency_review',publicationReady:false,applicationSha256:sha(read('applications.json')),
    rows,continuous:{subdivision:continuous,predicateRoutes:direct,holds:app.continuous.holds,publicationReady:false},
    predicates:definitions,consequences,captures,dependencies};
}

if(process.argv[1]===fileURLToPath(import.meta.url)){
  const result=JSON.stringify(build(),null,2)+'\n';
  check(process.argv.length===3,'Use --check or --write');
  if(process.argv[2]==='--write') fs.writeFileSync(file('predicates.json'),result);
  else check(process.argv[2]==='--check' && result===read('predicates.json').toString(),'Predicate review drift');
  console.log('All eight direct routes and continuous trafficking held. No activation.');
}

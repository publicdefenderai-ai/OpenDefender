import {describe,it,expect,vi} from 'vitest';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {hash,buildInventory,texasInventory,mergeSources,root} from '../scripts/source-monitor/ny-tx-inventory.mjs';
import {allowedUrl,createTransport,compareText,compareEntries,navigationEntries,observe,nextState,recheckFederalRelease} from '../scripts/source-monitor/ny-tx-compare.mjs';
import {collect,parseArgs,exitCode,readPrevious} from '../scripts/source-monitor/ny-tx-monitor.mjs';
const baseline='Sec. 1.01. TITLE. (a) A person commits an offense. Acts 2025, eff. September 1, 2025.';
const tx=(overrides:any={})=>({id:'tx:PE:1.01',state:'TX',kind:'tx-statute',url:'https://tcss.legis.texas.gov/resources/PE/htm/PE.1.htm#1.01',code:'PE',section:'1.01',
  versions:[{text:baseline,title:'TITLE.',sha256:hash(baseline)}],dependents:[{id:'tx-a',scope:'(a)',role:'conduct'}],artifacts:[],...overrides});
const html=(text='(a) A person commits an offense.')=>`<html><body><p class="left"><a name="1.01"></a><a name="internal">Sec. 1.01. TITLE.</a> ${text} Acts 2025, eff. September 1, 2025.</p><p class="left"><a name="1.02"></a><a>Sec. 1.02. NEXT.</a> Next section.</p></body></html>`;
const response=(body:string, type='text/html')=>new Response(body,{headers:{'content-type':type}});
const transport=(body:string,type='text/html')=>createTransport({fetcher:async()=>response(body,type),wait:async()=>{}});
const temp=()=>fs.mkdtempSync(path.join(os.tmpdir(),'od-source-monitor-test-'));
const inventory=(sources:any[],scope='TX')=>({scope,sources,inventorySha256:hash(JSON.stringify(sources)),limitations:[]});
describe('conservative comparison and alert state',()=>{
  it('distinguishes exact, whitespace, changed text and changed title without removing punctuation',()=>{
    expect(compareText(tx(),{text:baseline,title:'TITLE.'}).status).toBe('text_unchanged');
    expect(compareText(tx(),{text:baseline.replaceAll(' ','\n '),title:'TITLE.'}).status).toBe('whitespace_only');
    const changed=compareText(tx(),{text:baseline.replace('commits','does not commit'),title:'TITLE.'});
    expect(changed.status).toBe('text_changed');expect(changed.differences[0].before).toBe(baseline);
    expect(compareText(tx(),{text:baseline,title:'DIFFERENT.'}).status).toBe('text_changed');
  });
  it('does not accept one matching version while another conflicts',()=>{
    const source=tx({versions:[...tx().versions,{text:baseline+' altered',title:'TITLE.',sha256:hash(baseline+' altered')}]});
    expect(compareText(source,{text:baseline,title:'TITLE.'}).status).toBe('retained_conflict');
  });
  it('retains every dependent subdivision and rejects corrupt retained text',()=>{
    const merged=mergeSources([tx(),tx({dependents:[{id:'tx-b',scope:'(c)',role:'grading'}]})]);
    expect(merged).toHaveLength(1);expect(merged[0].dependents.map((d:any)=>d.scope)).toEqual(['(a)','(c)']);
    expect(()=>mergeSources([tx({versions:[{text:baseline,sha256:'a'.repeat(64)}]})])).toThrow();
  });
  it('detects added/removed sections, title changes and extra same-number enactments',()=>{
    const source={entries:[{id:'1',title:'One'},{id:'2',title:'Two'}],printedOccurrences:2};
    const diff=compareEntries(source,[{id:'1',title:'Changed'},{id:'3',title:'Three'}],3);
    expect(diff.status).toBe('inventory_changed');expect(diff.added[0].id).toBe('3');expect(diff.removed[0].id).toBe('2');
    expect(diff.changed[0].id).toBe('1');expect(diff.multiplicityChanged).toBe(true);
    expect(()=>compareEntries(source,[])).toThrow();expect(()=>compareEntries(source,[{id:'1'},{id:'1'}])).toThrow();
  });
  it('deduplicates alerts but never promotes changed evidence to the reviewed baseline',()=>{
    const r={status:'text_changed',current:{sha256:hash('changed')},reviewRequired:true};
    const first=nextState(r);expect(first.notify).toBe(true);expect(nextState(r,first).notify).toBe(false);
    expect(compareText(tx(),{text:'changed',title:'TITLE.'}).status).toBe('text_changed');
    const fail={status:'unavailable',failure:'blocked',reviewRequired:true};
    expect(nextState(fail).notify).toBe(false);expect(nextState(fail,nextState(fail)).notify).toBe(true);
  });
});
describe('bounded collectors',()=>{
  it('shares one chapter fetch across multiple identities and saves original bytes once',async()=>{
    let calls=0,saved=0;
    const t=createTransport({fetcher:async()=>{calls++;return response(html());},wait:async()=>{},onResponse:()=>saved++});
    expect((await observe(tx(),t)).status).toBe('text_unchanged');
    await observe(tx({id:'tx:PE:1.01:enactment:other'}),t);
    expect(calls).toBe(1);expect(saved).toBe(1);
  });
  it.each(['https://evil.example/','http://www.nysenate.gov/','https://www.nysenate.gov.evil.example/',
    'https://www.nysenate.gov:444/','https://name:secret@www.nysenate.gov/','https://127.0.0.1/'])('rejects an unapproved URL %s',(url)=>expect(()=>allowedUrl(url)).toThrow());
  it('rejects redirects, challenges, oversized bodies, incomplete pages and missing sections',async()=>{
    for(const fetcher of [async()=>new Response('',{status:302,headers:{location:'https://evil.example'}}),
      async()=>response('<html>Verify you are human</html>'),async()=>response('x'.repeat(200)),
      async()=>response('<html>not closed'),async()=>response('<html>missing section</html>')]) {
      expect((await observe(tx(),createTransport({fetcher,maxBytes:100,wait:async()=>{}}))).status).toBe('unavailable');
    }
  });
  it('rejects non-adjacent duplicate Texas identities',async()=>{
    const body=html().replace('</body>','<p class="left"><a name="1.01"></a><a>Sec. 1.01. TITLE.</a> conflicting</p></body>');
    expect((await observe(tx(),transport(body))).status).toBe('unavailable');
  });
  it('preserves all adjacent same-number Texas enactment text',async()=>{
    const body=html().replace('<p class="left"><a name="1.02">','<p class="left"><a name="1.01"></a><a>Sec. 1.01. SIBLING.</a> other enactment</p><p class="left"><a name="1.02">');
    const r=await observe(tx(),transport(body));expect(r.status).toBe('text_changed');expect(r.current.text).toContain('SIBLING.');
  });
  it('keeps NY identity checks, detects publisher date changes and never logs credentials',async()=>{
    const key='private-fixture-key';let retained='';
    const source={...tx(),id:'ny:PEN:1.01',state:'NY',kind:'ny-statute',url:'https://www.nysenate.gov/legislation/laws/PEN/1.01'};
    const body=(extra:any={})=>JSON.stringify({success:true,result:{lawId:'PEN',docLevelId:'1.01',title:'TITLE.',text:baseline,activeDate:'2026-12-01',publishedDates:[],...extra}});
    const t=createTransport({apiKey:key,fetcher:async()=>response(body(),'application/json'),onResponse:({text}:any)=>retained=text});
    const r=await observe(source,t,{apiKey:key,previous:{lastSuccess:{publisherMetadata:{activeDate:'2025-12-01',publishedDates:[]}}}});
    expect(r.status).toBe('publisher_metadata_changed');expect(retained).not.toContain(key);
    expect((await observe(source,transport(body({lawId:'VAT'}),'application/json'),{apiKey:key})).status).toBe('unavailable');
    let written=false;
    const echo=createTransport({apiKey:key,fetcher:async()=>response(body({secret:key}),'application/json'),onResponse:()=>written=true});
    expect((await observe(source,echo,{apiKey:key})).status).toBe('unavailable');expect(written).toBe(false);
    expect((await observe(source,t,{})).failure).toBe('NY_SENATE_API_KEY_missing');
  });
  it('uses advancing acquisition timestamps and invalidates rollover without rewriting retained URLs',async()=>{
    vi.useFakeTimers();vi.setSystemTime(new Date('2026-12-03T12:00:00Z'));
    try {
      const source=texasInventory().find(s=>s.kind==='tx-federal')!;
      const release='Public Law 119-150 (December 1, 2026)';
      const index=`<html>Current Release Point Public Law 119-150 All files are current through ${release}. 10 - Armed Forces 119-150 36 - Patriotic and National Observances, Ceremonies, and Organizations 119-150 38 - Veterans' Benefits 119-150 47 - Telecommunications 119-150</html>`;
      const baseline=source.versions[0];const heading=`§${source.section}. ${baseline.title}`;
      const body=`<html>Text contains those laws in effect through ${release}.<h3 class="section-head">${heading}</h3><div class="statutory-body-container">${baseline.text.slice(heading.length+1)}</div></html>`;
      const urls:string[]=[];let indexCalls=0;
      const t=createTransport({wait:async()=>{},fetcher:async(url:string)=>{urls.push(url);vi.advanceTimersByTime(1000);return response(url.endsWith('download.html')?(++indexCalls<=2?index:index.replaceAll('119-150','119-151')):body);}});
      const r:any={kind:'tx-federal',...await observe(source,t)};
      expect(r.status).toBe('publisher_metadata_changed');expect(r.current.sha256).toBe(baseline.sha256);
      expect(indexCalls).toBe(2);expect(r.retrievedAt).toBe('2026-12-03T12:00:02.000Z');
      expect(r.observedUrl).toContain('/119-150/');expect(source.url).toContain('/119-149/');
      expect(urls.some(url=>url.includes('/119-149/'))).toBe(false);
      const prior=nextState(r);
      await recheckFederalRelease([r],t);expect(r.status).toBe('unavailable');expect(r.failure).toBe('federal_release_changed_or_recheck_failed');
      expect(nextState(r).lastSuccess).toBeNull();
      expect(nextState(r,prior).lastSuccess).toEqual(prior.lastSuccess);
      for(const mode of ['changed','unavailable']) {
        let checks=0;
        const changed=createTransport({wait:async()=>{},fetcher:async(url:string)=>{
          vi.advanceTimersByTime(1000);
          if(!url.endsWith('download.html'))return response(body);
          if(++checks===1)return response(index);
          return mode==='changed'?response(index.replaceAll('119-150','119-151')):new Response('',{status:503});
        }});
        const failed=await observe(source,changed);
        expect(failed.status).toBe('unavailable');
        expect(failed.failure).toBe(mode==='changed'?'federal_release_changed_during_acquisition':'http_503');
        expect(nextState(failed).lastSuccess).toBeNull();
      }
    }finally{vi.useRealTimers();}
  });
  it('does not mistake repeated cross-reference headings for extra physical section anchors',async()=>{
    const body=html('(a) A person commits an offense. See Sec. 1.01. TITLE.');
    expect((await observe(tx(),transport(body))).status).toBe('text_changed');
  });
  it('never calls an unbaselined document legally unchanged and rejects fake PDFs',async()=>{
    const source=tx({kind:'document',rawHashes:[]});
    const r=await observe(source,transport(html()));expect(r.status).toBe('document_baseline_missing');expect(r.reviewRequired).toBe(true);
    expect((await observe(source,transport(html()),{previous:nextState(r)})).status).toBe('document_observation_unchanged');
    expect((await observe({...source,url:'https://www.nycourts.gov/a.pdf'},transport(html()))).status).toBe('unavailable');
  });
  it('detects wrong-article and wrong-chapter navigation',()=>{
    expect(()=>navigationEntries({kind:'tx-navigation',chapter:'2'},html())).toThrow();
    const anchor='<a href="https://www.nysenate.gov/legislation/laws/PEN/120.00" class="nys-openleg-result-item-link"><div class="nys-openleg-result-item-name">SECTION 120.00</div><div class="nys-openleg-result-item-description">Assault</div></a>';
    expect(navigationEntries({kind:'ny-navigation',navigationKind:'penal_article',url:'https://www.nysenate.gov/legislation/laws/PEN/P3THA120'},anchor).entries[0].id).toBe('120.00');
    expect(()=>navigationEntries({kind:'ny-navigation',navigationKind:'penal_article',url:'https://www.nysenate.gov/legislation/laws/PEN/P3THA121'},anchor)).toThrow();
  });
});
describe('output and existing-inventory integration',()=>{
  it('reports partial runs, persists observations and leaves retained files untouched',async()=>{
    const dir=temp();
    try {
      const sources=[tx(),tx({id:'tx:PE:1.02',section:'1.02',url:tx().url.replace('#1.01','#1.02')})];
      const original=hash(fs.readFileSync(path.join(root,'scripts/data-review/output/tx-source-manifest.json')));
      const r=await collect({directory:path.join(dir,'first'),prepared:inventory(sources),state:'TX',limit:1,fetcher:async()=>response(html()),wait:async()=>{}});
      expect(r.counts).toMatchObject({inventory:2,attempted:1,unexamined:1});expect(exitCode(r)).toBe(1);
      expect(r.authority).toEqual({receiptRenewal:false,publication:false,databaseWrites:false,legalApproval:false});
      const state=readPrevious(path.join(dir,'first/state.json'),'TX');expect(state.sourceIds).toHaveLength(2);
      expect(fs.readdirSync(path.join(dir,'first/raw'))).toHaveLength(1);
      expect(hash(fs.readFileSync(path.join(root,'scripts/data-review/output/tx-source-manifest.json')))).toBe(original);
      expect(()=>readPrevious(path.join(dir,'first/state.json'),'NY')).toThrow();
      state.observations[sources[0].id].failures=10;fs.writeFileSync(path.join(dir,'bad.json'),JSON.stringify(state));
      expect(()=>readPrevious(path.join(dir,'bad.json'),'TX')).toThrow();
    }finally{fs.rmSync(dir,{recursive:true,force:true});}
  });
  it('refuses existing/checkout/symlink outputs before fetching',async()=>{
    const dir=temp();let calls=0;const options={prepared:inventory([tx()]),state:'TX',fetcher:async()=>{calls++;return response(html());}};
    try {
      await expect(collect({...options,directory:dir})).rejects.toThrow();
      await expect(collect({...options,directory:path.join(root,'unauthorized-monitor-output')})).rejects.toThrow();
      fs.symlinkSync(root,path.join(dir,'repo'));
      await expect(collect({...options,directory:path.join(dir,'repo/new-output')})).rejects.toThrow();
      expect(calls).toBe(0);
    }finally{fs.rmSync(dir,{recursive:true,force:true});}
  });
  it('requires explicit mode and rejects renewal/import options',()=>{
    for(const args of [[],['--collect'],['--inventory','--renew'],['--collect','--output','/tmp/new','--limit','0'],['--inventory','--state','FL'],['--inventory','--state','NY','--state','TX']])expect(()=>parseArgs(args)).toThrow();
    expect(parseArgs(['--inventory','--state','NY']).state).toBe('NY');
  });
  it('covers every Texas manifest provision and preserves independent same-number identities',()=>{
    const manifest=JSON.parse(fs.readFileSync(path.join(root,'scripts/data-review/output/tx-source-manifest.json'),'utf8'));
    const sources=texasInventory();
    for(const row of manifest.catalogRecords)for(const p of row.provisions) {
      const source=sources.find(s=>s.id===p.sourceKey);expect(source, p.sourceKey).toBeDefined();
      expect(source!.dependents.some((d:any)=>d.id===row.chargeId&&d.scope===p.subdivision&&d.role===p.supportRole)).toBe(true);
    }
    expect(sources.filter(s=>s.id.startsWith('tx:PE:32.56:enactment:'))).toHaveLength(4);
    expect(sources.filter(s=>s.kind==='tx-navigation')).toHaveLength(41);
    expect(sources.some(s=>s.id==='TX:OLRC-current-release')).toBe(true);
  });
  it('reuses the full NY inventory and includes supplemental sources and all retained navigation',async()=>{
    const {loadResearch}=await import('../scripts/data-review/new-york-readiness/review.mjs');
    const research=await loadResearch(),i=await buildInventory('NY');
    for(const source of research.sources)expect(i.sources.some((s:any)=>s.id===source.sourceKey)).toBe(true);
    expect(i.sources.filter((s:any)=>s.kind==='ny-navigation')).toHaveLength(78);
    const prison=i.sources.find((s:any)=>s.id==='ny:PEN:70.15');expect(prison!.dependents.length).toBeGreaterThan(1);
    expect(i.sources.some((s:any)=>s.kind==='document'&&s.url.includes('nycourts.gov'))).toBe(true);
    expect(i.sources.some((s:any)=>s.id==='NY:penal-root')).toBe(true);
  });
});

it('associates predicate evidence with charge mappings rather than opinion IDs',async()=>{
 const inventory=await buildInventory('NY');
 const predicate=inventory.sources.filter(s=>s.dependents.some(d=>d.packet==='new-york-predicate-procedures'));
 expect(predicate.length).toBeGreaterThan(0);
 for(const source of predicate)for(const dependent of source.dependents){
  expect(['wright','hernandez','young','gardner']).not.toContain(dependent.id);
 }
 const ids=new Set(predicate.flatMap(s=>s.dependents.filter(d=>d.packet==='new-york-predicate-procedures'&&d.id).map(d=>d.id)));
 expect(ids.size).toBe(82);
});

it('keeps every retained NY hold and its publisher subdivision in source dependencies',async()=>{
 const {loadResearch}=await import('../scripts/data-review/new-york-readiness/review.mjs');
 const research=await loadResearch(), inventory=await buildInventory('NY');
 const dependents=inventory.sources.flatMap(s=>s.dependents);
 expect(research.inventory.holds).toHaveLength(37);
 for(const hold of research.inventory.holds){
  expect(dependents.some(d=>d.id===hold.id&&d.packet===hold.packet&&d.scope===hold.scope),hold.id).toBe(true);
 }
 expect(dependents.some(d=>['wright','hernandez','young','gardner'].includes(d.id))).toBe(false);
});

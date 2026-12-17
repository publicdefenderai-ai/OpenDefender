import {it,expect} from 'vitest';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {originalFiles,compareOriginal,replayOriginals} from '../scripts/data-review/new-york-readiness/property-court.mjs';
import {firstPublication} from '../scripts/data-review/new-york-readiness/first-publication.mjs';
import {loadResearch} from '../scripts/data-review/new-york-readiness/review.mjs';
import {buildInventory} from '../scripts/source-monitor/ny-tx-inventory.mjs';

const packets = ['new-york-school-camp-instructions','new-york-property-remaining-instructions','new-york-mischief-trespass-instructions'];
const base = 'scripts/data-review/';
const sha = (value:Buffer) => createHash('sha256').update(value).digest('hex');
const read = (file:string) => JSON.parse(readFileSync(base+file,'utf8'));

it('binds all 15 earlier excerpts to the right page and subdivision without approving any',()=>{
  const rows = packets.flatMap(name=>replayOriginals(name));
  expect(rows.map(r=>r.section+'@'+r.page)).toEqual([
    '140.10(b)@3','140.10(c)@3','140.10(d)@3','140.10(e)@2','140.10(f)@1',
    ...Array(3).fill('145.00(2)@1'),...Array(2).fill('145.00(1)@1'),
    '145.00(3)@1',...Array(3).fill('145.00(3)@2'),'145.00(4)@2'
  ]);
  expect(rows.every(r=>r.publicationReady===false)).toBe(true);
});

it('rejects changed pages, missing excerpts, PDF substitutions and swapped identities for each file',()=>{
  for(const packet of packets){
    const source=read(packet+'/instruction-excerpts.json');
    for(const file of originalFiles(packet).filter(f=>f.endsWith('.json'))){
      const court=read(packet+'/'+file);
      const key=file.slice(6,7);
      const row=(source.instructions??source).find((r:any)=>r.sourceUrl===court.sourceUrl);
      const bytes=readFileSync(base+packet+'/court-originals/'+key+'.pdf');
      const compare=(overrides:object,pdf=bytes)=>compareOriginal(key,{...court,...overrides},row,pdf);
      expect(()=>compare({downloadUrl:'https://www.nycourts.gov/'})).toThrow(/identity/);
      expect(()=>compare({},bytes.subarray(1))).toThrow(/PDF changed/);
      expect(()=>compare({matches:[]})).toThrow(/count/);
      for(const [i,match] of court.matches.entries()){
        // Preserve the section header and every other match, even on shared pages.
        const pages=court.pages.map((page:string)=>page.replace(/\s+/gu,' ').trim());
        const item=row.excerpts?.[i]??row;
        const page=match.page-1;
        const start=pages[page].indexOf(item.text.slice(0,30));
        expect(start,match.id).toBeGreaterThanOrEqual(0);
        pages[page]=pages[page].slice(0,start)+'#'+pages[page].slice(start+1);
        expect(()=>compare({pages})).toThrow('Court excerpt mismatch for '+court.section+' '+match.id);
        if(row.excerpts) for(const field of ['id','page']){
          const missing=structuredClone(row);
          delete missing.excerpts[i][field];
          expect(()=>compareOriginal(key,court,missing,bytes)).toThrow(/Missing court excerpt/);
        }
      }
    }
  }
});

it('keeps both inventories and monitor hashes tied to the same original documents',async()=>{
  const research=await loadResearch();
  const view=await firstPublication(research);
  const {sources}=await buildInventory('NY');
  expect(research.inventory.counts).toMatchObject({heldApplications:37,publicationReady:0});
  for(const packet of packets){
    const profile=research.inventory.qualificationProfiles.find((p:any)=>p.name===packet);
    for(const file of originalFiles(packet)){
      const path=base+packet+'/'+file;
      const hash=sha(readFileSync(path));
      for(const group of [profile.artifacts,view.inventory.firstPublicationPrerequisites.artifacts]){
        expect(group.find((a:any)=>a.path===path)?.sha256,path).toBe(hash);
      }
      if(!file.endsWith('.json'))continue;
      const evidence=read(packet+'/'+file);
      const monitored=sources.find((s:any)=>s.url===evidence.sourceUrl);
      expect(monitored?.rawHashes,evidence.section).toEqual([evidence.pageSha256]);
    }
  }
},30000);

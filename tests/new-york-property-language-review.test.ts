import {beforeAll,describe,it,expect} from 'vitest';
import {JSDOM} from 'jsdom';
import {build} from '../scripts/data-review/new-york-property-preview/review.mjs';
import {render,summary,worksheet} from '../scripts/data-review/new-york-property-preview/language-review.mjs';

let packet:any;
beforeAll(async()=>{ packet=await build(); },30000);
describe('NY-P09 local reviewer worksheets',()=>{
  it.each(['es','zh'])('binds every %s field to English and the exact application',lang=>{
    const sheet=worksheet(packet,lang);
    const {rows,form}=sheet;
    expect(rows).toHaveLength(71);
    expect(new Set(form.items.map((v:any)=>v.id)).size).toBe(71);
    const apps=rows.filter((r:any)=>r.citation==='140.10(b)');
    expect(apps).toHaveLength(6);
    expect(apps.filter((r:any)=>r.holds.length)).toHaveLength(4);
    expect(rows.filter((r:any)=>r.citation==='140.10(g)').every((r:any)=>r.holds.includes('140.10(g)'))).toBe(true);
    const dom=new JSDOM(render(sheet));
    const doc=dom.window.document;
    expect(doc.querySelectorAll('article select')).toHaveLength(71);
    expect(doc.querySelectorAll('article p[lang="'+(lang==='zh'?'zh-Hans':'es')+'"]')).toHaveLength(71);
    expect(doc.querySelector('a:not([href^="#"]),form,iframe,[src],textarea')).toBeNull();
    expect(summary(form,sheet).counts.pending).toBe(71);
    const done=structuredClone(form);
    for(const item of done.items)item.status='matches';
    expect(summary(done,sheet)).toMatchObject({counts:{matches:71},publicationReady:false,
      independentReviewVerified:false,clearsHold:false,outstandingHolds:['140.10(g)','overnight-camp-posted','day-camp-posted']});
    dom.window.close();
  });
  it('reports flagged fields without altering the input or clearing holds',()=>{
    const sheet=worksheet(packet,'es');
    const marks=structuredClone(sheet.form);
    marks.items[0].status='revision';
    marks.items[1].status='uncertain';
    expect(summary(marks,sheet).counts).toEqual({revision:1,uncertain:1,matches:0,pending:69});
    expect(summary(marks,sheet).followUp.slice(0,2)).toEqual(marks.items.slice(0,2));
    expect(sheet.form.items[0].status).toBe('pending');
  });
  it('rejects partial, duplicated, reordered, stale, cross-language or free-text marks',()=>{
    const sheet=worksheet(packet,'zh');
    const {form}=sheet;
    const items=form.items;
    for(const bad of [null,{...form,scope:'old'},worksheet(packet,'es').form,
        {...form,items:items.slice(1)}, {...form,items:[items[0],...items.slice(0,-1)]},
        {...form,items:[...items].reverse()}, {...form,items:[{...items[0],status:'approved'},...items.slice(1)]},
        {...form,reviewer:'unexpected'}, {...form,items:[{...items[0],notes:'unexpected'},...items.slice(1)]}])
      expect(()=>summary(bad,sheet)).toThrow('malformed');
  });
  it('includes actual text, holds and local source evidence in the identity without invalidating unrelated state updates',()=>{
    const original=worksheet(packet,'es');
    for(const change of [
      (p:any)=>{p.records[0].presentation.en.title.text+=' revised';},
      (p:any)=>{p.records[0].presentation.es.title.text+=' revised';},
      (p:any)=>{p.records[3].holds.pop();},
      (p:any)=>{p.records[0].languageReview.sourceSha256='changed';}
    ]){
      const changed=structuredClone(packet);change(changed);
      expect(()=>summary(original.form,worksheet(changed,'es'))).toThrow('stale');
    }
    expect(worksheet({...packet,inventoryHash:'unrelated'},'es').form).toEqual(original.form);
  });
  it('rejects swapped branches, fallbacks, unexpected languages and selectable records',()=>{
    for(const change of [
      (p:any)=>{p.records[3].presentation.zh.subdivisionQualifications.reverse();},
      (p:any)=>{p.records[0].presentation.zh.title.englishFallback=true;},
      (p:any)=>{p.records[0].runtimeSelectable=true;}
    ]){
      const changed=structuredClone(packet);change(changed);
      expect(()=>worksheet(changed,'zh')).toThrow();
    }
    expect(()=>worksheet(packet,'en')).toThrow();
  });
});

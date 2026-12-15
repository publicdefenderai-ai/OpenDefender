/** Local translation review. Only fixed dispositions leave the page. */
import {createHash} from 'node:crypto';
import {readFileSync, realpathSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {build} from './review.mjs';
import {presentationFields} from './language.mjs';

const digest = data => createHash('sha256').update(JSON.stringify(data)).digest('hex');
const choices = ['pending','matches','revision','uncertain'];
const escape = value => String(value).replace(/[&<>"']/g, c => ({
  '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
})[c]);

function scope(view) {
  const fields = ['title','conduct','ordinary penalty'].map(key => ({key,label:key}));
  for (const q of view.chronology) fields.push({key:'date/'+q.id,label:'Date · '+q.id});
  for (const q of view.information) fields.push({key:'context/'+q.key,label:'Context · '+q.key});
  for (const [kind,group] of [['application',view.subdivisionQualifications],['ownership',view.ownershipQualifications]]) {
    for (const q of group) {
      const branch = q.application ?? q.subdivision;
      for (const part of ['heading','text']) fields.push({
        key:[kind,q.subdivision,branch,part].join('/'), subdivision:q.subdivision, branch,
        label:[kind,branch===q.subdivision?'':branch,part].filter(Boolean).join(' · ')
      });
    }
  }
  return fields;
}

export function worksheet(packet,language) {
  if (!['es','zh'].includes(language)) throw Error('Choose es or zh');
  const rows = packet.records.flatMap(record => {
    if (record.publicationReady!==false || record.runtimeSelectable!==false ||
        record.languageReview.clearsHold!==false) throw Error('Expected a withheld record');
    const reference=record.presentation.en, translation=record.presentation[language];
    const fields=scope(reference), en=presentationFields(reference), draft=presentationFields(translation);
    if (digest(fields)!==digest(scope(translation)) || fields.length!==en.length || en.length!==draft.length)
      throw Error('Translation field alignment changed');
    const source = digest({id:record.id, section:record.section, pins:record.languageReview, holds:record.holds});
    const matches = (h,field) => h.scope===record.section+field.subdivision || h.scope===field.branch;
    const general = record.holds.filter(h=>!fields.some(f=>f.subdivision && matches(h,f)));
    return fields.map((field,i)=>{
      if (en[i].language!=='en' || !en[i].text.trim() || draft[i].language!==language ||
          !draft[i].translationDraft || draft[i].englishFallback || !draft[i].text.trim())
        throw Error('Missing reference or translation');
      const citation = record.section+(field.subdivision??'');
      const holds = record.holds.filter(h=>!field.subdivision || general.includes(h) || matches(h,field)).map(h=>h.scope);
      return {id:record.id+'/'+field.key, source, citation, title:reference.title.text,
        label:field.label, holds, english:en[i].text, translation:draft[i].text};
    });
  });
  if (packet.records.length!==4 || rows.length!==71 || new Set(rows.map(r=>r.id)).size!==rows.length)
    throw Error('Property field coverage changed');
  const holds = packet.records.flatMap(r=>r.holds.map(h=>h.scope));
  const form = {schema:'ny-property-language-v1',language,scope:digest({language,rows,holds}),
    items:rows.map(r=>({id:r.id,status:'pending'}))};
  return {form,rows,holds};
}

// The browser and CLI use the same strict, order-sensitive identity check.
export function matchesForm(candidate,expected,options) {
  const exact = (obj,keys) => obj && typeof obj==='object' && !Array.isArray(obj) &&
    Object.keys(obj).length===keys.length && keys.every(k=>Object.hasOwn(obj,k));
  return Boolean(exact(candidate,['schema','language','scope','items']) &&
    candidate.schema===expected.schema && candidate.language===expected.language &&
    candidate.scope===expected.scope && Array.isArray(candidate.items) &&
    candidate.items.length===expected.items.length && candidate.items.every((v,i)=>
      exact(v,['id','status']) && v.id===expected.items[i].id && options.includes(v.status)));
}

export function summary(result,sheet) {
  if (!matchesForm(result,sheet.form,choices)) throw Error('Different, stale or malformed worksheet');
  return {
    language:result.language, scope:result.scope,
    counts:Object.fromEntries(choices.map(key=>[key,result.items.filter(i=>i.status===key).length])),
    followUp:result.items.filter(i=>i.status!=='matches').map(i=>({id:i.id,status:i.status})),
    outstandingHolds:sheet.holds, independentReviewVerified:false, publicationReady:false, clearsHold:false
  };
}

function controls(form,options,valid) {
  const byId=id=>document.getElementById(id);
  const selects=Array.from(document.querySelectorAll('article select'));
  const message=byId('message');
  let dirty=false;
  window.addEventListener('beforeunload',event=>{
    if(!dirty)return;
    event.preventDefault();
    event.returnValue=true;
  });
  function refresh() {
    const left=selects.filter(s=>s.value==='pending').length;
    const flagged=selects.filter(s=>['revision','uncertain'].includes(s.value)).length;
    byId('progress').textContent=(selects.length-left)+' / '+selects.length+' marked · '+flagged+' flagged';
    for(const select of selects)select.closest('article').dataset.status=select.value;
  }
  for(const select of selects) select.onchange=()=>{dirty=true;message.textContent='Unsaved changes';refresh();};
  byId('save').onclick=()=>{
    const items=form.items.map((v,i)=>({id:v.id,status:selects[i].value}));
    const url=URL.createObjectURL(new Blob([JSON.stringify({...form,items},null,2)],{type:'application/json'}));
    const link=document.createElement('a');
    link.download='NY-property-'+form.language+'-'+form.scope.slice(0,10)+'.json';
    link.href=url;
    link.click();
    dirty=false;
    setTimeout(()=>URL.revokeObjectURL(url),3000);
    message.textContent='Download requested. Keep the latest file to resume.';
  };
  byId('load').onchange=async event=>{
    const file=event.target.files[0];
    if(!file)return;
    event.target.value='';
    try {
      if(file.size>100000)throw Error();
      const next=JSON.parse(await file.text());
      if(!valid(next,form,options))throw Error();
      if((dirty || selects.some(s=>s.value!=='pending')) && !window.confirm('Replace the current marks with this file?'))return;
      selects.forEach((s,i)=>{s.value=next.items[i].status;});
      refresh();
      dirty=false;
      message.textContent='Saved marks restored.';
    } catch {
      message.textContent='This file does not match the worksheet. Your marks are unchanged.';
    }
  };
  refresh();
}

export function render(sheet) {
  const {form,rows,holds}=sheet;
  const lang=form.language==='zh'?'zh-Hans':'es';
  const title=lang==='es'?'Spanish':'Simplified Chinese';
  const code='('+controls.toString()+')('+JSON.stringify(form).replaceAll('<','\\u003c')+','+
    JSON.stringify(choices)+','+matchesForm.toString()+');';
  const sha=createHash('sha256').update(code).digest('base64');
  const parts=rows.map((r,i)=>{
    const id='field-'+(i+1);
    const section=i===0 || rows[i-1].title!==r.title?'<h2>'+escape(r.title)+'</h2>':'';
    return section+'<article id="'+id+'"><h3><a href="#'+id+'">'+(i+1)+'</a> · §'+escape(r.citation)+' · '+escape(r.label)+'</h3>'+
      (r.holds.length?'<strong>Application on hold · '+escape(r.holds.join(', '))+'</strong>':'')+
      '<div class="pair"><p><small>English reference</small>'+escape(r.english)+'</p>'+
      '<p lang="'+lang+'"><small lang="en">'+title+' draft</small>'+escape(r.translation)+'</p></div>'+
      '<label>Field '+(i+1)+' <select autocomplete="off">'+choices.map((key,j)=>
        '<option value="'+key+'">'+['Pending','Matches English','Needs revision','Unsure'][j]+'</option>').join('')+'</select></label></article>';
  }).join('');
  return `<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'sha256-${sha}'; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title} draft | New York property review</title>
<style>
*{box-sizing:border-box}body{margin:auto;overflow-wrap:anywhere;max-width:74rem;padding:1rem 4vw 4rem;background:#f4f6f4;color:#16344a;font:1rem/1.55 system-ui,sans-serif}
h1,h2{font-family:Georgia,serif;line-height:1.15}h1{font-size:clamp(2rem,5vw,3.5rem);margin:.4em 0}h2{margin:2em 0 .7em}
header{max-width:76ch;border-top:6px solid #166251}small,a{color:#11604f;font-weight:650}small{display:block;margin-bottom:.5em}
article,.bar{padding:1.15em;background:white;margin:.9em 0;border:1px solid #ced9d6;border-radius:.6rem;overflow-wrap:anywhere;break-inside:avoid}
h3{font-size:1rem;margin:0}strong{color:#934317}article[data-status=matches]{border-left:5px solid #166251}
article[data-status=uncertain],article[data-status=revision]{border-left:5px solid #ad500d}
.pair{display:grid;grid-template-columns:1fr 1fr;gap:1.5rem}button,select,input{font:inherit;max-width:100%;min-height:44px}
button{background:#12564a;padding:.4rem 1rem;color:white;border:0;border-radius:.4rem}select{background:white;padding:.4rem;color:inherit}
.bar{background:#e0ede9;display:flex;align-items:center;flex-wrap:wrap;gap:.6rem 1rem}
#message{width:100%}label{font-weight:600;min-width:0;max-width:100%}output{font-weight:bold}
@media(max-width:700px){.pair{display:block}}@media print{.bar{display:none}body{background:white}article{break-inside:avoid}}
</style></head><body>
<header><small>OPENDEFENDER · NEW YORK · INTERNAL REVIEW</small>
<h1>${title} property drafts</h1>
<p>Compare each draft with the English reference for meaning and clarity, including dates, amounts, exceptions and negations. Use the field numbers for separate feedback. All four records remain withheld.</p>
<p>Open applications · ${escape(holds.join(', '))}. Language marks cannot clear these holds.</p>
<p>Work stays in this tab. Download your marks before closing or reloading. You can open the saved JSON file here to resume. No names or case details are requested.</p></header>
<div class="bar" id="controls"><output id="progress" aria-live="polite"></output><button id="save">Download marks</button>
<label>Resume <input id="load" type="file" accept=".json"></label><span id="message" role="status"></span></div>
<main>${parts}</main><p><a href="#controls">Return to download or resume</a></p><footer>Draft fingerprint · ${form.scope}</footer><script>${code}</script></body></html>`;
}

if(process.argv[1] && realpathSync(process.argv[1])===fileURLToPath(import.meta.url)){
  const [mode,language,...extra]=process.argv.slice(2);
  if(extra.length || !['--html','--check'].includes(mode) || !['es','zh'].includes(language))
    throw Error('Use --html es|zh or --check es|zh with marks on stdin');
  const sheet=worksheet(await build(),language);
  if(mode==='--html')console.log(render(sheet));
  else {
    let result;
    try { result=JSON.parse(readFileSync(0,'utf8')); }
    catch { throw Error('Invalid marks file'); }
    console.log(JSON.stringify(summary(result,sheet),null,2));
  }
}

/** Faithful extraction from an official-page browser DOM capture, not HTTP bytes. */
import fs from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {createHash} from 'node:crypto';
const here=new URL('./',import.meta.url);
const hash=value=>createHash('sha256').update(value).digest('hex');
const normalize=value=>value.replace(/\s+/gu,' ').trim();
const url='https://www.nycourts.gov/reporter/3dseries/2023/2023_05960.htm';
const first='{**40 NY3d at 420}',last='Chief Judge Wilson and Judges Rivera, Singas, Cannataro, Troutman and Halligan concur.';
function decode(value){const names={amp:'&',quot:'"',apos:"'",nbsp:' ',lt:'<',gt:'>'};return value.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi,(all,key)=>{if(key[0]==='#')return String.fromCodePoint(key[1].toLowerCase()==='x'?parseInt(key.slice(2),16):Number(key.slice(1)));if(!(key in names))throw Error('Unknown opinion HTML entity');return names[key];});}
export function extractCapturedOpinion(dom,visible){
 if(!dom.includes('2023 NY Slip Op 05960 [40 NY3d 417]')||!dom.includes('January 17, 2024')||!visible.includes('Court of Appeals'))throw Error('Opinion capture identity changed');
 const domStart=dom.indexOf(first),lastStart=dom.indexOf(last,domStart),domEnd=lastStart+last.length;
 const visibleStart=visible.indexOf(first),visibleLast=visible.indexOf(last,visibleStart),visibleEnd=visibleLast+last.length;
 if(domStart<0||lastStart<=domStart||visibleStart<0||visibleLast<=visibleStart||dom.indexOf(first,domStart+1)!==-1||dom.indexOf(last,domEnd)!==-1)throw Error('Opinion source boundary changed');
 const fragment=dom.slice(domStart,domEnd);
 if(/<(?:script|style|iframe)\b/i.test(fragment))throw Error('Unexpected active content in opinion bounds');
 const text=normalize(decode(fragment.replace(/<\/?(?:p|div|br)\b[^>]*>/gi,' ').replace(/<[^>]*>/g,'')));
 if(text!==normalize(visible.slice(visibleStart,visibleEnd)))throw Error('Opinion DOM and visible-text extraction differ');
 if(/[【】]/u.test(text))throw Error('Reader annotation in opinion text');
 return {text,sourceBounds:{domStart,domEnd,visibleStart,visibleEnd,normalization:'Remove HTML tags and collapse whitespace only; punctuation, words, page markers and citations unchanged.'}};
}
export function capturedOpinion(){
 const meta=JSON.parse(fs.readFileSync(new URL('opinion-capture.json',here),'utf8'));
 const dom=gunzipSync(fs.readFileSync(new URL('opinion-dom.html.gz',here))).toString('utf8');
 const visible=fs.readFileSync(new URL('opinion-visible.txt',here),'utf8');
 if(meta.url!==url||meta.method!=='Browser DOM serialization and visible text; not HTTP response bytes'||meta.capturedAt!=='2026-12-10T17:31:49.452Z'||hash(dom)!==meta.domSha256||hash(visible)!==meta.visibleTextSha256)throw Error('Opinion capture integrity changed');
 return {...extractCapturedOpinion(dom,visible),capture:meta};
}

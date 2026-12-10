/** Retained browser DOM and visible-text evidence; never an HTTP-response hash. */
import fs from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {createHash} from 'node:crypto';
const here=new URL('./',import.meta.url);
const hash=value=>createHash('sha256').update(value).digest('hex');
const normalize=value=>value.replace(/\s+/gu,' ').trim();
const pinBytes=fs.readFileSync(new URL('pins.json',here));
if(hash(pinBytes)!=='6dc31ead418b12adf12c46833091d3237dc5674cda88570b247209c7f68e32bb')throw Error('Opinion capture pins changed');
const artifactPins=JSON.parse(pinBytes);
const identities={
  "Carte": {
    "url": "https://www.nycourts.gov/Reporter/3dseries/2013/2013_08158.htm",
    "identity": "2013 NY Slip Op 08158 [113 AD3d 191]",
    "edition": "March 5, 2014",
    "first": "{**113 AD3d at 192}",
    "last": "The victim had a broken finger and other injuries that defendant had previously caused.",
    "court": "Appellate Division, Third Department",
    "decisionDate": "2013-12-05",
    "decisionDateText": "December 5, 2013",
    "publisherEdition": "2013 NY Slip Op 08158 [113 AD3d 191]; publisher correction label March 5, 2014"
  },
  "Chiddick": {
    "url": "https://www.nycourts.gov/Reporter/3dseries/2007/2007_03757.htm",
    "identity": "2007 NY Slip Op 03757 [8 NY3d 445]",
    "edition": "May 30, 2007",
    "first": "{**8 NY3d at 446}",
    "last": "Order affirmed.",
    "court": "Court of Appeals",
    "decisionDate": "2007-05-01",
    "decisionDateText": "May 1, 2007",
    "publisherEdition": "2007 NY Slip Op 03757 [8 NY3d 445]; publisher correction label May 30, 2007"
  },
  "wright": {
    "url": "https://www.nycourts.gov/reporter/3dseries/2025/2025_05869.shtml",
    "identity": "2025 NY Slip Op 05869 [45 NY3d 125]",
    "edition": "April 29, 2025",
    "first": "Turning to defendant's challenge to his sentence,",
    "last": "Order modified by remitting to Supreme Court, New York County, for further proceedings in accordance with the opinion herein and, as so modified, affirmed.",
    "court": "Court of Appeals",
    "decisionDate": "2025-10-23",
    "decisionDateText": "October 23, 2025",
    "publisherEdition": "2025 NY Slip Op 05869 [45 NY3d 125]; publisher correction label April 29, 2025"
  },
  "hernandez": {
    "url": "https://www.nycourts.gov/reporter/3dseries/2025/2025_00904.htm",
    "identity": "2025 NY Slip Op 00904 [43 NY3d 591]",
    "edition": "September 17, 2025",
    "first": "A person convicted of a violent felony offense is a",
    "last": "Accordingly, the order of the Appellate Division insofar as appealed from should be affirmed.",
    "court": "Court of Appeals",
    "decisionDate": "2025-02-18",
    "decisionDateText": "February 18, 2025",
    "publisherEdition": "2025 NY Slip Op 00904 [43 NY3d 591]; publisher correction label September 17, 2025"
  },
  "young": {
    "url": "https://www.nycourts.gov/reporter/current/3dseries/2026/2026_02883.shtml",
    "identity": "2026 NY Slip Op 02883 [253 AD3d 190]",
    "edition": "December 2, 2026",
    "first": "We find that while the court properly sentenced defendant as a second felony offender,",
    "last": "Judgment, Supreme Court, New York County, rendered September 11, 2024, sentencing defendant, as a second felony offender, to a term of 2 to 4 years, affirmed.",
    "court": "Appellate Division, First Department",
    "decisionDate": "2026-05-07",
    "decisionDateText": "May 7, 2026",
    "publisherEdition": "2026 NY Slip Op 02883 [253 AD3d 190]; publisher correction label December 2, 2026"
  }
};
function decode(value){const names={amp:'&',quot:'"',apos:"'",nbsp:' ',lt:'<',gt:'>'};return value.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi,(_,key)=>{if(key[0]==='#')return String.fromCodePoint(key[1].toLowerCase()==='x'?parseInt(key.slice(2),16):Number(key.slice(1)));if(!(key in names))throw Error('Unknown opinion HTML entity');return names[key];});}
export function extractOpinion(id,dom,visible){
 const spec=identities[id];if(!spec)throw Error('Unsupported opinion identity');
 for(const value of [dom,visible])if(!value.includes(spec.identity)||!value.includes(spec.edition)||!normalize(value.replace(/<[^>]*>/g,'' )).includes(spec.court)||!value.includes(spec.decisionDateText))throw Error('Opinion identity or edition changed');
 const bound=value=>{const start=value.indexOf(spec.first),last=value.indexOf(spec.last,start),end=last+spec.last.length;if(start<0||last<=start||value.indexOf(spec.first,start+1)!==-1||value.indexOf(spec.last,end)!==-1)throw Error('Opinion source boundary changed');return {start,end,text:value.slice(start,end)};};
 const d=bound(dom),v=bound(visible);
 if(/<(?:script|style|iframe)\b/i.test(d.text))throw Error('Unexpected active content in opinion bounds');
 const text=normalize(decode(d.text.replace(/<\/?(?:p|div|br)\b[^>]*>/gi,' ').replace(/<[^>]*>/g,'')));
 if(text!==normalize(v.text))throw Error('Opinion DOM and visible text differ');
 if(/[【】]/u.test(text))throw Error('Reader annotation in opinion text');
 return {text,sourceBounds:{domStart:d.start,domEnd:d.end,visibleStart:v.start,visibleEnd:v.end,normalization:'Remove HTML tags, decode entities and collapse whitespace only; publisher words, punctuation, citations and page markers retained.'}};
}
export function capturedOpinion(id){
 const spec=identities[id];if(!spec)throw Error('Unsupported opinion identity');
 for(const suffix of ['-capture.json','-dom.html.gz','-visible.txt'])if(hash(fs.readFileSync(new URL(id+suffix,here)))!==artifactPins[id+suffix])throw Error('Opinion artifact changed');
 const meta=JSON.parse(fs.readFileSync(new URL(id+'-capture.json',here),'utf8'));
 const dom=gunzipSync(fs.readFileSync(new URL(id+'-dom.html.gz',here))).toString('utf8'),visible=fs.readFileSync(new URL(id+'-visible.txt',here),'utf8');
 if(meta.id!==id||Object.entries(spec).some(([key,value])=>meta[key]!==value)||meta.method!=='Sanitized browser DOM serialization and visible text; not HTTP response bytes'||!Number.isFinite(Date.parse(meta.capturedAt))||hash(dom)!==meta.domSha256||hash(visible)!==meta.visibleTextSha256)throw Error('Opinion capture integrity changed');
 if(/<(?:script|iframe)\b|data-cf-beacon|_cf_chl|cloudflareinsights/i.test(dom)||meta.sanitization?.originalDomRetained!==false||meta.sanitization?.opinionTextPreserved!==true)throw Error('Unsanitized opinion capture');
 return {...extractOpinion(id,dom,visible),capture:meta};
}
export function validateOpinionAuthority(a){
 const value=capturedOpinion(a.id),m=value.capture;
 if(a.acquisitionMethod!=='official_page_browser_dom_excerpt'||a.court!==m.court||a.decisionDate!==m.decisionDate||a.publisherEdition!==m.publisherEdition||a.sourceKey!==`ny:judicial:${a.id}`||a.sourceUrl!==m.url||a.text!==value.text||a.contentSha256!==hash(value.text)||a.retrievedAt!==null||a.capturedAt!==m.capturedAt||a.rawDocumentRetained!==false||a.domDocumentRetained!==true||a.domSha256!==m.domSha256||a.visibleTextSha256!==m.visibleTextSha256||a.acquisitionTiming!=='browser_dom_capture_individual_response_time_unknown'||JSON.stringify(a.sourceBounds)!==JSON.stringify(value.sourceBounds))throw Error('Opinion authority differs from captured source');
 return true;
}

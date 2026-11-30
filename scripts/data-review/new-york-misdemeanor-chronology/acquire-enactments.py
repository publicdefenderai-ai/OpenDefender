"""Retain exact enacted-part excerpts, never write an active authority package."""
import datetime,hashlib,html,json,pathlib,re,subprocess,sys

def acquire(directory):
 root=pathlib.Path(__file__).resolve().parents[3];out=pathlib.Path(directory).resolve()
 if out==root or root in out.parents:raise ValueError('External output required')
 out.mkdir(parents=True,exist_ok=False);rows=[]
 for bill,part,nextpart,chapter in [('A2005','OO','PP','55'),('A2009','MMM','NNN','59')]:
  url=f'https://www.nysenate.gov/legislation/bills/2019/{bill}'
  raw=subprocess.check_output(['curl','--fail','--silent','--show-error','--max-time','30','--max-filesize','6000000',url]);retrieved=datetime.datetime.now(datetime.timezone.utc).isoformat();body=raw.decode();(out/(bill+'C.html')).write_bytes(raw)
  m=re.search(r'id="expand-2019-'+bill+r'C".*?<pre[^>]*>(.*?)</pre>',body,re.S)
  if not m:raise ValueError('Missing exact enacted version')
  full=html.unescape(re.sub('<[^>]+>','',m[1])).strip()
  start=re.search(r'^\s*PART '+part+r'\s*$',full,re.M);end=re.search(r'^\s*PART '+nextpart+r'\s*$',full[start.end():],re.M) if start else None
  if not start or not end:raise ValueError('Missing exact part boundary')
  text=full[start.start():start.end()+end.start()].strip()
  action=re.search(r'<tr[^>]*>\s*<td[^>]*>Apr 12, 2019</td>.*?</tr>',body,re.S)
  actiontext=' '.join(html.unescape(re.sub('<[^>]+>',' ',action[0])).split()) if action else ''
  if 'signed chap.'+chapter not in actiontext or 'take effect' not in ' '.join(text.split()):raise ValueError('Missing signature or commencement')
  rows.append(dict(sourceKey=f'ny:enactment:2019:{chapter}:{part}',sourceUrl=url,part=part,chapter=chapter,signedDate='2019-04-12',signatureEvidence=actiontext,text=text,contentSha256=hashlib.sha256(text.encode()).hexdigest(),expandedBillTextSha256=hashlib.sha256(full.encode()).hexdigest(),pageSha256=hashlib.sha256(raw).hexdigest(),retrievedAt=retrieved,status='enacted_part_excerpt_research_only'))
  (out/(bill+'C.html')).write_bytes(raw)
 (out/'enactments.json').write_text(json.dumps(rows,ensure_ascii=False,indent=2)+'\n')
if __name__=='__main__':acquire(sys.argv[1])

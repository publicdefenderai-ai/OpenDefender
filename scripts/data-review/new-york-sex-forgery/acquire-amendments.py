"""Acquire official amendment text to an external candidate directory only."""
import datetime, hashlib, html.parser, json, pathlib, subprocess, sys
class Bill(html.parser.HTMLParser):
    def __init__(self): super().__init__(convert_charrefs=True); self.depth=0; self.parts=[]
    def handle_starttag(self,tag,attrs):
        if tag=='pre': self.depth+=1
    def handle_endtag(self,tag):
        if tag=='pre': self.depth-=1
    def handle_data(self,data):
        if self.depth: self.parts.append(data)
def acquire(directory):
    root=pathlib.Path(__file__).resolve().parents[3]; out=pathlib.Path(directory).resolve()
    if out==root or root in out.parents: raise ValueError('External output required')
    out.mkdir(parents=True,exist_ok=False); rows=[]
    for bill,marker in [('S3161','§ 51.'),('S8008','§ 45.')]:
        url='https://www.nysenate.gov/legislation/bills/2023/'+bill
        raw=subprocess.check_output(['curl','--fail','--silent','--show-error','--max-time','25','--max-filesize','2000000',url]); retrieved=datetime.datetime.now(datetime.timezone.utc).isoformat()
        p=Bill();p.feed(raw.decode()); text='\n'.join(p.parts).strip()
        if marker not in ' '.join(text.split()) or bill[1:] not in text: raise ValueError('Missing official bill text')
        rows.append(dict(sourceKey='ny:bill:2023:'+bill,sourceUrl=url,text=text,contentSha256=hashlib.sha256(text.encode()).hexdigest(),pageSha256=hashlib.sha256(raw).hexdigest(),retrievedAt=retrieved,status='enacted_amendment_research_requires_chain_application'))
        (out/(bill+'.html')).write_bytes(raw)
    (out/'amendments.json').write_text(json.dumps(rows,ensure_ascii=False,indent=2)+'\n')
if __name__=='__main__': acquire(sys.argv[1])

"""Check committee page text against the retained PDF independently of the JSON replay."""
import hashlib
import json
from pathlib import Path

import pymupdf

root = Path(__file__).resolve().parent
source = json.loads((root / "committee-26-16.json").read_text(encoding="utf-8"))
pdf = root / "evidence/committee-26-16.pdf"
if hashlib.sha256(pdf.read_bytes()).hexdigest() != source["documentSha256"]:
    raise ValueError("Committee PDF fingerprint mismatch")
if [page["page"] for page in source["pages"]] != [1, 104, 106, 107]:
    raise ValueError("Committee page selection mismatch")
with pymupdf.open(pdf) as document:
    if len(document) != source["pageCount"]:
        raise ValueError("Committee PDF page count mismatch")
    for page in source["pages"]:
        if document[page["page"] - 1].get_text() != page["text"]:
            raise ValueError(f"Committee page {page['page']} text mismatch")
print("Committee PDF matched all four selected pages")

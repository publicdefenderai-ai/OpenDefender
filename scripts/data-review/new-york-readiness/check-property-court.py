"""Reproduce all complete court pages using the pinned text extractor."""
from pathlib import Path
import hashlib
import json
import pymupdf

if pymupdf.VersionBind != "1.26.5":
    raise RuntimeError("Install PyMuPDF 1.26.5 for exact page comparison")

root = Path(__file__).resolve().parent.parent
for key in "bcdef1234":
    [path] = root.glob("new-york-*-instructions/court-" + key + ".json")
    evidence = json.loads(path.read_text(encoding="utf-8"))
    pdf = path.parent / "court-originals" / (key + ".pdf")
    if hashlib.sha256(pdf.read_bytes()).hexdigest() != evidence["pageSha256"]:
        raise ValueError(f"File mismatch for {key}")
    with pymupdf.open(pdf) as doc:
        if [page.get_text() for page in doc] != evidence["pages"]:
            raise ValueError(f"Extracted text differs for {key}")
        print(evidence["section"], len(doc), "pages matched")

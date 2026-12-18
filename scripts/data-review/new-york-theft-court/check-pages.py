"""Independently reproduce all court page extractions, including the split claim-of-right element."""
from hashlib import sha256
import json
from pathlib import Path
import pymupdf

root = Path(__file__).resolve().parent
if pymupdf.VersionBind != "1.26.5":
    raise SystemExit("Requires PyMuPDF 1.26.5")

for key, count in (("petit", 4), ("theories", 4), ("obtain", 1), ("claim", 2),
                   ("possession", 3), ("inferences", 2), ("fourth", 5), ("second", 4)):
    doc = json.loads((root / f"{key}.json").read_text(encoding="utf-8"))
    path = root / f"{key}.pdf"
    if sha256(path.read_bytes()).hexdigest() != doc["pageSha256"]:
        raise SystemExit(f"{key} PDF digest mismatch")
    with pymupdf.open(path) as pdf:
        if len(pdf) != count or len(doc["pages"]) != count:
            raise SystemExit(f"{key} page count changed")
        for number, page in enumerate(pdf):
            if page.get_text() != doc["pages"][number]:
                raise SystemExit(f"{key} page {number + 1} differs")
    print(f"{key} matched {count} pages")

"""Compare every retained instruction page with the original court PDF."""
from pathlib import Path
from hashlib import sha256
import json
import pymupdf

if pymupdf.VersionBind != "1.26.5":
    raise RuntimeError("Use PyMuPDF 1.26.5 for reproducible text extraction")
root = Path(__file__).resolve().parent
for section in ("121.11", "121.12", "121.13"):
    evidence = json.loads((root / f"court-{section}.json").read_text(encoding="utf-8"))
    count = 3 if section == "121.11" else 4
    url = f"https://www.nycourts.gov/judges/cji/2-PenalLaw/121/{section}.pdf"
    if evidence.get("section") != section or evidence.get("sourceUrl") != url or len(evidence["pages"]) != count:
        raise ValueError(f"Incorrect court instruction identity or page count for {section}")
    pdf = root / "court-originals" / f"{section}.pdf"
    if sha256(pdf.read_bytes()).hexdigest() != evidence["pageSha256"]:
        raise ValueError(f"PDF changed for {section}")
    with pymupdf.open(pdf) as doc:
        if len(doc) != count or [page.get_text() for page in doc] != evidence["pages"]:
            raise ValueError(f"Page extraction differs for {section}")
        print(section, len(doc), "pages matched")

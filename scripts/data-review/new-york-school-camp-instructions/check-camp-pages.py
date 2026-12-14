"""Compare every retained page with its PDF using the acquisition version of PyMuPDF."""
import hashlib
import json
from pathlib import Path

import pymupdf

root = Path(__file__).resolve().parent
for folder, manifest in [("regulations", "camp-regulations.json"), ("court", "camp-court.json")]:
    sources = json.loads((root / manifest).read_text(encoding="utf-8"))
    for key, record in sources.items():
        pdf = root / folder / (key + ".pdf")
        if hashlib.sha256(pdf.read_bytes()).hexdigest() != record["pageSha256"]:
            raise ValueError(f"{key} PDF fingerprint mismatch")
        with pymupdf.open(pdf) as document:
            if len(document) != record["pageCount"]:
                raise ValueError(f"{key} PDF page count mismatch")
            for number, expected in record["pages"].items():
                if document[int(number) - 1].get_text() != expected:
                    raise ValueError(f"{key} PDF page {number} text mismatch")
        print(f"{key} matched {len(record['pages'])} pages")

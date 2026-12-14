"""Independently extract both complete pages with the retained PyMuPDF version."""
import hashlib
import json
from pathlib import Path

import pymupdf

root = Path(__file__).resolve().parent
pdf = root / "S3451B.pdf"
record = json.loads((root / "railroad.json").read_text(encoding="utf-8"))["print"]
if hashlib.sha256(pdf.read_bytes()).hexdigest() != record["pageSha256"]:
    raise ValueError("Bill fingerprint changed")
with pymupdf.open(pdf) as pages:
    if len(pages) != 2 or [page.get_text() for page in pages] != record["pages"]:
        raise ValueError("Bill page extraction mismatch")
print("S3451B matched both pages")

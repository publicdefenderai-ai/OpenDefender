"""Independently extract both complete pages with the retained PyMuPDF version."""
import hashlib
import json
from pathlib import Path

import pymupdf

if pymupdf.__version__ != "1.26.5":
    raise RuntimeError("Railroad page comparison requires PyMuPDF 1.26.5")

root = Path(__file__).resolve().parent
pdf = root / "S3451B.pdf"
record = json.loads((root / "railroad.json").read_text(encoding="utf-8"))["print"]
if hashlib.sha256(pdf.read_bytes()).hexdigest() != record["pageSha256"]:
    raise ValueError("Bill fingerprint changed")
with pymupdf.open(pdf) as pages:
    if len(pages) != 2 or [page.get_text() for page in pages] != record["pages"]:
        raise ValueError("Bill page extraction mismatch")
print("S3451B matched both pages")

court = json.loads((root / "railroad-court.json").read_text(encoding="utf-8"))
pdf = root / "railroad-court.pdf"
if hashlib.sha256(pdf.read_bytes()).hexdigest() != court["pageSha256"]:
    raise ValueError("Instruction fingerprint changed")
with pymupdf.open(pdf) as pages:
    if len(pages) != 3 or [page.get_text() for page in pages] != court["pages"]:
        raise ValueError("Instruction page extraction mismatch")
print("Railroad CJI matched all three pages")

"""Independently check all pages. Optionally check the cited sentence via stdin."""
import argparse
from hashlib import sha256
import json
from pathlib import Path
import sys

import pymupdf

parser = argparse.ArgumentParser()
parser.add_argument("--check-opinion", action="store_true")
args = parser.parse_args()
root = Path(__file__).resolve().parent
if pymupdf.__version__ != "1.26.5":
    raise RuntimeError("Court comparison requires PyMuPDF 1.26.5")
court = json.loads((root / "enclosure-court.json").read_text(encoding="utf-8"))
pdf = root / "enclosure-court.pdf"
if sha256(pdf.read_bytes()).hexdigest() != court["pageSha256"]:
    raise ValueError("Instruction PDF fingerprint changed")
with pymupdf.open(pdf) as pages:
    if len(pages) != 3 or [page.get_text() for page in pages] != court["pages"]:
        raise ValueError("Instruction page extraction mismatch")
print("Section 140.10(a) matched all three pages")
if args.check_opinion:
    sentence = " ".join(sys.stdin.buffer.read().decode("utf-8").split())
    if sha256(sentence.encode("utf-8")).hexdigest() != court["opinion"]["sentenceSha256"]:
        raise ValueError("Cajigas sentence mismatch")
    print("Cajigas sentence matched")

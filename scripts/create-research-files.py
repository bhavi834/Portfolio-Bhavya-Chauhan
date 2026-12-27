"""Build the public copy of the patent journal page, with its preview image.

    python scripts/create-research-files.py <folder holding the source PDF>

The conference manuscript is deliberately not published: permission is still pending.
Needs: pip install pymupdf pillow
"""
import io
import re
import sys
from pathlib import Path

import pymupdf
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
FILES = ROOT / "public" / "research"
PATENT_SOURCE = "Patent (Trend Prediction in Stock Market Using Spike Removal, Candlestick Patterns, and Financial Fundamentals for Investor Profiling).pdf"
EMAIL = re.compile(r"[\w.+-]+@[\w-]+(?:\.[\w-]+)+")


def patent(source: Path) -> pymupdf.Document:
    original = pymupdf.open(source)
    doc = pymupdf.open()
    doc.insert_pdf(original)
    doc.set_metadata({"title": "Patent application 202611046513 A, Patent Office Journal No. 21/2026",
                      "author": "Indian Patent Office"})
    return doc


def save(doc: pymupdf.Document, name: str) -> None:
    doc.del_xml_metadata()
    for page in doc:
        if EMAIL.search(page.get_text()):
            sys.exit(f"An email address is still extractable from {name}.")
    doc.save(FILES / f"{name}.pdf", garbage=4, deflate=True)
    for number, page in enumerate(doc, 1):
        pixels = page.get_pixmap(dpi=110)
        image = Image.open(io.BytesIO(pixels.tobytes("png")))
        image.save(FILES / f"{name}-{number}.webp", quality=78, method=6)
    print(f"{name}: {doc.page_count} page(s)")


def main() -> None:
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    folder = Path(sys.argv[1]).expanduser()
    FILES.mkdir(parents=True, exist_ok=True)
    save(patent(folder / PATENT_SOURCE), "patent-202611046513")


if __name__ == "__main__":
    main()

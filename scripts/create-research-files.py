"""Build the public copies of the patent and conference paper, with page previews.

    python scripts/create-research-files.py <folder holding the two source PDFs>

The source files are only read. The paper source also holds screenshots of an author
console and a mail inbox, so only the manuscript pages are copied and author email
addresses are redacted. Needs: pip install pymupdf pillow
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
PAPER_SOURCE = "Paper with Dr Amit Chaurasia.pdf"
# Zero-based, inclusive. The first and last source pages are private screenshots.
PAPER_PAGES = (1, 6)
EMAIL = re.compile(r"[\w.+-]+@[\w-]+(?:\.[\w-]+)+")
DOI = "10.1109/GCON69192.2026.11648915"
NOTICE = (
    "© 2026 IEEE. Personal use of this material is permitted. Permission from IEEE must be obtained for all other uses, "
    "including reprinting or republishing this material for advertising or promotional purposes, creating new collective "
    "works, for resale or redistribution to servers or lists, or reuse of any copyrighted component of this work in other "
    f"works. This is the authors' manuscript. Published version: https://doi.org/{DOI}"
)


def paper(source: Path) -> pymupdf.Document:
    original = pymupdf.open(source)
    if original.page_count != 8:
        sys.exit(f"Expected 8 pages in {source.name}, found {original.page_count}. Check which pages are private.")
    doc = pymupdf.open()
    doc.insert_pdf(original, from_page=PAPER_PAGES[0], to_page=PAPER_PAGES[1])
    for page in doc:
        for address in set(EMAIL.findall(page.get_text())):
            for box in page.search_for(address):
                page.add_redact_annot(box, fill=(1, 1, 1))
        page.apply_redactions(images=pymupdf.PDF_REDACT_IMAGE_NONE)
    first = doc[0]
    area = pymupdf.Rect(40, first.rect.height - 44, first.rect.width - 40, first.rect.height - 8)
    if first.insert_textbox(area, NOTICE, fontsize=7, fontname="tiro", align=pymupdf.TEXT_ALIGN_CENTER) < 0:
        sys.exit("The IEEE notice did not fit on the first page.")
    doc.set_metadata({"title": "Federated Learning with Dynamic Fluid Antennas for Real-Time Edge AI in Autonomous Vehicles",
                      "author": "Rishit Agnihotri, Bhavya Chauhan, Amit Chaurasia", "subject": f"IEEE GCON 2026, DOI {DOI}"})
    return doc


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
    save(paper(folder / PAPER_SOURCE), "gcon2026-fluid-antennas")


if __name__ == "__main__":
    main()

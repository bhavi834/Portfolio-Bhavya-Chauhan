"""Make the public resume from a private one: remove the phone number, school record links
and links to private repositories, and bring wording in line with the website.

Usage: python scripts/create-public-resume.py "path/to/private-resume.pdf"
Requires: pip install pymupdf pymupdf-fonts
"""
import io
import re
import sys
from pathlib import Path

import pymupdf
from PIL import Image

PHONE = re.compile(r'(?:\+91[\s-]?)?\b[6-9]\d{4}[\s-]?\d{5}\b')
# Only these GitHub addresses may stay. Any other repository link is treated as private.
PUBLIC_GITHUB = ('https://github.com/bhavi834',
                 'https://github.com/Aditya0105singh/HPE--HACKATHON-ALERT-CORRELATION-DEDUPLICATION')
SCHOOLS = ('Manipal University Jaipur |', 'Mata Kasturi Devi', 'The Tonsbridge School')

ALERTLENS_DEMO = 'https://hpe-hackathon-alert-correlation-ded-eta.vercel.app/'
# Start of the original line or span -> replacement. A run that no longer matches is skipped,
# so a corrected original passes through unchanged.
WORDING = {
    '2. SafeVision | AI-Powered PPE Detection Kit': '2. SafeVision | AI-Powered Hard-Hat Detection',
    'Developed a real-time PPE detection system': 'Developed a hard-hat detection system using YOLOv8 that matches each detected hat to a person.',
    'Implemented automated safety monitoring': 'Built a web app for image, video and live-feed checks, with history and CSV or PDF reports.',
    'Optimized computer vision pipelines': 'Marked 83.8% of hard hats Compliant on a held-out test; not field-validated, so a person reviews.',
    'Developed a restaurant SaaS platform': 'Contributed to a restaurant SaaS platform covering POS, reservations, inventory and orders.',
    'Implemented payment workflows': 'The platform includes payment workflows, customer accounts, guest ordering and kitchen workflows.',
    'Built dashboards and customizable themes': 'It offers customizable themes, English and Arabic (right-to-left) interfaces and automated tests.',
    'Tech Stack:   PHP, Laravel': 'Tech Stack: PHP, Laravel, Livewire, Blade, Vue.js, Alpine.js, Tailwind CSS, Vite, MySQL/MariaDB, PHPUnit',
    'Integrated service topology inference': 'Integrated service topology inference, AI-powered remediation, and an AI Copilot with automatic failover.',
    'ACHIVEMENTS AND CERTIFICATION': 'ACHIEVEMENTS AND CERTIFICATION',
    # The employer's name as printed on the internship certificate.
    'Software Development Intern,Grid Apps LLC': 'Software Development Intern, Grids Apps LLC | (Remote)',
    'React.js, Next.js, Node.js': 'React.js, Next.js, Node.js, Flask, Tailwind CSS, REST APIs, JavaScript, TypeScript',
}


# Shared Drive files that show the university roll number -> the redacted copy on the site.
REDACTED = {
    '1J6aZ5dNmpQXTzsaCyLzWvk7z33Y6Qhp-': 'https://portfolio-bhavya-chauhan.vercel.app/certificates/student-excellence-1.webp',
    '1PSjVWhJc7LPyEGNgHVZ6IM7j4KETIRY5': 'https://portfolio-bhavya-chauhan.vercel.app/certificates/ongc-internship.webp',
}


def relink_redacted(page):
    for link in page.get_links():
        uri = link.get('uri') or ''
        for key, safe in REDACTED.items():
            if key in uri:
                link['uri'] = safe
                page.update_link(link)


def reword(page):
    """Replace whole text runs in place, in Noto Sans, which matches the original Open Sans."""
    changes = []
    for block in page.get_text('dict')['blocks']:
        for line in block.get('lines', []):
            for span in line['spans']:
                for start, new in WORDING.items():
                    if span['text'].startswith(start) and span['text'].rstrip() != new:
                        changes.append((span, new))
    if not changes:
        return 0
    for span, _ in changes:
        x0, x1, baseline = span['bbox'][0], span['bbox'][2], span['origin'][1]
        # A thin band through the middle of the line leaves the neighbouring lines alone.
        page.add_redact_annot(pymupdf.Rect(x0, baseline - 5, x1, baseline - 2), fill=False)
    page.apply_redactions(images=pymupdf.PDF_REDACT_IMAGE_NONE, graphics=pymupdf.PDF_REDACT_LINE_ART_NONE)
    for name, code in (('noto', 'notos'), ('notobold', 'notosbo')):
        page.insert_font(fontname=name, fontbuffer=pymupdf.Font(code).buffer)
    for span, new in changes:
        bold = 'Bold' in span['font']
        font = pymupdf.Font('notosbo' if bold else 'notos')
        size = min(span['size'], (page.rect.width - 36 - span['origin'][0]) / font.text_length(new, 1))
        colour = tuple(((span['color'] >> shift) & 255) / 255 for shift in (16, 8, 0))
        page.insert_text(span['origin'], new, fontname='notobold' if bold else 'noto', fontsize=size, color=colour)
    return len(changes)


def link_alertlens_demo(page):
    """The LIVE label beside AlertLens is added as a link when the original lacks one."""
    if any(link.get('uri') == ALERTLENS_DEMO for link in page.get_links()):
        return
    repo = [link['from'] for link in page.get_links() if 'ALERT-CORRELATION' in (link.get('uri') or '')]
    for rect in page.search_for('LIVE'):
        if repo and abs(rect.y0 - repo[0].y0) < 8:
            page.insert_link({'kind': pymupdf.LINK_URI, 'from': rect, 'uri': ALERTLENS_DEMO})
            return


def is_private_repo(uri):
    return 'github.com/' in uri and uri.rstrip('/') not in PUBLIC_GITHUB


root = Path(__file__).resolve().parents[1]
source = Path(sys.argv[1])
target = root / 'public' / 'Bhavya-Chauhan-Resume.pdf'
doc = pymupdf.open(source)

# Done first, while the original link records are still intact.
for page in doc:
    relink_redacted(page)

for page in doc:
    areas = []
    for match in set(PHONE.findall(page.get_text())):
        for rect in page.search_for(match):
            # Also cover the phone icon to the left of the number.
            areas.append(pymupdf.Rect(rect.x0 - 20, rect.y0, rect.x1 + 2, rect.y1))
    schools = [rect for name in SCHOOLS for rect in page.search_for(name)]
    for link in page.get_links():
        if any(abs(link['from'].y0 - rect.y0) < 6 for rect in schools):
            page.delete_link(link)
    for rect in page.search_for('(Link)'):
        if any(abs(rect.y0 - school.y0) < 6 for school in schools):
            areas.append(rect)
    for link in page.get_links():
        if is_private_repo(link.get('uri') or ''):
            line = link['from']
            page.delete_link(link)
            # Remove the visible label too, keeping any LIVE label beside it.
            labels = [r for r in page.search_for('GITHUB|') if abs(r.y0 - line.y0) < 8]
            labels = labels or [r for r in page.search_for('GITHUB') if abs(r.y0 - line.y0) < 8]
            areas += [pymupdf.Rect(r.x0, r.y0, r.x1 - 0.3, r.y1 + 1) for r in labels]
    for area in areas:
        page.add_redact_annot(area, fill=(1, 1, 1))
    page.apply_redactions()
    print(f'Reworded {reword(page)} text runs.')
    link_alertlens_demo(page)

doc.set_metadata({'title': 'Bhavya Chauhan | Resume', 'author': 'Bhavya Chauhan', 'keywords': '', 'creator': '', 'producer': ''})
doc.subset_fonts()
doc.del_xml_metadata()
doc.save(target, garbage=4, deflate=True)

check = pymupdf.open(target)
text = ''.join(page.get_text() for page in check)
assert not PHONE.search(text), 'A phone number is still in the public resume.'
assert not any((link.get('uri') or '').startswith('tel:') for page in check for link in page.get_links())
assert not any(is_private_repo(link.get('uri') or '') for page in check for link in page.get_links())
assert set(re.findall(r'github\.com/[\w.-]+/[\w.-]+', text)) == set(), 'A repository address is written out in the resume.'
for stale in ('Grid Apps', 'safety vest', 'violation alerts', 'Next.js,HTML', 'PPE Detection', 'ACHIVEMENTS'):
    assert stale not in text, f'Outdated wording is still in the public resume: {stale}'
assert not any(key in (link.get('uri') or '') for page in check for link in page.get_links() for key in REDACTED)
# Page images for the on-site resume preview, taken from the checked public copy.
previews = target.parent / 'resume'
previews.mkdir(exist_ok=True)
for number, page in enumerate(check, 1):
    Image.open(io.BytesIO(page.get_pixmap(dpi=120).tobytes('png'))).save(previews / f'page-{number}.webp', quality=82, method=6)
print(f'Wrote {target.name} ({len(check)} page); no phone number found.')

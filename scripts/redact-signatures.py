"""Covers handwritten signatures on the public certificate previews with the surrounding paper colour.
Roll numbers were blanked when the previews were made. Run once: python scripts/redact-signatures.py"""
from pathlib import Path
from PIL import Image

FOLDER = Path(__file__).resolve().parent.parent / 'public' / 'certificates'
BOXES = {
    'student-excellence-1': [(222, 486, 374, 555), (612, 494, 775, 556)],
    'student-excellence-2': [(196, 494, 372, 556), (612, 477, 802, 538)],
    'ongc-internship': [(492, 598, 646, 638)],
    'grids-apps-internship': [(112, 845, 256, 878), (295, 846, 452, 878), (466, 845, 592, 878)],
    'hpe-synergy-2026': [(128, 532, 298, 562), (398, 514, 502, 562), (570, 508, 668, 563), (746, 524, 852, 563)],
}

for name, boxes in BOXES.items():
    path = FOLDER / f'{name}.webp'
    image = Image.open(path).convert('RGB')
    for left, top, right, bottom in boxes:
        # Fill with the paper colour found just above the box, left and right, so the patch follows gradients.
        width = right - left
        strip = Image.new('RGB', (2, 1))
        for column, (start, end) in enumerate([(left, left + width // 2), (left + width // 2, right)]):
            pixels = list(image.crop((start, top - 7, end, top - 1)).getdata())
            # The brightest half is paper; strokes and rules are darker.
            paper = sorted(pixels, key=sum)[len(pixels) // 2:]
            strip.putpixel((column, 0), tuple(sorted(channel)[len(paper) // 2] for channel in zip(*paper)))
        image.paste(strip.resize((width, bottom - top), Image.BILINEAR), (left, top))
    image.save(path, 'WEBP', quality=86, method=6)
    print(name, image.size, len(boxes))

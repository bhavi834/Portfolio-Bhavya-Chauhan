"""Prepare a photo for the journey section: upright, resized, metadata removed.

Usage: python scripts/add-photo.py "path/to/photo.jpg" short-id
Requires: pip install pillow
"""
import sys
from pathlib import Path

from PIL import Image, ImageOps

if len(sys.argv) != 3:
    sys.exit(__doc__)
source, name = sys.argv[1], sys.argv[2]
folder = Path(__file__).resolve().parent.parent / 'public' / 'journey'
folder.mkdir(parents=True, exist_ok=True)
original = ImageOps.exif_transpose(Image.open(source)).convert('RGB')
sizes = {}
for suffix, edge in (('', 2000), ('-thumb', 800)):
    copy = original.copy()
    copy.thumbnail((edge, edge), Image.LANCZOS)
    # Saving a fresh image leaves EXIF, GPS and other metadata behind.
    clean = Image.new('RGB', copy.size)
    clean.paste(copy)
    clean.save(folder / f'{name}{suffix}.webp', quality=82, method=6)
    sizes[suffix] = clean.size
width, height = sizes['']
print(f"""  {{
    id: '{name}', src: '/journey/{name}.webp', thumb: '/journey/{name}-thumb.webp', width: {width}, height: {height},
    title: '', caption: '', category: 'Events', date: '', event: '', alt: '',
    permission: 'pending',
  }},""")

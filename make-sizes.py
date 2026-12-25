#!/usr/bin/env python3
"""Optional: export a new photograph at three WebP sizes, the same way the
original 27 were prepared.

    pip install pillow
    python3 tools/make-sizes.py path/to/photo.jpg lemon-cake

This writes images/lemon-cake-480.webp, -960.webp and a large version, then
prints the line to paste into js/content.js.
"""
import sys
from pathlib import Path
from PIL import Image, ImageOps

src, slug = sys.argv[1], sys.argv[2]
out = Path(__file__).resolve().parent.parent / "images"
im = ImageOps.exif_transpose(Image.open(src)).convert("RGB")
W, H = im.size
sizes = []
for w in (480, 960, 1600):
    w = min(w, W)
    if w in sizes:
        continue
    sizes.append(w)
    im.resize((w, round(H * w / W)), Image.LANCZOS).save(out / f"{slug}-{w}.webp", "WEBP", quality=84, method=6)
print(f"{{ id: '{slug}', w: {W}, h: {H}, sizes: {sizes}, title: 'Title here', tags: ['fruit-flowers'], alt: 'Describe the picture' }},")

"""Regenerate local web assets; run from repository root.

Optional development tools: pip install Pillow fonttools[woff]
No Python dependency is needed to develop or publish the website.
The original PNG, TTF and their licenses remain in the repository.
"""
from pathlib import Path

from PIL import Image
from fontTools import subset
from fontTools.ttLib import TTFont

ROOT = Path(__file__).resolve().parent.parent
FONT_DIR = ROOT / "assets/fonts"
IMAGE_DIR = ROOT / "assets/images"

font = TTFont(FONT_DIR / "dm-sans-variable.ttf")
options = subset.Options()
options.flavor = "woff2"
options.layout_features = ["*"]
subsetter = subset.Subsetter(options=options)
ranges = ((0, 0x250), (0x300, 0x370), (0x1E00, 0x1F00),
          (0x2000, 0x2070), (0x20A0, 0x20D0))
subsetter.populate(unicodes=[point for start, end in ranges for point in range(start, end)])
subsetter.subset(font)
font.flavor = "woff2"
font.save(FONT_DIR / "dm-sans-latin.woff2")

logo = Image.open(IMAGE_DIR / "e2w-logo-display.png").convert("RGBA")
for width in (260, 520):
    height = round(logo.height * width / logo.width)
    image = logo.resize((width, height), Image.Resampling.LANCZOS)
    image.save(IMAGE_DIR / f"e2w-logo-{width}.webp", quality=92, method=6)

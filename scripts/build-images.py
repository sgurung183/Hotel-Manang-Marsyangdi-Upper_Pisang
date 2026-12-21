"""Precompress responsive WebP variants for the static export.

Masters live in images-webp/ (lossless, never deployed). Output goes to
public/images/<slug>-<width>.webp plus src/content/image-manifest.json, which lists the
widths that exist for each slug so src/lib/image-loader.ts never requests a missing file.
Variants are never upscaled: a master narrower than a target width is emitted once, at its
native width. Photographs are only resized and re-encoded, never retouched.
Run: python scripts/build-images.py   (requires Pillow)
"""
import json
import os
from PIL import Image

# master filename (without .webp) -> delivery slug
SOURCES = {
    "Alpine Valley Beneath Glacial Peaks": "alpine-valley-glacial-peaks",
    "Colorful Alpine Village Beneath Snowy Peaks": "alpine-village-snowy-peaks",
    "Colorful Cottages Beneath the Mountain Slope": "cottages-beneath-mountain-slope",
    "Colorful Mountain Cottages and Garden": "cottages-and-garden",
    "Cozy Cabin Dining with Floral Textiles": "dining-floral-textiles",
    "Cozy Mountain Lodge with Woodstove": "dining-lodge-woodstove",
    "Cozy Rustic Mountain Dining Room": "dining-room-stove",
    "Cozy Wooden Room with Two Beds": "room-two-beds",
    "Enhanced Himalayan Hillside Village": "hillside-village-entrance",
    "Golden Peaks Above the Stone Lodge": "golden-peaks-stone-lodge",
    "Himalayan Garden with Prayer Flags": "garden-prayer-flags",
    "Himalayan Village Prayer Flags and Snowy Peaks": "prayer-flags-snowy-peaks",
    "Nepali Feast on Floral Tableware": "nepali-meal-floral-plates",
    "Ornate Lodge Gateway with Weathered Sign": "lodge-gateway",
    "Rustic Cabin Bedroom with Mountain Views": "cabin-bedroom",
    "Rustic Hearth Kitchen Feast": "hearth-kitchen",
    "Rustic Lodge Dining Room with Copperware and Mountain Views": "dining-room-copperware",
    "Rustic Plated Meal with Soup and Greens": "plated-meal-soup",
    "Snowy Hillside Village with Colorful Cabins": "snowy-hillside-village",
    "Snowy Mountain Guesthouse Panorama": "snowy-guesthouse-panorama",
    "Snowy Mountain Village Cabins": "snowy-village-cabins",
    "Sunlit Yellow Blooms and Mountain Lodge": "yellow-blooms-lodge",
    "Vibrant Chrysanthemums Overlooking Snowy Peaks": "chrysanthemums-snowy-peaks",
    "Vibrant Mountain Village Compound Aerial View": "aerial-view-compound",
    # Not published until the hotel confirms permission to show the person pictured.
    # "hotel-garden-portrait-with-manager": "garden-portrait",
}
WIDTHS = (400, 640, 960, 1280, 1920)  # keep in sync with src/lib/image-loader.ts
QUALITY = 86
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "images-webp")
OUT = os.path.join(ROOT, "public", "images")
MANIFEST = os.path.join(ROOT, "src", "content", "image-manifest.json")

os.makedirs(OUT, exist_ok=True)
for name in os.listdir(OUT):
    if name.endswith(".webp"):
        os.remove(os.path.join(OUT, name))

manifest = {}
for source, slug in SOURCES.items():
    image = Image.open(os.path.join(SRC, source + ".webp")).convert("RGB")
    widths = [w for w in WIDTHS if w < image.width] + [image.width]
    for width in widths:
        copy = image if width == image.width else image.resize(
            (width, round(image.height * width / image.width)), Image.LANCZOS
        )
        path = os.path.join(OUT, f"{slug}-{width}.webp")
        copy.save(path, "WEBP", quality=QUALITY, method=6)
        print(slug, width, os.path.getsize(path) // 1024, "KB")
    manifest[slug] = widths

with open(MANIFEST, "w", encoding="utf-8") as handle:
    json.dump(dict(sorted(manifest.items())), handle, indent=2)
    handle.write("\n")

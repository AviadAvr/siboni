"""Generates the temporary branding assets and placeholder images.

All images are original abstract "watercolour wash" placeholders (no real artwork).
Replace them through TinaCMS (media library) or by overwriting the files.

- public/images/placeholders/*.jpg   hero, about, service cards, service pages, gallery
- public/brand/og-image.jpg          1200x630 social-sharing image
- public/brand/logo-mark.svg         logo mark (header / footer)
- public/favicon/                    favicon.svg, favicon.ico, apple-touch-icon.png

Run: python scripts/make-images.py   (needs Pillow)
"""
import random
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter, ImageFont

PUBLIC = Path(__file__).resolve().parent.parent / "public"

PAPER = (255, 249, 243)
PEACH = (246, 214, 200)
TERRACOTTA = (217, 130, 98)
BROWN = (70, 53, 47)
SAGE = (168, 181, 154)
GREEN = (82, 107, 85)
SAND = (236, 200, 160)

PALETTES = {
    "warm": [PEACH, TERRACOTTA, SAND],
    "green": [SAGE, GREEN, PEACH],
    "mixed": [PEACH, SAGE, TERRACOTTA],
}


def wash(size, palette, seed, blobs=9):
    """Soft overlapping translucent blobs on paper, blurred to look like watercolour."""
    rnd = random.Random(seed)
    w, h = size
    img = Image.new("RGB", size, PAPER)
    for _ in range(blobs):
        layer = Image.new("L", size, 0)
        d = ImageDraw.Draw(layer)
        cx, cy = rnd.uniform(0.1, 0.9) * w, rnd.uniform(0.1, 0.9) * h
        r = rnd.uniform(0.18, 0.42) * min(w, h)
        # Irregular blob from a few overlapping ellipses.
        for _ in range(5):
            ox, oy = rnd.uniform(-0.4, 0.4) * r, rnd.uniform(-0.4, 0.4) * r
            rx, ry = r * rnd.uniform(0.6, 1.0), r * rnd.uniform(0.5, 0.9)
            d.ellipse([cx + ox - rx, cy + oy - ry, cx + ox + rx, cy + oy + ry], fill=rnd.randint(70, 130))
        layer = layer.filter(ImageFilter.GaussianBlur(r * 0.18))
        colour = Image.new("RGB", size, rnd.choice(palette))
        img = Image.composite(colour, img, layer)
    # Paper grain.
    noise = Image.effect_noise(size, 10).convert("RGB")
    return Image.blend(img, noise, 0.04)


def save_jpg(img, path, quality=78):
    path.parent.mkdir(parents=True, exist_ok=True)
    img.save(path, "JPEG", quality=quality, optimize=True, progressive=True)


def placeholders():
    out = PUBLIC / "images" / "placeholders"
    items = [
        ("hero", (960, 1200), "mixed"),
        ("about", (720, 960), "warm"),
        ("service-courses", (800, 600), "green"),
        ("service-tattoos", (800, 600), "warm"),
        ("service-paintings", (800, 600), "mixed"),
        ("tattoos-banner", (1600, 686), "warm"),
        ("tattoos-1", (800, 600), "mixed"),
        ("tattoos-2", (800, 600), "green"),
        ("courses-banner", (1600, 686), "green"),
        ("courses-1", (800, 600), "warm"),
        ("courses-2", (800, 600), "mixed"),
    ] + [(f"artwork-{i}", (640, 800), ["warm", "green", "mixed"][i % 3]) for i in range(1, 7)]
    for i, (name, size, pal) in enumerate(items):
        save_jpg(wash(size, PALETTES[pal], seed=i + 7), out / f"{name}.jpg")


def hebrew_font(size):
    for name in ("FRANK.ttf", "david.ttf", "arial.ttf", "DejaVuSans.ttf"):
        try:
            return ImageFont.truetype(name, size)
        except OSError:
            continue
    return ImageFont.load_default()


def rtl(text):
    # Pillow without libraqm draws left-to-right; reversing is enough for plain Hebrew text.
    return text[::-1]


def og_image():
    img = wash((1200, 630), PALETTES["mixed"], seed=3, blobs=12)
    d = ImageDraw.Draw(img, "RGBA")
    d.rounded_rectangle([250, 175, 950, 455], radius=36, fill=(255, 249, 243, 215))
    for text, size, y, colour in (("יובל סיבוני", 96, 270, BROWN), ("ציורי אקוורל", 44, 375, GREEN)):
        font = hebrew_font(size)
        d.text((600, y), rtl(text), font=font, fill=colour, anchor="mm")
    save_jpg(img, PUBLIC / "brand" / "og-image.jpg", quality=82)


MARK_SVG = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <circle cx="26" cy="30" r="20" fill="#F6D6C8"/>
  <circle cx="38" cy="36" r="18" fill="#A8B59A" fill-opacity="0.75"/>
  <circle cx="34" cy="24" r="12" fill="#D98262" fill-opacity="0.7"/>
  <path d="M18 46c8-4 16-14 22-26" stroke="#46352F" stroke-width="3" stroke-linecap="round" fill="none"/>
</svg>
"""


def mark_png(size):
    scale = 4
    s = size * scale / 64
    img = Image.new("RGBA", (size * scale,) * 2, (0, 0, 0, 0))
    for cx, cy, r, colour, alpha in ((26, 30, 20, PEACH, 255), (38, 36, 18, SAGE, 190), (34, 24, 12, TERRACOTTA, 180)):
        layer = Image.new("RGBA", img.size, (0, 0, 0, 0))
        ImageDraw.Draw(layer).ellipse([(cx - r) * s, (cy - r) * s, (cx + r) * s, (cy + r) * s], fill=colour + (alpha,))
        img = Image.alpha_composite(img, layer)
    d = ImageDraw.Draw(img)
    d.line([(18 * s, 46 * s), (29 * s, 38 * s), (40 * s, 20 * s)], fill=BROWN, width=int(3 * s), joint="curve")
    return img.resize((size, size), Image.LANCZOS)


def branding():
    (PUBLIC / "brand").mkdir(parents=True, exist_ok=True)
    (PUBLIC / "favicon").mkdir(parents=True, exist_ok=True)
    (PUBLIC / "brand" / "logo-mark.svg").write_text(MARK_SVG, encoding="utf-8")
    (PUBLIC / "favicon" / "favicon.svg").write_text(MARK_SVG, encoding="utf-8")
    mark_png(64).save(PUBLIC / "favicon" / "favicon.ico", sizes=[(16, 16), (32, 32), (48, 48)])
    touch = Image.new("RGBA", (180, 180), PAPER + (255,))
    touch.alpha_composite(mark_png(150), (15, 15))
    touch.convert("RGB").save(PUBLIC / "favicon" / "apple-touch-icon.png", optimize=True)


if __name__ == "__main__":
    placeholders()
    og_image()
    branding()
    print("images written to", PUBLIC)

"""Draws the pixel textures of the Achievement hall into src/assets/hall. Needs `pip install pillow`."""
import math
import random
from pathlib import Path
from PIL import Image, ImageDraw

OUT = Path(__file__).resolve().parent.parent / "src" / "assets" / "hall"
rgb = lambda h: tuple(int(h[i:i + 2], 16) for i in (1, 3, 5))
random.seed(12)


def wall():
    """A seamless brick wall, 128 by 96 pixels."""
    w, h, bw, bh = 128, 96, 16, 8
    im = Image.new("RGB", (w, h), rgb("#141d36")); d = ImageDraw.Draw(im)
    tones = ["#1d2a4d", "#1b2747", "#202e54", "#1e2b50", "#192443"]
    for row in range(h // bh):
        for col in range(w // bw + 1):
            x, y = col * bw - (bw // 2 if row % 2 else 0), row * bh
            random.seed((col % (w // bw)) * 31 + row * 7)
            c = rgb(random.choice(tones)); up = tuple(min(255, v + 9) for v in c); low = tuple(max(0, v - 7) for v in c)
            d.rectangle([x, y, x + bw - 2, y + bh - 2], fill=c)
            d.line([x, y, x + bw - 2, y], fill=up); d.line([x, y + bh - 2, x + bw - 2, y + bh - 2], fill=low)
            for _ in range(3):
                d.point((x + random.randint(1, bw - 3), y + random.randint(1, bh - 3)), fill=random.choice([up, low]))
    im.save(OUT / "wall.png")


def garland():
    """The beam under the ceiling with banners and lanterns, 128 by 52 pixels, repeating sideways."""
    im = Image.new("RGBA", (128, 52)); d = ImageDraw.Draw(im)
    # Stepped lantern light
    for cx in (32, 96):
        for y in range(52):
            for x in range(cx - 26, cx + 27):
                r = math.hypot(x - cx, (y - 26) * 1.05)
                a = 74 if r < 9 else 50 if r < 15 else 28 if r < 21 else 12 if r < 26 else 0
                if a and (r % 6 > 1.2 or (x + y) % 2): im.putpixel((x, y), (255, 184, 92, a))
    # Beam
    d.rectangle([0, 0, 127, 7], fill="#6b4527"); d.line([0, 0, 127, 0], fill="#8a5c34"); d.rectangle([0, 6, 127, 7], fill="#4a2e18"); d.line([0, 8, 127, 8], fill="#d9b354"); d.line([0, 9, 127, 9], fill="#a8812f")
    for x in range(0, 128, 16): d.line([x, 1, x, 5], fill="#54351d"); d.rectangle([x + 7, 2, x + 9, 4], fill="#f2c75a"); d.point((x + 9, 4), fill="#a8812f")
    # Lanterns
    for cx in (32, 96):
        for y in range(10, 18): d.point((cx + (y % 2), y), fill="#8a8e98"); d.point((cx + 1 - (y % 2), y), fill="#4d515b")
        d.rectangle([cx - 3, 18, cx + 4, 19], fill="#5a5f6b"); d.rectangle([cx - 4, 20, cx + 5, 21], fill="#3a3d47")
        d.rectangle([cx - 3, 22, cx + 4, 30], fill="#ffc861"); d.rectangle([cx - 1, 23, cx + 2, 29], fill="#fff0bd"); d.rectangle([cx - 3, 22, cx - 3, 30], fill="#e8973a"); d.rectangle([cx + 4, 22, cx + 4, 30], fill="#e8973a")
        d.rectangle([cx - 4, 31, cx + 5, 32], fill="#3a3d47"); d.rectangle([cx - 2, 33, cx + 3, 33], fill="#5a5f6b")
    # Banners
    for x0, main, dark, light, mark in ((56, "#b8323f", "#8c2230", "#d4515a", "cup"), (-8, "#23857c", "#17625c", "#3fb6a8", "star"), (120, "#23857c", "#17625c", "#3fb6a8", "star")):
        d.rectangle([x0 - 2, 10, x0 + 17, 11], fill="#d9b354")
        d.rectangle([x0, 12, x0 + 15, 40], fill=main); d.rectangle([x0, 12, x0 + 1, 40], fill=light); d.rectangle([x0 + 14, 12, x0 + 15, 40], fill=dark)
        for i in range(8): d.line([x0 + i, 41, x0 + i, 41 + (7 - i)], fill=main if i > 1 else light); d.line([x0 + 15 - i, 41, x0 + 15 - i, 41 + (7 - i)], fill=main if i > 1 else dark)
        d.line([x0, 14, x0 + 15, 14], fill="#f2c75a"); d.line([x0, 37, x0 + 15, 37], fill="#f2c75a")
        g = "#f7cf5e"
        if mark == "cup":
            d.rectangle([x0 + 4, 18, x0 + 11, 24], fill=g); d.rectangle([x0 + 5, 25, x0 + 10, 26], fill=g); d.rectangle([x0 + 7, 27, x0 + 8, 30], fill=g); d.rectangle([x0 + 5, 31, x0 + 10, 32], fill=g)
            d.line([x0 + 2, 19, x0 + 2, 22], fill=g); d.line([x0 + 13, 19, x0 + 13, 22], fill=g); d.point((x0 + 3, 19), fill=g); d.point((x0 + 12, 19), fill=g); d.point((x0 + 3, 23), fill=g); d.point((x0 + 12, 23), fill=g)
        else:
            d.rectangle([x0 + 7, 18, x0 + 8, 32], fill=g); d.rectangle([x0 + 2, 24, x0 + 13, 25], fill=g); d.rectangle([x0 + 5, 21, x0 + 10, 28], fill=g); d.rectangle([x0 + 7, 24, x0 + 8, 25], fill=main)
    im.save(OUT / "garland.png")


def floor():
    """A skirting board and red carpet, 64 by 22 pixels, repeating sideways. The last rows are plain #6b1d2a."""
    im = Image.new("RGB", (64, 22), rgb("#6b1d2a")); d = ImageDraw.Draw(im)
    d.rectangle([0, 0, 63, 5], fill="#6b4527"); d.line([0, 0, 63, 0], fill="#8a5c34"); d.line([0, 5, 63, 5], fill="#4a2e18")
    for x in range(0, 64, 16): d.line([x, 1, x, 4], fill="#54351d")
    d.rectangle([0, 6, 63, 21], fill="#8c2230"); d.line([0, 6, 63, 6], fill="#5a1620"); d.rectangle([0, 8, 63, 9], fill="#f2c75a"); d.line([0, 9, 63, 9], fill="#c9992f")
    for x in range(0, 64, 16):
        for i, r in enumerate((0, 1, 2, 3, 2, 1, 0)): d.line([x + 8 - r, 11 + i, x + 8 + r, 11 + i], fill="#a83040")
        d.rectangle([x + 7, 13, x + 9, 15], fill="#f2c75a"); d.point((x, 14), fill="#f2c75a")
    d.rectangle([0, 19, 63, 21], fill="#6b1d2a")
    im.save(OUT / "floor.png")


OUT.mkdir(parents=True, exist_ok=True)
wall(); garland(); floor()

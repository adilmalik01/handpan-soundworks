from pathlib import Path

from PIL import Image

src = Path(
    r"C:\Users\Siddiqui\.grok\agent-host-daemon\projects\C-Users-Siddiqui-Documents-handpan-soundworks\assets\image-7df3ca52-947c-494b-b771-1e48e7831ec0.png"
)
out = Path(r"C:\Users\Siddiqui\Documents\handpan-soundworks\public\images\mg\scroll-pan.png")

im = Image.open(src).convert("RGBA")
pixels = im.load()
w, h = im.size

for y in range(h):
    for x in range(w):
        r, g, b, a = pixels[x, y]
        brightness = max(r, g, b)
        if brightness < 28:
            pixels[x, y] = (r, g, b, 0)
        elif brightness < 48:
            alpha = int(a * ((brightness - 18) / 30))
            pixels[x, y] = (r, g, b, max(0, min(255, alpha)))

bbox = im.getbbox()
if bbox:
    pad = 10
    left = max(0, bbox[0] - pad)
    top = max(0, bbox[1] - pad)
    right = min(w, bbox[2] + pad)
    bottom = min(h, bbox[3] + pad)
    im = im.crop((left, top, right, bottom))

if max(im.size) < 1000:
    scale = 1000 / max(im.size)
    im = im.resize((int(im.width * scale), int(im.height * scale)), Image.Resampling.LANCZOS)

out.parent.mkdir(parents=True, exist_ok=True)
im.save(out, "PNG")
print(f"saved {out} {im.size} {out.stat().st_size}")

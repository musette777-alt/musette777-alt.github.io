"""Auto polish: resize oversized uploads (never upscales), keep colours, add a very light sharpen after downscaling, save at high quality."""
import os, sys
from PIL import Image, ImageOps, ImageFilter

MAX_EDGE = 2600          # longest side, in pixels
BIG_BYTES = 4_000_000    # also re-save very heavy files
EXT = {".jpg", ".jpeg", ".png"}

def polish(path):
    ext = os.path.splitext(path)[1].lower()
    if ext not in EXT or not os.path.isfile(path):
        return
    size = os.path.getsize(path)
    im = Image.open(path)
    w, h = im.size
    if max(w, h) <= MAX_EDGE and size <= BIG_BYTES:
        print("skip (already fine):", path); return
    icc = im.info.get("icc_profile")
    im = ImageOps.exif_transpose(im)
    if max(im.size) > MAX_EDGE:
        s = MAX_EDGE / max(im.size)
        im = im.resize((round(im.width * s), round(im.height * s)), Image.LANCZOS)
        im = im.filter(ImageFilter.UnsharpMask(radius=0.9, percent=40, threshold=3))
    tmp = path + ".tmp"
    if ext == ".png":
        im.save(tmp, format="PNG", optimize=True, icc_profile=icc)
    else:
        im = im.convert("RGB")
        im.save(tmp, format="JPEG", quality=90, optimize=True, progressive=True, subsampling=0, icc_profile=icc)
    if os.path.getsize(tmp) < size or max(w, h) > MAX_EDGE:
        os.replace(tmp, path); print("polished:", path, (w, h), "->", im.size, size, "->", os.path.getsize(path))
    else:
        os.remove(tmp); print("kept original (not smaller):", path)

if __name__ == "__main__":
    for p in sys.argv[1:]:
        polish(p)

#!/usr/bin/env python3
"""Asset pipeline for the Home scene.
Usage: python3 tools/process.py <src_dir> <out_dir>
Swap any source in SRC below with a better (upscaled) version and re-run.
"""
import sys, json, os
import numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage as ndi
import cv2

SRC_DIR = sys.argv[1]
OUT = sys.argv[2]
os.makedirs(OUT, exist_ok=True)

SRC = {
    'earth':    ('6404bdd1-image.png', 3),
    'tree':     ('8bcebcf4-image.png', 3),
    'char':     ('a4c72b0f-image.png', 2),
    'laptop':   ('c17d5559-image.png', 2),
    'notebook': ('ff1b504a-image.png', 2),
    'phone':    ('e859c435-image.png', 2),
    'phone_on': ('f59b1ddd-image.png', 2),
}

def defringe(im):
    a = np.array(im.convert('RGBA'))
    alpha = a[..., 3].astype(np.float32) / 255
    solid = alpha > 0.5
    solid = ndi.binary_erosion(solid, iterations=1)
    # bleed RGB from solid interior outward
    idx = ndi.distance_transform_edt(~solid, return_distances=False, return_indices=True)
    rgb = a[..., :3][idx[0], idx[1]]
    soft = ndi.gaussian_filter(solid.astype(np.float32), 0.8)
    out = np.dstack([rgb, (soft * 255).astype(np.uint8)])
    return Image.fromarray(out, 'RGBA')

def upscale(im, k):
    w, h = im.size
    rgb = im.convert('RGB').resize((w * k, h * k), Image.LANCZOS)
    rgb = rgb.filter(ImageFilter.UnsharpMask(radius=1.2, percent=60, threshold=2))
    al = im.getchannel('A').resize((w * k, h * k), Image.BICUBIC)
    al = al.filter(ImageFilter.GaussianBlur(0.6))
    out = rgb.convert('RGBA'); out.putalpha(al)
    return out

def softsprite(a):
    # clouds: keep a soft feathered edge instead of the hard AI cut-out edge
    alpha = a[..., 3].astype(np.float32) / 255
    solid = alpha > 0.5
    idx = ndi.distance_transform_edt(~solid, return_distances=False, return_indices=True)
    rgb = a[..., :3][idx[0], idx[1]]
    soft = np.clip(ndi.gaussian_filter(alpha, 2.6) * 1.15, 0, 1)
    return Image.fromarray(np.dstack([rgb, (soft * 255).astype(np.uint8)]), 'RGBA')

meta = {}
for name, (fn, k) in SRC.items():
    im = Image.open(os.path.join(SRC_DIR, fn)).convert('RGBA')
    W, H = im.size
    im = defringe(im)
    bbox = im.getchannel('A').point(lambda v: 255 if v > 8 else 0).getbbox()
    if name in ('earth', 'tree'):
        bbox = (0, 0, W, H)  # keep full frame so layers stay registered
    im = im.crop(bbox)
    im = upscale(im, k)
    im.save(os.path.join(OUT, f'{name}.webp'), quality=88, method=6)
    meta[name] = dict(src=[W, H], bbox=list(bbox), scale=k, size=list(im.size))

# phone screen quad (in source px) from the lit phone
ph = Image.open(os.path.join(SRC_DIR, SRC['phone_on'][0])).convert('RGBA')
a = np.array(ph)
bright = (a[..., 3] > 128) & (a[..., :3].min(axis=2) > 225)
bright = ndi.binary_opening(bright, iterations=2)
lab, n = ndi.label(bright)
if n:
    sizes = ndi.sum(bright, lab, range(1, n + 1))
    m = (lab == (1 + int(np.argmax(sizes)))).astype(np.uint8)
    cnts, _ = cv2.findContours(m, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
    c = max(cnts, key=cv2.contourArea)
    rect = cv2.minAreaRect(c)
    box = cv2.boxPoints(rect)
    meta['phone_screen_quad_src'] = box.tolist()

# clouds: slice sky_near into separate sprites
sky = Image.open(os.path.join(SRC_DIR, '1629bdf5-image.png')).convert('RGBA')
sa = np.array(sky)
mask = sa[..., 3] > 20
mask = ndi.binary_dilation(mask, iterations=14)
lab, n = ndi.label(mask)
clouds = []
for i in range(1, n + 1):
    ys, xs = np.where(lab == i)
    if len(ys) < 4000:
        continue
    x0, x1, y0, y1 = xs.min(), xs.max() + 1, ys.min(), ys.max() + 1
    crop = sa[y0:y1, x0:x1].copy()
    crop[..., 3] = np.where(lab[y0:y1, x0:x1] == i, crop[..., 3], 0)
    ci = softsprite(crop)
    ci = upscale(ci, 2)
    fn = f'cloud{len(clouds) + 1}.webp'
    ci.save(os.path.join(OUT, fn), quality=88, method=6)
    clouds.append(dict(file=fn, x=int(x0), y=int(y0), w=int(x1 - x0), h=int(y1 - y0)))
meta['clouds'] = clouds

# sky gradient stops sampled from sky.jpeg (column average)
sj = np.array(Image.open(os.path.join(SRC_DIR, 'ec675f43-image.jpg')).convert('RGB')).astype(float)
col = sj.mean(axis=1)
stops = []
for p in (0, .25, .5, .75, 1):
    r, g, b = col[min(int(p * (len(col) - 1)), len(col) - 1)]
    stops.append('#%02x%02x%02x' % (int(r), int(g), int(b)))
meta['sky_stops'] = stops

# paper grain tile
rng = np.random.default_rng(7)
g = rng.normal(128, 38, (256, 256))
g = ndi.gaussian_filter(g, 0.7)
Image.fromarray(np.clip(g, 0, 255).astype(np.uint8), 'L').convert('RGB').save(
    os.path.join(OUT, 'grain.png'), optimize=True)

json.dump(meta, open(os.path.join(OUT, 'meta.json'), 'w'), indent=1)
print(json.dumps(meta, indent=1))

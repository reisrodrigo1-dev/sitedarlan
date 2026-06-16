"""Remove o fundo branco do retrato, preservando áreas claras internas (camisa),
com borda suave (anti-aliasing). Uso: python scripts/cutout.py entrada saida"""
import sys
import numpy as np
from PIL import Image
from scipy import ndimage

src = sys.argv[1] if len(sys.argv) > 1 else "public/darlan.png"
dst = sys.argv[2] if len(sys.argv) > 2 else "public/darlan.png"

img = Image.open(src).convert("RGB")
arr = np.asarray(img).astype(np.int16)
h, w = arr.shape[:2]

# "Brancura" = menor canal RGB (fundo é branco puro/quase puro)
whiteness = arr.min(axis=2)

# 1) Núcleo do fundo: branco forte conectado às bordas da imagem
hard_white = whiteness >= 240
labels, n = ndimage.label(hard_white)
border = np.concatenate([
    labels[0, :], labels[-1, :], labels[:, 0], labels[:, -1]
])
bg_ids = np.unique(border)
bg_ids = bg_ids[bg_ids != 0]
bg_core = np.isin(labels, bg_ids)

# 2) Zona de transição ao redor do fundo (para suavizar a borda)
edge_zone = ndimage.binary_dilation(bg_core, iterations=3)

# 3) Alpha: opaco por padrão; rampa suave na zona de borda; 0 no núcleo do fundo
t_low, t_high = 205.0, 243.0  # whiteness<t_low => opaco ; >t_high => transparente
ramp = np.clip((t_high - whiteness) / (t_high - t_low), 0.0, 1.0) * 255.0
alpha = np.full((h, w), 255.0, dtype=np.float32)
alpha[edge_zone] = ramp[edge_zone]
alpha[bg_core] = 0.0

# 4) Leve suavização do alpha (anti-alias) sem criar halo grande
alpha = ndimage.gaussian_filter(alpha, sigma=0.6)
alpha = np.clip(alpha, 0, 255).astype(np.uint8)

out = np.dstack([arr.astype(np.uint8), alpha])
res = Image.fromarray(out, "RGBA")

# 5) Recorta para a caixa da figura, com folga (headroom maior no topo)
ys, xs = np.where(alpha > 12)
if len(xs):
    x0, x1 = xs.min(), xs.max()
    y0, y1 = ys.min(), ys.max()
    fw, fh = x1 - x0, y1 - y0
    padx = int(fw * 0.06)
    res = res.crop((
        max(0, x0 - padx),
        max(0, y0 - int(fh * 0.05)),
        min(w, x1 + padx),
        min(h, y1 + int(fh * 0.02)),
    ))

res.save(dst)
print(f"OK -> {dst} | {res.size[0]}x{res.size[1]} | RGBA")

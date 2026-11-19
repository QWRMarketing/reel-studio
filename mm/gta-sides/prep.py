import sys, os, random
from PIL import Image, ImageFilter
root = sys.argv[1]
N = sys.argv[2]
fr = os.path.join(root, 'media', 'fr')
out = os.path.join(root, 'media', 'tiles')
os.makedirs(out, exist_ok=True)
S = 512
def sq(im, cx=0.5, cy=0.5, size=None):
    w, h = im.size
    s = size or min(w, h)
    x0 = int(min(max(cx * w - s / 2, 0), w - s)); y0 = int(min(max(cy * h - s / 2, 0), h - s))
    return im.crop((x0, y0, x0 + s, y0 + s)).resize((S, S), Image.LANCZOS)
gta = []
spec = {'R11_0.4': (0.5, 0.55, 1000), 'R11_2.2': (0.3, 0.5, 900), 'R18_0.3': (0.5, 0.6, 1000), 'R18_3.0': (0.7, 0.6, 900),
        'R5_0.5': (0.5, 0.42, 700), 'R5_2.0': (0.35, 0.42, 700), 'R15_1.0': (0.5, 0.5, 1080), 'R12_0.5': (0.3, 0.5, 1080),
        'R12_1.6': (0.75, 0.5, 1000), 'R14_0.3': (0.5, 0.5, 1080), 'R14_2.4': (0.75, 0.5, 1000), 'R19_1.0': (0.6, 0.5, 1080),
        'R2_1.3': (0.55, 0.5, 1080), 'R16_2.3': (0.5, 0.5, 1080), 'R17_1.8': (0.6, 0.5, 1080), 'R1_1.0': (0.5, 0.5, 1080),
        'A25_2': (0.5, 0.6, 900), 'A14_2': (0.5, 0.5, 1080), 'A28_2': (0.5, 0.5, 1000)}
for k, (cx, cy, s) in spec.items():
    sq(Image.open(os.path.join(fr, k + '.jpg')).convert('RGB'), cx, cy, s).save(os.path.join(out, 'g_' + k + '.jpg'), quality=88)
    gta.append('g_' + k)
dc = []
ash = Image.open(os.path.join(N, 'dc_ashburn.jpg')).convert('RGB')
for i, (cx, cy) in enumerate([(0.2, 0.55), (0.45, 0.6), (0.7, 0.6), (0.3, 0.8), (0.6, 0.85), (0.85, 0.75), (0.15, 0.85), (0.5, 0.45)]):
    sq(ash, cx, cy, 420).save(os.path.join(out, f'd_ash{i}.jpg'), quality=88); dc.append(f'd_ash{i}')
goo = Image.open(os.path.join(N, 'dc_google.jpg')).convert('RGB')
for i, (cx, cy) in enumerate([(0.45, 0.62), (0.65, 0.68)]):
    sq(goo, cx, cy, 520).save(os.path.join(out, f'd_goo{i}.jpg'), quality=88); dc.append(f'd_goo{i}')
for k in ['A8_2', 'A20_2', 'A9_2']:
    sq(Image.open(os.path.join(fr, k + '.jpg')).convert('RGB')).save(os.path.join(out, 'd_' + k + '.jpg'), quality=88); dc.append('d_' + k)
# pixel steps of the R14 frame the dive lands on (full 16:9) + its square tile
r14 = Image.open(os.path.join(fr, 'R14_0.3.jpg')).convert('RGB')
for b in (64, 32, 16):
    r14.resize((1920 // b, 1080 // b), Image.BILINEAR).resize((1920, 1080), Image.NEAREST).save(os.path.join(root, 'media', f'r14_px{b}.jpg'), quality=90)
# far-field mosaic: 24 x 24 tiles, 128 px + 6 px seams on dark
rnd = random.Random(7)
T, G, n = 128, 6, 24
mos = Image.new('RGB', (n * (T + G), n * (T + G)), (14, 14, 16))
pool = [Image.open(os.path.join(out, k + '.jpg')).resize((T, T)) for k in gta]
dpool = [Image.open(os.path.join(out, k + '.jpg')).resize((T, T)) for k in dc]
for y in range(n):
    for x in range(n):
        mos.paste(rnd.choice(pool), (x * (T + G) + G // 2, y * (T + G) + G // 2))
mos.save(os.path.join(root, 'media', 'mosaic_gta.jpg'), quality=85)
mos2 = Image.new('RGB', mos.size, (14, 14, 16))
for y in range(n):
    for x in range(n):
        mos2.paste(rnd.choice(dpool), (x * (T + G) + G // 2, y * (T + G) + G // 2))
mos2.save(os.path.join(root, 'media', 'mosaic_dc.jpg'), quality=85)
print('gta', gta); print('dc', dc)

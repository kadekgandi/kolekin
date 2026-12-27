#!/usr/bin/env python3
"""
Membuat src/data/maps.generated.js untuk animasi peta di hero PT Bhuana
(Indonesia -> Bali -> Kab. Buleleng).

Sumber data : 1) https://github.com/cahyadsn/wilayah_boundaries (MIT) -> pembagian wilayah (provinsi/kab/kecamatan).
                 Datanya sudah sangat kasar (Buleleng ~100 titik), jadi dipakai hanya untuk warna & batas wilayah.
              2) @geo-maps/countries-land-250m (bersumber OpenStreetMap, ODbL) -> garis pantai yang lebih detail,
                 diekstrak ke scripts/data/osm-land-bali-250m.json. Wajib mencantumkan atribusi OpenStreetMap.
Jalankan    : python3 scripts/build-maps.py        (butuh internet; hasil unduhan di-cache di scripts/.cache)

Semua tingkat memakai SATU sistem koordinat (proyeksi Mercator, 1 derajat = 20 unit), sehingga animasi zoom
cukup mengubah viewBox. Detail geometri dibuat bertingkat agar file tetap ringan:
  l0 = seluruh provinsi, kasar         (tampil saat peta Indonesia)
  l1 = garis pantai Bali + kabupaten   (tampil saat peta Bali; wilayah dipotong mengikuti pantai)
  l2 = garis pantai + kecamatan Buleleng (tampil saat zoom ke Buleleng)
"""
import json, math, os, re, sys, urllib.request

BASE = 'https://raw.githubusercontent.com/cahyadsn/wilayah_boundaries/main/db'
HERE = os.path.dirname(os.path.abspath(__file__))
CACHE = os.path.join(HERE, '.cache')
OUT = os.path.join(HERE, '..', 'src', 'data', 'maps.generated.js')

K = 20.0            # unit per derajat
LON0, LAT_TOP = 95.0, 6.3
ASPECT = 1.5        # lebar : tinggi bingkai peta (harus sama dengan di komponen HeroMap)


# ---------------------------------------------------------------- unduh & parse
def fetch(rel):
    os.makedirs(CACHE, exist_ok=True)
    f = os.path.join(CACHE, rel.replace('/', '_'))
    if not os.path.exists(f):
        print('  unduh', rel, file=sys.stderr)
        urllib.request.urlretrieve(f'{BASE}/{rel}', f)
    return open(f, encoding='utf-8').read()


ROW = re.compile(r"\('([\d.]+)','((?:[^']|'')*)',\s*(-?[\d.]+),\s*(-?[\d.]+),\s*'(\[\[.*?\]\])'\)", re.S)


def parse(sql):
    rows = []
    for code, name, lat, lng, path in ROW.findall(sql):
        mp = json.loads(path)
        # normalisasi: ada baris berupa Polygon ([ring][titik]) dan ada yang MultiPolygon ([polygon][ring][titik])
        while mp and isinstance(mp[0], list) and mp[0] and isinstance(mp[0][0], list) and not isinstance(mp[0][0][0], list):
            mp = [mp]; break
        rows.append({'code': code, 'name': name.replace("''", "'"), 'lat': float(lat), 'lng': float(lng), 'mp': mp})
    return rows


# ---------------------------------------------------------------- geometri
def merc(lat):
    return math.degrees(math.log(math.tan(math.pi / 4 + math.radians(lat) / 2)))


Y0 = merc(LAT_TOP)


def proj(lat, lon):
    return ((lon - LON0) * K, (Y0 - merc(lat)) * K)


def ring_area(r):  # luas bertanda (derajat^2); r = [[lat,lng],...]
    a = 0.0
    for i in range(len(r) - 1):
        a += r[i][1] * r[i + 1][0] - r[i + 1][1] * r[i][0]
    return a / 2


def dp(pts, tol):
    """Douglas-Peucker iteratif. pts = [[lat,lng],...]"""
    n = len(pts)
    if n < 5:
        return pts
    keep = [False] * n
    keep[0] = keep[-1] = True
    stack = [(0, n - 1)]
    t2 = tol * tol
    while stack:
        i, j = stack.pop()
        ay, ax = pts[i]; by, bx = pts[j]
        dx, dy = bx - ax, by - ay
        den = dx * dx + dy * dy
        md, mi = -1.0, -1
        for k in range(i + 1, j):
            py, px = pts[k]
            if den == 0:
                d2 = (px - ax) ** 2 + (py - ay) ** 2
            else:
                u = ((px - ax) * dx + (py - ay) * dy) / den
                u = 0 if u < 0 else 1 if u > 1 else u
                d2 = (px - (ax + u * dx)) ** 2 + (py - (ay + u * dy)) ** 2
            if d2 > md:
                md, mi = d2, k
        if md > t2 and mi != -1:
            keep[mi] = True
            stack.append((i, mi)); stack.append((mi, j))
    return [p for p, k in zip(pts, keep) if k]


def chaikin(r, it=2):
    """Haluskan cincin tertutup dengan pemotongan sudut Chaikin (bentuk jadi organik, tidak bersudut)."""
    pts = r[:-1]
    for _ in range(it):
        new = []
        n = len(pts)
        for i in range(n):
            a, b = pts[i], pts[(i + 1) % n]
            new.append([0.75 * a[0] + 0.25 * b[0], 0.75 * a[1] + 0.25 * b[1]])
            new.append([0.25 * a[0] + 0.75 * b[0], 0.25 * a[1] + 0.75 * b[1]])
        pts = new
    return pts + [pts[0]]


def clip_ring(r, win):
    """Sutherland-Hodgman terhadap jendela (lat_min, lat_max, lon_min, lon_max)."""
    la0, la1, lo0, lo1 = win
    pts = r[:-1]
    def run(pts, inside, inter):
        out = []
        for i in range(len(pts)):
            a, b = pts[i - 1], pts[i]
            ia, ib = inside(a), inside(b)
            if ib:
                if not ia: out.append(inter(a, b))
                out.append(b)
            elif ia:
                out.append(inter(a, b))
        return out
    def lat_at(a, b, lat):  # titik potong dengan garis lat konstan
        t = (lat - a[0]) / (b[0] - a[0]); return [lat, a[1] + t * (b[1] - a[1])]
    def lon_at(a, b, lon):
        t = (lon - a[1]) / (b[1] - a[1]); return [a[0] + t * (b[0] - a[0]), lon]
    for inside, inter in (
        (lambda p: p[0] >= la0, lambda a, b: lat_at(a, b, la0)),
        (lambda p: p[0] <= la1, lambda a, b: lat_at(a, b, la1)),
        (lambda p: p[1] >= lo0, lambda a, b: lon_at(a, b, lo0)),
        (lambda p: p[1] <= lo1, lambda a, b: lon_at(a, b, lo1)),
    ):
        if not pts: return []
        pts = run(pts, inside, inter)
    if len(pts) < 3: return []
    return pts + [pts[0]]


def fmt(v):  # v integer terskala -> string ringkas
    s = '-' if v < 0 else ''
    return s


def num(i, q, dec):
    neg = i < 0
    i = abs(i)
    ip, fp = divmod(i, q)
    f = str(fp).zfill(dec).rstrip('0') if dec else ''
    s = (str(ip) if ip else '') + ('.' + f if f else '')
    s = s or '0'
    return ('-' if neg else '') + s


def build_path(mp, tol, min_area, dec, window=None, keep_holes=True, smooth=0):
    """multipolygon -> string path SVG (relatif, ringkas)."""
    q = 10 ** dec
    parts = []
    npts = 0
    for poly in mp:
        for idx, ring in enumerate(poly):
            if idx > 0 and not keep_holes:
                continue
            if smooth and len(ring) >= 4:
                ring = chaikin(ring, smooth)
            if window:
                ring = clip_ring(ring, window)
                if not ring: continue
            if abs(ring_area(ring)) < min_area:
                continue
            ring = dp(ring, tol)
            if len(ring) < 4: continue
            xy = [proj(la, lo) for la, lo in ring[:-1]]
            ip = [(round(x * q), round(y * q)) for x, y in xy]
            # buang titik kembar berurutan
            ded = [ip[0]]
            for p in ip[1:]:
                if p != ded[-1]: ded.append(p)
            if len(ded) < 3: continue
            s = f'M{num(ded[0][0], q, dec)} {num(ded[0][1], q, dec)}l'
            prev = ded[0]; first = True
            for p in ded[1:]:
                dx, dy = p[0] - prev[0], p[1] - prev[1]
                sx, sy = num(dx, q, dec), num(dy, q, dec)
                s += ('' if first else (' ' if not sx.startswith('-') else '')) + sx + (' ' if not sy.startswith('-') else '') + sy
                first = False; prev = p
            parts.append(s + 'z'); npts += len(ded)
    return ''.join(parts), npts


def bbox(mp):
    la = [p[0] for poly in mp for r in poly for p in r]; lo = [p[1] for poly in mp for r in poly for p in r]
    return min(la), max(la), min(lo), max(lo)


def centroid(mp):
    """Titik berat cincin luar terbesar -> (lat, lon)."""
    best = None
    for poly in mp:
        r = poly[0]; a = ring_area(r)
        if best is None or abs(a) > abs(best[0]): best = (a, r)
    a, r = best
    cx = cy = 0.0
    for i in range(len(r) - 1):
        f = r[i][1] * r[i + 1][0] - r[i + 1][1] * r[i][0]
        cx += (r[i][1] + r[i + 1][1]) * f; cy += (r[i][0] + r[i + 1][0]) * f
    return cy / (6 * a), cx / (6 * a)


def view_for(b, pad, min_w=0):
    la0, la1, lo0, lo1 = b
    x0, y1 = proj(la0, lo0); x1, y0 = proj(la1, lo1)   # y1 = bawah (lat kecil), y0 = atas
    w = max((x1 - x0) * pad, ((y1 - y0) * pad) * ASPECT, min_w)
    return {'cx': round((x0 + x1) / 2, 2), 'cy': round((y0 + y1) / 2, 2), 'w': round(w, 2)}


def short(n):
    for p in ('Kabupaten ', 'Kota ', 'Kecamatan '):
        if n.startswith(p): return n[len(p):]
    return n


def pt(la, lo):
    x, y = proj(la, lo); return [round(x, 2), round(y, 2)]


# ---------------------------------------------------------------- proses
print('Mengunduh & membaca data ...', file=sys.stderr)
prov = []
for i in range(1, 9):
    prov += parse(fetch(f'prov/wilayah_boundaries_prov_{i}.sql'))
kab = parse(fetch('kab/wilayah_boundaries_kab_51.sql'))
kec = [r for r in parse(fetch('kec/wilayah_boundaries_kec_51.sql')) if r['code'].startswith('51.08.')]
print(f'  provinsi={len(prov)}  kab Bali={len(kab)}  kec Buleleng={len(kec)}', file=sys.stderr)
assert len(prov) >= 34 and len(kab) == 9 and len(kec) >= 9

stats = {}

# ---- L0: semua provinsi (kasar tapi dihaluskan, agar tetap enak dilihat di pertengahan zoom)
l0 = []
for r in prov:
    d, n = build_path(r['mp'], tol=0.03, min_area=0.03, dec=1, keep_holes=False, smooth=1)
    if d: l0.append({'id': r['code'], 'name': r['name'], 'd': d})
    stats['l0'] = stats.get('l0', 0) + n
bali_prov = next(x for x in prov if x['code'] == '51')

# ---- garis pantai detail (OpenStreetMap 250 m) -> topeng daratan untuk L1 & L2
land_raw = json.load(open(os.path.join(HERE, 'data', 'osm-land-bali-250m.json')))
land_mp = [[[[la, lo] for lo, la in ring] for ring in poly] for poly in land_raw['coordinates']]
WIN1 = (-10.9, -5.9, 111.2, 119.6)     # jendela peta Bali (lebar agar detail bertahan saat zoom-out)
WIN2 = (-9.0, -7.5, 113.7, 116.5)      # jendela peta Buleleng
land1, n = build_path(land_mp, tol=0.0010, min_area=0.0004, dec=2, window=WIN1, keep_holes=False, smooth=2); stats['land1'] = n
land2, n = build_path(land_mp, tol=0.0006, min_area=0.0002, dec=2, window=WIN2, keep_holes=False, smooth=2); stats['land2'] = n

# ---- L1: kabupaten Bali (poligon kasar, dihaluskan; dipotong mengikuti pantai di sisi komponen)
l1 = []
for r in kab:
    d, n = build_path(r['mp'], tol=0.0005, min_area=0.0001, dec=2, keep_holes=False, smooth=2)
    l1.append({'id': r['code'], 'name': short(r['name']), 'd': d, 'hl': r['code'] == '51.08'})
    stats['kab'] = stats.get('kab', 0) + n

# ---- L2: kecamatan Buleleng + garis luar kabupaten
buleleng = next(r for r in kab if r['code'] == '51.08')
l2 = []
for r in kec:
    d, n = build_path(r['mp'], tol=0.0004, min_area=0.0001, dec=2, keep_holes=False, smooth=2)
    la, lo = centroid(r['mp'])
    l2.append({'id': r['code'], 'name': short(r['name']), 'd': d, 'at': pt(la, lo)}); stats['kec'] = stats.get('kec', 0) + n
outline, n = build_path(buleleng['mp'], tol=0.0004, min_area=0.0001, dec=2, keep_holes=False, smooth=2)

# ---- view (pusat & lebar dalam unit; tinggi = lebar / ASPECT)
all_b = [bbox(r['mp']) for r in prov]
ind_b = (min(b[0] for b in all_b if b[0] > -12), max(b[1] for b in all_b), min(b[2] for b in all_b), max(b[3] for b in all_b))
ind_b = (-11.1, 6.15, 95.0, 141.05)
views = {
    'indonesia': view_for(ind_b, 1.07),
    'bali': view_for(bbox(bali_prov['mp']), 1.0, min_w=3.05 * K),
    'buleleng': view_for(bbox(buleleng['mp']), 1.2),
}

# ---- label & pin (koordinat sudah diproyeksikan)
bla, blo = centroid(bali_prov['mp'])
bul_la, bul_lo = centroid(buleleng['mp'])
singaraja = pt(-8.1120, 115.0880)
labels = {
    'pins': {'bali': pt(bla, blo), 'buleleng': pt(bul_la, bul_lo), 'singaraja': singaraja},
    # label laut/tetangga pada peta Bali
    'sea': [
        {'name': 'LAUT BALI', 'at': pt(-7.74, 115.0)},
        {'name': 'SAMUDERA HINDIA', 'at': pt(-9.42, 115.1)},
        {'name': 'JAWA TIMUR', 'at': pt(-7.95, 113.98)},
        {'name': 'LOMBOK', 'at': pt(-8.62, 116.42)},
    ],
    # label laut pada peta Buleleng
    'sea2': [{'name': 'LAUT BALI', 'at': pt(-7.93, 114.72)}],
}

data = {
    'meta': {
        'source': 'https://github.com/cahyadsn/wilayah_boundaries',
        'license': 'Wilayah: MIT (c) Cahya DSN. Pantai: (c) OpenStreetMap contributors, ODbL',
        'unitsPerDegree': K, 'aspect': ASPECT,
    },
    'views': views,
    'l0': l0,
    'l1': {'land': land1, 'kab': l1},
    'l2': {'land': land2, 'kec': l2, 'outline': outline},
    'labels': labels,
}
js = ('// DIBUAT OTOMATIS oleh scripts/build-maps.py - jangan diedit manual.\n'
      '// Sumber batas wilayah: github.com/cahyadsn/wilayah_boundaries (MIT).\n'
      'export default ' + json.dumps(data, ensure_ascii=False, separators=(',', ':')) + '\n')
os.makedirs(os.path.dirname(OUT), exist_ok=True)
open(OUT, 'w', encoding='utf-8').write(js)
print('titik:', stats, file=sys.stderr)
print(f'Tersimpan: {os.path.normpath(OUT)}  ({len(js) // 1024} KB)', file=sys.stderr)
print('views:', json.dumps(views), file=sys.stderr)

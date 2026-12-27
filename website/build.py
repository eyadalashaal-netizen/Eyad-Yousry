#!/usr/bin/env python3
"""يولّد صفحة لكل موديل (7001.html ...) من index.html و models.js عشان صورة الموديل تظهر لما اللينك يتبعت.
الاستخدام بعد أي تعديل:  python3 build.py https://الدومين
"""
import html, json, pathlib, re, sys

root = pathlib.Path(__file__).parent
url = sys.argv[1].rstrip('/') + '/' if len(sys.argv) > 1 else ''
src = (root / 'index.html').read_text()
models = json.loads(re.search(r'window\.MODELS = (\[.*\]);', (root / 'models.js').read_text(), re.S)[1])
missing = [p for m in models for c in m['colors'] for p in c['photos']
           if not (root / f'img/{p}.jpg').exists() or not (root / f'img/t/{p}.webp').exists()]
if missing:
    sys.exit(f'صور ناقصة: {missing}')

if url:  # الصورة لازم تكون لينك كامل عشان واتساب وفيسبوك يعرضوها
    src = re.sub(r'(og:image" content=")(?:https?://[^"]*/)?(img/)', rf'\g<1>{url}\2', src)
    (root / 'index.html').write_text(src)
    (root / 'sitemap.xml').write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
        + ''.join(f'<url><loc>{url}{p}</loc></url>\n' for p in [''] + [f"{m['code']}.html" for m in models]) + '</urlset>\n')
for m in models:
    t = html.escape(f"موديل {m['code']}، {m['category']} | لاكازا ستور")
    d = html.escape(m['desc'] + '. الألوان: ' + '، '.join(c['name'] for c in m['colors']) + '.')
    meta = (f'<title>{t}</title>\n<meta name="description" content="{d}">\n<meta property="og:title" content="{t}">\n'
            f'<meta property="og:description" content="{d}">\n<meta property="og:image" content="{url}img/{m["colors"][0]["photos"][0]}.jpg">')
    page = re.sub(r'<!--META-->.*?<!--/META-->', lambda _: meta, src, flags=re.S)
    (root / f"{m['code']}.html").write_text(page.replace('<html ', f'<html data-model="{m["code"]}" ', 1))
print(f'{len(models)} صفحة موديل جاهزة')

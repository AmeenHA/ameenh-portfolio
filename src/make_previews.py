"""Makes the link-preview images (site/assets/og) and favicons.
Only needed when a headline or number changes. Needs: pip install playwright pillow
Run: node src/build.mjs && python3 src/make_previews.py
"""
import base64, html, io, json, os, subprocess
from PIL import Image
from playwright.sync_api import sync_playwright
here = os.path.dirname(os.path.abspath(__file__)); site = os.path.join(here, '..', 'site')
data = json.loads(subprocess.run(['node', os.path.join(here, 'build.mjs'), '--data'], capture_output=True, text=True, check=True).stdout.strip().split('\n')[-1])
images = json.load(open(os.path.join(here, 'images.json')))['brand']
b64 = lambda p: base64.b64encode(open(os.path.join(site, p.lstrip('/')), 'rb').read()).decode()
uri = lambda k: 'data:image/webp;base64,' + b64(images[k]['src'])
COL = dict(violet='#b8a4ee', sky='#93aed1', moss='#a7d774', rose='#e8696a', lilac='#cdc8e1', aqua='#86c7e8', mint='#7fd3ae')
HERO = dict(suffah='sfHero', marifah='mfHero', tajdid='tjHero')
CSS = """@font-face{font-family:J;font-weight:200 800;src:url(data:font/woff2;base64,%s)}@font-face{font-family:J;font-weight:200 800;unicode-range:U+2190-2199;src:url(data:font/woff2;base64,%s)}
*{box-sizing:border-box;margin:0}body{width:1200px;height:630px;background:#f3f4f6;font-family:J;color:#0a0a0a;padding:36px;display:flex;gap:28px}
.t{width:360px;border-radius:32px;padding:40px;display:flex;flex-direction:column;justify-content:space-between;color:#141413;font-size:38px;font-weight:500}
.t b{font-size:84px;font-weight:500;letter-spacing:-4px;line-height:1;display:block}.t small{font-size:26px;font-weight:400}
.c{flex:1;background:#fff;border-radius:32px;padding:48px;display:flex;flex-direction:column;justify-content:space-between}
h1{font-size:54px;line-height:1.16;font-weight:500;letter-spacing:-1.4px;text-wrap:balance}
.w{display:flex;align-items:center;gap:16px;font-size:26px;font-weight:500;white-space:nowrap}.w img{width:68px;height:68px;border-radius:50%%}.w span{color:#4a4f54;font-weight:400}
.h{width:500px;border-radius:32px;object-fit:cover;height:558px}""" % (b64('assets/fonts/plus-jakarta-sans-latin-wght-normal.woff2'), b64('assets/fonts/plus-jakarta-sans-extra-wght-normal.woff2'))
who = f'<div class="w"><img src="{uri("photo")}">Ameen Aamir <span>Growth marketer</span></div>'
def card(p):
    if p['kind'] == 'work': left = f'<div class="t" style="background:{COL[p["tile"]]}">{p["name"]}<div><b>{p["big"][0]}</b><small>{p["big"][1]}</small></div></div>'
    else: left = f'<img class="h" src="{uri(HERO[p["id"]])}">'
    return left + f'<div class="c"><h1>{p["head"]}</h1>{who}</div>'
home = f'<div class="c"><h1 style="font-size:66px;max-width:1020px">Growth marketer. I lifted HelloFresh Canada’s direct mail conversion 39% and TurboTax’s late-season filings 12%.</h1>{who}</div>'
FAV = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><rect width="48" height="48" rx="12" fill="#0a0a0a"/><path d="M12 35 24 12l12 23M16.5 27.5h15" fill="none" stroke="#f7d24a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>'
os.makedirs(os.path.join(site, 'assets/og'), exist_ok=True)
open(os.path.join(site, 'favicon.svg'), 'w').write(FAV)
with sync_playwright() as pw:
    b = pw.chromium.launch(); g = b.new_page(viewport={'width': 1200, 'height': 630})
    for name, body in [('home', home)] + [(p['id'], card(p)) for p in data]:
        g.set_content(f'<style>{CSS}</style>{body}'); g.evaluate('document.fonts.ready'); g.wait_for_timeout(150)
        g.screenshot(path=os.path.join(site, 'assets/og', name + '.jpg'), type='jpeg', quality=86)
    g.set_viewport_size({'width': 180, 'height': 180})
    g.set_content('<style>*{margin:0}svg{display:block;width:180px}</style>' + FAV.replace(' rx="12"', ''))
    im = Image.open(io.BytesIO(g.screenshot())).convert('RGB'); im.save(os.path.join(site, 'apple-touch-icon.png'))
    g.set_viewport_size({'width': 48, 'height': 48}); g.set_content('<style>*{margin:0}svg{display:block;width:48px}</style>' + FAV)
    Image.open(io.BytesIO(g.screenshot(omit_background=True))).save(os.path.join(site, 'favicon.ico'), sizes=[(48, 48), (32, 32), (16, 16)])

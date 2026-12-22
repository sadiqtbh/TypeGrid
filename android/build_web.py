import base64
import os
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC_DIR = os.path.join(ROOT, "android", "src_web")
OUT_HTML = os.path.join(ROOT, "android", "app", "src", "main", "assets", "index.html")
LOGO_PATH = os.path.join(ROOT, "windows", "app", "logo.png")
FIGTREE_TTF = os.path.join(ROOT, "windows", "app", "fonts", "figtree.ttf")

subprocess.run(["node", "--check", os.path.join(SRC_DIR, "android.js")], check=True)

with open(os.path.join(SRC_DIR, "index.template.html"), encoding="utf-8") as f:
    tpl = f.read()
with open(os.path.join(SRC_DIR, "android.css"), encoding="utf-8") as f:
    css = f.read()
with open(os.path.join(SRC_DIR, "android.js"), encoding="utf-8") as f:
    js = f.read()
with open(LOGO_PATH, "rb") as f:
    logo_uri = "data:image/png;base64," + base64.b64encode(f.read()).decode("ascii")

font_face = ""
if os.path.isfile(FIGTREE_TTF):
    size_kb = os.path.getsize(FIGTREE_TTF) // 1024
    if size_kb <= 450:
        with open(FIGTREE_TTF, "rb") as ff:
            fb64 = base64.b64encode(ff.read()).decode("ascii")
        font_face = f"@font-face{{font-family:'Figtree';font-weight:100 900;font-display:swap;src:url('data:font/ttf;base64,{fb64}') format('truetype');}}\n"
    print(f"Figtree font included: {size_kb} KB")

js = js.replace("__LOGO_DATA_URI__", logo_uri)
out = tpl.replace("__INLINE_CSS__", font_face + css).replace("__INLINE_JS__", js)

os.makedirs(os.path.dirname(OUT_HTML), exist_ok=True)
with open(OUT_HTML, "w", encoding="utf-8") as f:
    f.write(out)

print(f"Built Android WebView bundle: {OUT_HTML} ({os.path.getsize(OUT_HTML)} bytes)")

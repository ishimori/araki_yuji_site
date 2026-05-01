"""DD-020: Verify all local PDF refs in HTML resolve to existing files."""
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
SITE_ROOT = ROOT / "agroecology"

pages = ["index.html", "profile.html", "achievement.html", "laboratory.html",
         "farm.html", "class.html", "access.html", "tour.html"]

href_re = re.compile(r'href="([^"#?]+\.pdf)(?:[?#][^"]*)?"')

ok, ng, ext = 0, 0, 0
ng_list = []
for p in pages:
    page_path = SITE_ROOT / p
    if not page_path.exists():
        continue
    text = page_path.read_text(encoding="utf-8")
    for m in href_re.finditer(text):
        href = m.group(1)
        if href.startswith(("http://", "https://", "//")):
            ext += 1
            continue
        target = (page_path.parent / href).resolve()
        if target.exists():
            ok += 1
        else:
            ng += 1
            ng_list.append((p, href))

print(f"OK (local, exists): {ok}")
print(f"NG (local, missing): {ng}")
print(f"External (skipped):  {ext}")
if ng_list:
    print("\nMissing:")
    for page, href in ng_list:
        print(f"  {page} -> {href}")

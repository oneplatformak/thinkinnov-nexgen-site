#!/usr/bin/env bash
# Copy the static site to dist-domain/ and swap the GitHub Pages origin
# for the production domain. Source files in the repo are not modified.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

FROM="https://oneplatformak.github.io/thinkinnov-nexgen-site"
TO="https://thinkinnovnexgen.co.jp"
SHORT="$(git rev-parse --short=7 HEAD)"
OUT="$ROOT/dist-domain"
REL="$ROOT/release"
ZIP="$REL/thinkinnov-domain-${SHORT}.zip"

rm -rf "$OUT"
mkdir -p "$OUT" "$REL"

python3 - "$ROOT" "$OUT" << 'PY'
import pathlib, shutil, sys
root, dest = map(pathlib.Path, sys.argv[1:])
skip_dirs = {".git", ".github", "scripts", "node_modules", "tests", "dist-domain", "release"}
skip_files = {"README", "README.md", "CNAME", ".gitignore", "package.json", "package-lock.json"}
for path in root.rglob("*"):
    rel = path.relative_to(root)
    if any(part in skip_dirs for part in rel.parts):
        continue
    if path.name in skip_files:
        continue
    if not path.is_file():
        continue
    target = dest / rel
    target.parent.mkdir(parents=True, exist_ok=True)
    shutil.copy2(path, target)
PY

cp "$ROOT/scripts/domain.htaccess" "$OUT/.htaccess"
cp "$ROOT/scripts/domain-mail/contact.php" "$OUT/contact.php"
cp "$ROOT/scripts/domain-mail/contact-recipients.php" "$OUT/contact-recipients.php"
python3 "$ROOT/scripts/stamp-assets.py" "$OUT" "$SHORT"

python3 - "$OUT" "$FROM" "$TO" << 'PY'
import pathlib, sys
out, source, target = sys.argv[1:]
root = pathlib.Path(out)
swapped = []
for path in root.rglob("*"):
    if not path.is_file():
        continue
    data = path.read_bytes()
    if source.encode() not in data and b"/thinkinnov-nexgen-site/" not in data:
        continue
    text = data.decode("utf-8")
    text = text.replace(source, target)
    text = text.replace("/thinkinnov-nexgen-site/", "/")
    path.write_text(text, encoding="utf-8", newline="\n")
    swapped.append(str(path.relative_to(root)))

not_found = pathlib.Path(out) / "404.html"
html = not_found.read_text(encoding="utf-8")
base = '<base href="/">'
if base not in html:
    html = html.replace("<head>", "<head>\n  " + base, 1)

def root_url(url):
    if not url or url.startswith(("/", "#", "http://", "https://", "mailto:", "tel:", "data:")):
        return url
    return "/" + url.lstrip("./")

def root_attr(match):
    return f"{match.group(1)}={match.group(2)}{root_url(match.group(3))}{match.group(2)}"

import re
html = re.sub(r"\b(href|src|poster)=([\'\"])([^\'\"]+)\2", root_attr, html)
html = re.sub(r"\n?\s*<link rel=\"canonical\"[^>]*>", "", html)
if 'name="robots"' not in html:
    html = html.replace("<head>", "<head>\n  <meta name=\"robots\" content=\"noindex\">", 1)
not_found.write_text(html, encoding="utf-8", newline="\n")
(not_found.parent / "404.shtml").write_text(html, encoding="utf-8", newline="\n")
if 'src="assets/' in html or 'href="assets/' in html or 'href="page.html' in html or 'href="index.html' in html:
    raise SystemExit("404.html still has relative site paths")
if 'rel="canonical"' in html or 'name="robots"' not in html:
    raise SystemExit("404 page is missing noindex or still has a canonical link")

leftover = []
for path in root.rglob("*"):
    if path.is_file() and b"github.io/thinkinnov-nexgen-site" in path.read_bytes():
        leftover.append(str(path.relative_to(root)))
if leftover:
    raise SystemExit("Pages origin still present: " + ", ".join(leftover))
print("swapped:")
for name in swapped:
    print(name)
print(f"count {len(swapped)}")
PY

python3 "$ROOT/scripts/check-brand.py" "$OUT"

rm -f "$ZIP"
(
  cd "$OUT"
  zip -r -X "$ZIP" . -x '*.DS_Store'
)
unzip -t "$ZIP" >/dev/null
echo "zip $ZIP"

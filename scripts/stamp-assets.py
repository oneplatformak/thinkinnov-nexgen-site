#!/usr/bin/env python3
"""Add ?v=<sha> to local stylesheet and script references."""
import pathlib
import re
import sys

root = pathlib.Path(sys.argv[1])
version = sys.argv[2]
pattern = re.compile(r"""\b(href|src)=(['"])([^'"]+)\2""")

def repl(match):
    attr, quote, url = match.group(1), match.group(2), match.group(3)
    if url.startswith(("http://", "https://", "//", "data:", "mailto:", "tel:")):
        return match.group(0)
    fragment = ""
    base = url
    if "#" in base:
        base, fragment = base.split("#", 1)
        fragment = "#" + fragment
    path = base.split("?", 1)[0]
    if not re.search(r"\.(?:css|js)$", path, re.I):
        return match.group(0)
    return f"{attr}={quote}{path}?v={version}{fragment}{quote}"

count = 0
for path in root.rglob("*.html"):
    text = path.read_text(encoding="utf-8")
    updated = pattern.sub(repl, text)
    if updated != text:
        path.write_text(updated, encoding="utf-8")
        count += 1
print(f"stamped {count} html files with v={version}")

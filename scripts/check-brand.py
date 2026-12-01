#!/usr/bin/env python3
"""Fail if a built site still spells the company name as NEX-GEN.

Domain names, URLs and email addresses use nexgen without a hyphen
between those letters, so they do not match.
"""
import pathlib
import re
import sys

HYPHEN = (
    r"(?:[\u2010\u2011\u2012\u2013\u2014\u2015\u2212\ufe58\ufe63\uff0d-]"
    r"|&(?:#0*45|#x0*2d|hyphen);)"
)
PATTERN = re.compile(rf"nex{HYPHEN}gen", re.IGNORECASE)
# Visible brand text. File paths and domains use a lowercase hyphen, so they do not match.
OLD_BRAND = re.compile(r"ThinkInnov-NexGen")


def main() -> int:
    root = pathlib.Path(sys.argv[1])
    if not root.is_dir():
        print(f"not a directory: {root}", file=sys.stderr)
        return 1
    found = []
    for path in root.rglob("*"):
        if not path.is_file():
            continue
        text = path.read_bytes().decode("utf-8", "ignore")
        hits = []
        for number, line in enumerate(text.splitlines(), 1):
            if PATTERN.search(line) or OLD_BRAND.search(line):
                hits.append(number)
                if len(hits) == 12:
                    break
        if hits:
            found.append(f"{path.relative_to(root)} lines {', '.join(map(str, hits))}")
        elif PATTERN.search(text) or OLD_BRAND.search(text):
            found.append(f"{path.relative_to(root)} (no line break)")
    if found:
        print("Old brand spelling is not allowed in the site output:", file=sys.stderr)
        for item in found:
            print(item, file=sys.stderr)
        return 1
    print(f"brand spelling ok ({root})")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

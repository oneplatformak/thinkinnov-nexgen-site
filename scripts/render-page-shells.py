#!/usr/bin/env python3
"""Write one HTML file per content page so link previews do not need JavaScript."""
import pathlib
import re

ROOT = pathlib.Path(__file__).resolve().parents[1]
ORIGIN = "https://oneplatformak.github.io/thinkinnov-nexgen-site"
PAGES = [
    ("about", "About Us", "ThinkInnov-NexGen is the 2026 Japan joint venture of ThinkInnov Solutions and NEX-GEN Corporation. The parent companies bring 11+ years and 12+ years of experience."),
    ("plm", "PLM For Everyone", "PLM for every business size, from startups to enterprises. ThinkInnov-NexGen connects concept, design, manufacturing, service and feedback."),
    ("icx", "Why Intelligence Center X matters", "Intelligence Center X connects engineering, operations and business data so people and AI agents can act on the same picture of the product and the plant."),
    ("services", "Services", "Consulting, implementation and Sustenance Support for PLM and digital engineering, from startup to enterprise."),
    ("digital-transformation", "Digital Transformation", "Product Data Maturity Model strategy and connected product data for digital transformation with ThinkInnov-NexGen."),
    ("products", "Products", "Siemens Designcenter NX, Solid Edge, Simcenter, Capital, Teamcenter, Tecnomatix and Mendix, with ThinkInnov-NexGen in Tokyo."),
    ("solutions", "Solutions", "CAD, CAM, CAE, PLM, ALM, digital twin, digital thread, manufacturing, Mendix, SAP and industrial cybersecurity."),
    ("industries", "Industries", "Industry PLM for automotive, aerospace, electronics, marine, consumer products, battery and industrial machinery."),
    ("behind-the-brand", "Behind the Brand", "ThinkInnov-NexGen is the 2026 Japan joint venture of ThinkInnov Solutions and NEX-GEN Corporation. The longer record belongs to the parent companies."),
    ("careers", "Careers", "Careers at ThinkInnov-NexGen in Japan. Specific openings will be announced soon. Share your interest with the joint venture."),
    ("events", "Upcoming Events", "Exhibitions, webinars and company events for ThinkInnov-NexGen. Upcoming events will be announced soon."),
    ("privacy", "Privacy notice", "How this website handles information you send to ThinkInnov Solution NEXGEN Technology KK."),
    ("accessibility", "Accessibility", "How to use the ThinkInnov-NexGen website with a keyboard, and how to tell us if a page is difficult to use."),
    ("sitemap", "Sitemap", "Pages on the ThinkInnov-NexGen website."),
]

HEAD = """  <title>{label}</title>
  <meta name="description" content="{description}">
  <link rel="canonical" href="{en}">
  <link rel="alternate" hreflang="en" href="{en}">
  <link rel="alternate" hreflang="ja" href="{ja}">
  <link rel="alternate" hreflang="x-default" href="{neutral}">
  <meta property="og:title" content="{label}">
  <meta property="og:description" content="{description}">
  <meta property="og:type" content="website">
  <meta property="og:url" content="{en}">"""

GENERIC = """  <title>ThinkInnov-NexGen</title>
  <meta name="description" content="ThinkInnov-NexGen provides PLM and digital engineering for Japanese enterprises.">
  <meta property="og:title" content="ThinkInnov-NexGen">
  <meta property="og:description" content="ThinkInnov-NexGen provides PLM and digital engineering for Japanese enterprises.">
  <meta property="og:type" content="website">"""


def render(template, key, title, description):
    label = f"{title} | ThinkInnov-NexGen"
    base = f"{ORIGIN}/{key}.html"
    block = HEAD.format(label=label, description=description, en=f"{base}?lang=en", ja=f"{base}?lang=ja", neutral=base)
    html = re.sub(
        r"  <title>.*?</title>\n  <meta name=\"description\" content=\"[^\"]*\">\n  <meta property=\"og:title\" content=\"[^\"]*\">\n  <meta property=\"og:description\" content=\"[^\"]*\">\n  <meta property=\"og:type\" content=\"website\">",
        block,
        template,
        count=1,
        flags=re.S,
    )
    if html == template:
        raise SystemExit(f"head pattern missed for {key}")
    html = html.replace("<body>", f'<body data-page-key="{key}">', 1)
    html = html.replace(
        '<meta name="twitter:title" content="ThinkInnov-NexGen">',
        f'<meta name="twitter:title" content="{label}">',
        1,
    )
    html = html.replace(
        '<meta name="twitter:description" content="ThinkInnov-NexGen provides PLM and digital engineering for Japanese enterprises.">',
        f'<meta name="twitter:description" content="{description}">',
        1,
    )
    return html


def main():
    template = (ROOT / "page.html").read_text(encoding="utf-8")
    if 'data-page-key="' in template:
        raise SystemExit("page.html template should stay without a page key")
    for key, title, description in PAGES:
        (ROOT / f"{key}.html").write_text(render(template, key, title, description), encoding="utf-8")
        print(key + ".html")


if __name__ == "__main__":
    main()

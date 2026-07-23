#!/usr/bin/env python3
"""
Fix incomplete/leaky titles in MDX frontmatter.

The scraper captured Webflow titles that ended mid-phrase (e.g. "Singapore's #1
SEO Agency for") because the original titles use animated rotating words.
This script:
  - Strips trailing prepositions/connectors (for, in, to, with, &...) from titles
  - Restores clean, complete titles derived from the slug for service pages
  - Ensures blog titles read as complete sentences
"""
import re
import json
from pathlib import Path

CONTENT = Path(__file__).resolve().parent.parent / "content"
FRONTMATTER_RE = re.compile(r"^---\n(.*?)\n---\n", re.DOTALL)

# Trailing words that indicate an incomplete title
TRAILING_TRIM = re.compile(
    r"\s+(for|in|to|with|and|or|the|a|an|&|of|at|on|from|by|—|-)$",
    re.IGNORECASE,
)

# Clean service titles mapped from slug (these are the proper, complete names)
SERVICE_TITLES = {
    "seo-agency-singapore": "SEO Agency Singapore",
    "ai-seo-agency-singapore": "AI SEO Agency Singapore",
    "digital-marketing-agency-singapore": "Digital Marketing Agency Singapore",
    "google-ads-marketing-agency-singapore": "Google Ads Marketing Agency Singapore",
    "programmatic-advertising-agency-singapore": "Programmatic Advertising Agency Singapore",
    "linkedin-marketing-agency-singapore": "LinkedIn Marketing Agency Singapore",
    "social-media-marketing-agency-singapore": "Social Media Marketing Agency Singapore",
    "data-analytics-agency-singapore": "Data Analytics Agency Singapore",
    "conversion-rate-optimisation-agency-singapore": "Conversion Rate Optimisation Agency Singapore",
    "shopify-ecommerce-marketing-agency-singapore": "Shopify & E-Commerce Marketing Agency Singapore",
    "content-marketing-agency-singapore": "Content Marketing Agency Singapore",
    "branding-communications-agency-singapore": "Branding & Communications Agency Singapore",
    "ai-development-consultancy-singapore": "AI Development & Consultancy Singapore",
    "digital-transformation-consultancy-singapore": "Digital Transformation Consultancy Singapore",
    "marketing-automation-agency-singapore": "Marketing Automation Agency Singapore",
    "saas-marketing-agency-singapore": "SaaS Marketing Agency Singapore",
    "tech-marketing-agency-singapore": "Tech Marketing Agency Singapore",
    "financial-services-fintech-marketing-agency-singapore": "Financial Services & Fintech Marketing Agency Singapore",
    "real-estate-marketing-agency-singapore": "Real Estate Marketing Agency Singapore",
    "b2b-marketing-agency-singapore": "B2B Marketing Agency Singapore",
    "luxury-marketing-agency-singapore": "Luxury Marketing Agency Singapore",
    "hotel-marketing-agency-singapore": "Hotel Marketing Agency Singapore",
    "destination-marketing-agency-singapore": "Destination Marketing Agency Singapore",
    "law-firm-marketing-agency-singapore": "Law Firm Marketing Agency Singapore",
    "retreat-digital-marketing-agency-singapore": "Retreat Digital Marketing Agency Singapore",
    "bali-digital-marketing-agency": "Bali Digital Marketing Agency",
}


def clean_title(title):
    """Strip trailing connectors; fix obvious truncations."""
    t = title.strip()
    # Remove trailing connector words (up to 2 rounds)
    for _ in range(3):
        new = TRAILING_TRIM.sub("", t).strip()
        if new == t:
            break
        t = new
    # Remove trailing em-dashes / colons
    t = re.sub(r"[\s—\-:]+$", "", t).strip()
    # Fix double spaces
    t = re.sub(r"\s{2,}", " ", t)
    return t


def process_service(path, slug):
    """Force-clean service titles from the known-good map."""
    text = path.read_text(encoding="utf-8")
    m = FRONTMATTER_RE.match(text)
    if not m:
        return False
    fm = m.group(1)
    body = text[m.end():]
    new_title = SERVICE_TITLES.get(slug)
    if not new_title:
        return False
    new_fm = re.sub(
        r'^title:.*$',
        f'title: {json.dumps(new_title)}',
        fm,
        count=1,
        flags=re.MULTILINE,
    )
    if new_fm != fm:
        path.write_text(f"---\n{new_fm}\n---\n{body}", encoding="utf-8")
        return True
    return False


def process_title_in_file(path):
    """Clean a leaky title in any MDX file."""
    text = path.read_text(encoding="utf-8")
    m = FRONTMATTER_RE.match(text)
    if not m:
        return False
    fm = m.group(1)
    body = text[m.end():]

    # Find the title line
    tm = re.search(r'^title:\s*(.+)$', fm, re.MULTILINE)
    if not tm:
        return False
    raw = tm.group(1)
    # Strip surrounding quotes if present
    val = raw
    was_quoted = False
    if (val.startswith('"') and val.endswith('"')) or (val.startswith("'") and val.endswith("'")):
        val = val[1:-1]
        was_quoted = True

    cleaned = clean_title(val)
    if cleaned == val:
        return False

    new_val = json.dumps(cleaned)
    new_fm = fm[:tm.start(1)] + new_val + fm[tm.end(1):]
    path.write_text(f"---\n{new_fm}\n---\n{body}", encoding="utf-8")
    return True


def main():
    svc_fixed = 0
    for f in (CONTENT / "services").glob("*.mdx"):
        if process_service(f, f.stem):
            svc_fixed += 1
    print(f"Service titles cleaned: {svc_fixed}")

    blog_fixed = 0
    for f in (CONTENT / "blog").glob("*.mdx"):
        if process_title_in_file(f):
            blog_fixed += 1
    print(f"Blog titles cleaned: {blog_fixed}")

    cs_fixed = 0
    for f in (CONTENT / "case-studies").glob("*.mdx"):
        if process_title_in_file(f):
            cs_fixed += 1
    print(f"Case-study titles cleaned: {cs_fixed}")


if __name__ == "__main__":
    main()

#!/usr/bin/env python3
"""
Convert scraped markdown files into structured MDX content files.

Reads:  _source/md/*.md   (160 scraped pages)
Writes: content/{blog,case-studies,services}/*.mdx
        + page data JSON for core pages
"""
import os
import re
import json
import glob
from pathlib import Path

SOURCE = Path(__file__).parent
MD_DIR = SOURCE / "md"
PROJECT_ROOT = SOURCE.parent
CONTENT_DIR = PROJECT_ROOT / "content"

BLOG_DIR = CONTENT_DIR / "blog"
CASE_STUDY_DIR = CONTENT_DIR / "case-studies"
SERVICE_DIR = CONTENT_DIR / "services"
CORE_DIR = CONTENT_DIR / "_core"  # raw markdown for core pages, used to build TSX

for d in [BLOG_DIR, CASE_STUDY_DIR, SERVICE_DIR, CORE_DIR]:
    d.mkdir(parents=True, exist_ok=True)


def parse_frontmatter(text):
    """Parse the YAML-ish frontmatter block the scraper wrote."""
    if not text.startswith("---"):
        return {}, text
    end = text.find("\n---", 3)
    if end == -1:
        return {}, text
    fm_text = text[3:end].strip()
    body = text[end + 4:].lstrip("\n")
    fm = {}
    for line in fm_text.split("\n"):
        if ": " in line:
            k, v = line.split(": ", 1)
            fm[k.strip()] = v.strip()
    return fm, body


def clean_body(body):
    """Light cleanup of scraped markdown body."""
    # Remove empty image-only lines that clutter (keep images)
    lines = body.split("\n")
    cleaned = []
    prev_blank = False
    for line in lines:
        is_blank = line.strip() == ""
        if is_blank and prev_blank:
            continue
        cleaned.append(line)
        prev_blank = is_blank
    text = "\n".join(cleaned).strip()

    # Collapse 4+ newlines to 2
    text = re.sub(r"\n{4,}", "\n\n\n", text)
    return text


def extract_excerpt(body, max_len=200):
    """Pull the first paragraph of meaningful text as an excerpt."""
    for line in body.split("\n"):
        line = line.strip()
        if len(line) > 60 and not line.startswith("#") and not line.startswith("!") and not line.startswith("["):
            return line[:max_len].rsplit(" ", 1)[0] + "…"
    return ""


def extract_first_image(body):
    """Find the first image URL in the body."""
    m = re.search(r"!\[[^\]]*\]\((https://[^)]+)\)", body)
    return m.group(1) if m else ""


def extract_title_from_body(body):
    """Find the first H1."""
    m = re.search(r"^#\s+(.+)$", body, re.MULTILINE)
    return m.group(1).strip() if m else None


def estimate_reading_time(text):
    words = len(text.split())
    return max(1, round(words / 200))


def process_blog(slug, fm, body):
    title = extract_title_from_body(body) or fm.get("title", slug)
    # Remove the H1 since we render title separately
    body_no_h1 = re.sub(r"^#\s+.+\n+", "", body, count=1)
    image = extract_first_image(body)
    excerpt = extract_excerpt(body_no_h1)
    reading_time = estimate_reading_time(body_no_h1)

    # Try to extract a date from the body (common patterns)
    date_match = re.search(
        r"\b(\d{1,2}\s+(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\s+\d{4})\b",
        body_no_h1, re.IGNORECASE)
    date = date_match.group(1) if date_match else ""

    # Categorize based on keywords in slug
    category = "Digital Marketing"
    cat_map = {
        "seo": "SEO", "ai-seo": "AI SEO", "google-ads": "Paid Media",
        "linkedin": "B2B", "b2b": "B2B Marketing", "saas": "SaaS",
        "social": "Social Media", "content": "Content Marketing",
        "conversion": "CRO", "analytics": "Analytics", "data": "Data & Analytics",
        "brand": "Branding", "ai-": "AI", "marketing-strategy": "Strategy",
        "cro": "CRO", "tiktok": "Social Media", "facebook": "Paid Media",
        "e-commerce": "E-Commerce", "hotel": "Industry",
    }
    for key, cat in cat_map.items():
        if key in slug:
            category = cat
            break

    fm_out = {
        "title": title,
        "description": fm.get("description", excerpt),
        "date": date,
        "category": category,
        "author": "Digital Squad",
        "image": image,
        "readingTime": str(reading_time),
        "excerpt": excerpt,
    }
    return fm_out, body_no_h1


def process_case_study(slug, fm, body):
    title = extract_title_from_body(body) or fm.get("title", slug)
    body_no_h1 = re.sub(r"^#\s+.+\n+", "", body, count=1)
    image = extract_first_image(body)
    excerpt = extract_excerpt(body_no_h1)

    # Nice display name from slug
    display = slug.replace("-", " ").title()
    # Special cases
    display_overrides = {
        "ai-rudder": "AI Rudder",
        "msa-safety": "MSA Safety",
        "narrative-so": "Narrative.so",
        "push-sg": "Push SG",
        "sandvik-coromant": "Sandvik Coromant",
        "linear-land-surveying": "Linear Land Surveying",
        "insurediy": "InsureDIY",
        "fonterra": "Fonterra",
        "prolink": "ProLink",
        "tally": "Tally",
        "unispace": "Unispace",
    }
    display = display_overrides.get(slug, display)

    fm_out = {
        "title": display,
        "description": fm.get("description", excerpt),
        "client": display,
        "category": "Case Study",
        "image": image,
        "excerpt": excerpt,
    }
    return fm_out, body_no_h1


def process_service(slug, fm, body):
    title = extract_title_from_body(body) or fm.get("title", slug)
    body_no_h1 = re.sub(r"^#\s+.+\n+", "", body, count=1)
    image = extract_first_image(body)
    excerpt = extract_excerpt(body_no_h1)

    # Map service slug to category
    cat_map = {
        "seo-agency": "Performance Marketing", "ai-seo": "Performance Marketing",
        "digital-marketing-agency": "Performance Marketing", "google-ads": "Performance Marketing",
        "programmatic": "Performance Marketing", "linkedin": "Performance Marketing",
        "social-media": "Performance Marketing",
        "data-analytics": "Strategy & Intelligence", "conversion-rate": "Strategy & Intelligence",
        "shopify": "Strategy & Intelligence", "content-marketing": "Strategy & Intelligence",
        "branding": "Strategy & Intelligence", "ai-development": "Strategy & Intelligence",
        "digital-transformation": "Strategy & Intelligence", "marketing-automation": "Strategy & Intelligence",
        "saas": "Industry Marketing", "tech-marketing": "Industry Marketing",
        "financial": "Industry Marketing", "real-estate": "Industry Marketing",
        "b2b": "Industry Marketing", "luxury": "Industry Marketing",
        "hotel": "Industry Marketing", "destination": "Industry Marketing",
        "law-firm": "Industry Marketing", "retreat": "Industry Marketing",
        "bali": "Industry Marketing",
    }
    category = "Services"
    for key, cat in cat_map.items():
        if key in slug:
            category = cat
            break

    fm_out = {
        "title": title,
        "description": fm.get("description", excerpt),
        "category": category,
        "image": image,
        "excerpt": excerpt,
    }
    return fm_out, body_no_h1


def write_mdx(path_out, fm, body):
    """Write a content file with YAML frontmatter + body."""
    fm_lines = ["---"]
    for k, v in fm.items():
        if isinstance(v, str) and ("\n" in v or '"' in v):
            v = json.dumps(v)
        fm_lines.append(f"{k}: {v}")
    fm_lines.append("---\n")
    with open(path_out, "w", encoding="utf-8") as f:
        f.write("\n".join(fm_lines) + "\n" + clean_body(body) + "\n")


def main():
    files = sorted(MD_DIR.glob("*.md"))
    stats = {"blog": 0, "case-study": 0, "service": 0, "core": 0}

    for f in files:
        slug = f.stem  # e.g. blog__slug or services__slug
        text = f.read_text(encoding="utf-8")
        fm, body = parse_frontmatter(text)
        category = fm.get("category", "core")
        body = clean_body(body)

        if category == "blog":
            slug_clean = slug.replace("blog__", "")
            fm_out, body_out = process_blog(slug_clean, fm, body)
            write_mdx(BLOG_DIR / f"{slug_clean}.mdx", fm_out, body_out)
            stats["blog"] += 1
        elif category == "case-study":
            slug_clean = slug.replace("case-studies__", "")
            fm_out, body_out = process_case_study(slug_clean, fm, body)
            write_mdx(CASE_STUDY_DIR / f"{slug_clean}.mdx", fm_out, body_out)
            stats["case-study"] += 1
        elif category == "service":
            slug_clean = slug.replace("services__", "")
            fm_out, body_out = process_service(slug_clean, fm, body)
            write_mdx(SERVICE_DIR / f"{slug_clean}.mdx", fm_out, body_out)
            stats["service"] += 1
        else:
            # Core page — store raw for now
            write_mdx(CORE_DIR / f"{slug}.mdx", {
                "title": fm.get("title", slug),
                "description": fm.get("description", ""),
            }, body)
            stats["core"] += 1

    print("=== Conversion complete ===")
    for k, v in stats.items():
        print(f"  {k:12s}: {v}")
    print(f"  total: {sum(stats.values())}")


if __name__ == "__main__":
    main()

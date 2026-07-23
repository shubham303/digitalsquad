#!/usr/bin/env python3
"""
Clean up MDX content files:
  - Remove duplicate title/category/date lines that the scraper leaked into the body
  - Fix truncated image URLs (missing closing paren)
  - Remove Webflow zero-width-space artifacts (‍)
  - Strip leading duplicate metadata block
"""
import re
import glob
from pathlib import Path

CONTENT = Path(__file__).resolve().parent.parent / "content"


def fix_image_urls(text):
    """Fix image markdown where the URL got truncated (missing closing paren)."""
    def fixer(m):
        alt = m.group(1)
        url = m.group(2)
        # If URL contains an unescaped opening paren without matching close, add it
        open_parens = url.count("(")
        close_parens = url.count(")")
        if open_parens > close_parens:
            url += ")" * (open_parens - close_parens)
        return f"![{alt}]({url})"

    return re.sub(r"!\[([^\]]*)\]\(([^)]+)\)", fixer, text)


def clean_body(body):
    # Remove zero-width spaces and other Webflow artifacts
    body = body.replace("\u200d", "")  # zero-width joiner
    body = body.replace("\u00a0", " ")  # non-breaking space -> normal

    # Remove lines that are ONLY zero-width chars / whitespace artifacts
    body = re.sub(r"^[\s\u200d]*$", "", body, flags=re.MULTILINE)

    # The scraper often leaked a metadata block at the top of the body:
    #   Category
    #
    #   Date
    #
    #   # Title
    # Strip up to the first real H1 if preceded by short metadata-ish lines
    lines = body.split("\n")
    cleaned = []
    skip_leading_meta = True
    found_h1 = False
    for line in lines:
        stripped = line.strip()
        is_h1 = stripped.startswith("# ") and not stripped.startswith("## ")

        if skip_leading_meta and not found_h1:
            # Skip short lines that look like leaked category/date/author metadata
            # until we hit the H1 or a real paragraph
            if is_h1:
                found_h1 = True
                skip_leading_meta = False
                # Drop the H1 entirely (title rendered separately)
                continue
            # Heuristic: metadata lines are short (<40 chars), no punctuation,
            # and look like "Category Name" or "January 8, 2024"
            looks_like_date = bool(re.match(
                r"^\d{1,2}\s+(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\s+\d{4}$",
                stripped, re.I))
            looks_like_category = (
                0 < len(stripped) < 40
                and not any(c in stripped for c in ".;:!?")
                and stripped not in ["", "-"]
                and not stripped.startswith("!")
                and not stripped.startswith("[")
            )
            if looks_like_date or looks_like_category:
                continue
            # If it's a real content paragraph, stop skipping
            if len(stripped) > 40 or any(c in stripped for c in ".;:!?"):
                skip_leading_meta = False

        cleaned.append(line)

    body = "\n".join(cleaned)

    # Remove the H1 if it survived (we render the title from frontmatter)
    body = re.sub(r"^#\s+.+\n+", "", body, count=1)

    # Fix images
    body = fix_image_urls(body)

    # Collapse excessive blank lines
    body = re.sub(r"\n{4,}", "\n\n\n", body)
    return body.strip() + "\n"


def process_file(path):
    text = path.read_text(encoding="utf-8")
    if not text.startswith("---"):
        return
    end = text.find("\n---", 3)
    if end == -1:
        return
    fm = text[3:end]
    body = text[end + 4:]

    # Also clean up the description/excerpt fields if truncated
    # (leave them; they're fine for SEO)

    new_body = clean_body(body)
    path.write_text(f"---{fm}\n---\n\n{new_body}", encoding="utf-8")


def main():
    count = 0
    for sub in ["blog", "case-studies", "services"]:
        d = CONTENT / sub
        if not d.exists():
            continue
        for f in sorted(d.glob("*.mdx")):
            process_file(f)
            count += 1
    print(f"Cleaned {count} MDX files")


if __name__ == "__main__":
    main()

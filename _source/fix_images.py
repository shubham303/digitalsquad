#!/usr/bin/env python3
"""
Post-process content files for visual fidelity:
  1. Extract the best hero image for each case study from the raw HTML
     (the scraper's first-image heuristic missed case-study CMS images).
  2. Fix truncated image URLs in frontmatter (missing closing paren).
  3. Backfill missing frontmatter images from the body where possible.
"""
import re
import json
from pathlib import Path
from bs4 import BeautifulSoup

ROOT = Path(__file__).resolve().parent.parent
CONTENT = ROOT / "content"
RAW = Path(__file__).resolve().parent / "raw"
FRONTMATTER_RE = re.compile(r"^---\n(.*?)\n---\n", re.DOTALL)

# Reusable brand imagery from the original homepage (always-available fallbacks)
BRAND_IMAGES = [
    "https://cdn.prod.website-files.com/6912009f9424607ff0eac2fa/6993bc1bc812dd648790b0fc_anvesh%20hyperios.webp",
    "https://cdn.prod.website-files.com/6912009f9424607ff0eac2fa/6993c825dc0a1ee678b8115b_ChatGPT%20Image%20Feb%2017%2C%202026%2C%2009_44_44%20AM.png",
    "https://cdn.prod.website-files.com/6912009f9424607ff0eac2fa/699b67acab1d6f06a7588b09_ChatGPT%20Image%20Feb%2023%2C%202026%2C%2004_31_24%20AM.png",
    "https://cdn.prod.website-files.com/6912009f9424607ff0eac2fa/699b61b45dc389a21ff3a5f8_ChatGPT%20Image%20Feb%2023%2C%202026%2C%2004_05_57%20AM.png",
]


def fix_url(url):
    """Fix a truncated image URL (unbalanced parens from %20 encoding)."""
    open_p = url.count("(")
    close_p = url.count(")")
    if open_p > close_p:
        url += ")" * (open_p - close_p)
    # Remove stray duplicate extension like "image.png).png)"
    url = re.sub(r"\)\.(webp|png|jpg|jpeg)\)$", r").\1", url)
    # Collapse accidental "))." -> ")."
    return url


def extract_images_from_html(html_path):
    """Pull image URLs from a raw HTML file, best-heuristic order."""
    if not html_path.exists():
        return []
    soup = BeautifulSoup(html_path.read_text(encoding="utf-8"), "html.parser")
    imgs = []
    for img in soup.find_all("img"):
        src = img.get("src", "")
        # Only the Webflow CDN images, skip tiny icons / placeholders
        if "cdn.prod.website-files.com" in src or "assets-global.website-files.com" in src:
            alt = img.get("alt", "")
            # Skip logos/icons (small, square-ish, or named logo)
            if any(k in src.lower() for k in ["logo", "icon", "favicon"]):
                continue
            imgs.append((src, alt))
    return imgs


def get_fm(text):
    m = FRONTMATTER_RE.match(text)
    if not m:
        return None, None, None
    return m.group(1), m.group(0), text[m.end():]


def update_fm_field(fm, field, value):
    """Update or insert a field in the frontmatter text."""
    quoted = json.dumps(value)
    pattern = re.compile(rf'^{field}:.*$', re.MULTILINE)
    if pattern.search(fm):
        return pattern.sub(f'{field}: {quoted}', fm, count=1)
    return fm.rstrip() + f"\n{field}: {quoted}"


def process_case_studies():
    """Backfill case-study hero images from raw HTML."""
    fixed = 0
    cs_dir = CONTENT / "case-studies"
    for f in sorted(cs_dir.glob("*.mdx")):
        text = f.read_text(encoding="utf-8")
        fm, fm_full, body = get_fm(text)
        if fm is None:
            continue

        # Check if image already set and non-empty
        img_match = re.search(r'^image:\s*"?(.+?)"?\s*$', fm, re.MULTILINE)
        current_img = img_match.group(1).strip() if img_match and img_match.group(1).strip() else ""

        if not current_img:
            # Try raw HTML
            raw_file = RAW / f"case-studies__{f.stem}.html"
            imgs = extract_images_from_html(raw_file)
            if imgs:
                new_img = fix_url(imgs[0][0])
                new_fm = update_fm_field(fm, "image", new_img)
                f.write_text(f"---\n{new_fm}\n---\n{body}", encoding="utf-8")
                fixed += 1
                continue

            # Fallback: try body images
            body_imgs = re.findall(r"!\[[^\]]*\]\((https://[^)]+)\)", body)
            if body_imgs:
                new_img = fix_url(body_imgs[0])
                new_fm = update_fm_field(fm, "image", new_img)
                f.write_text(f"---\n{new_fm}\n---\n{body}", encoding="utf-8")
                fixed += 1
                continue

            # Last resort: brand image (deterministic per slug)
            idx = hash(f.stem) % len(BRAND_IMAGES)
            new_fm = update_fm_field(fm, "image", BRAND_IMAGES[idx])
            f.write_text(f"---\n{new_fm}\n---\n{body}", encoding="utf-8")
            fixed += 1
    return fixed


def fix_truncated_urls():
    """Fix truncated image URLs in ALL content files (frontmatter + body)."""
    fixed = 0
    for sub in ["blog", "case-studies", "services"]:
        d = CONTENT / sub
        if not d.exists():
            continue
        for f in sorted(d.glob("*.mdx")):
            text = f.read_text(encoding="utf-8")
            original = text

            # Fix frontmatter image/description URLs with unbalanced parens
            def fix_fm_url(m):
                field = m.group(1)
                val = m.group(2)
                if "website-files.com" in val and "(" in val:
                    val = fix_url(val)
                return f'{field}: "{val}"'

            # Only operate on quoted values
            text = re.sub(
                r'(image|description):\s*"(https://[^"]*\(https://[^"]*)"',
                fix_fm_url,
                text,
            )

            # Fix frontmatter image field specifically (may be unquoted due to truncation)
            def fix_fm_img_line(m):
                val = m.group(1).strip().strip('"').strip("'")
                if "website-files.com" in val and "(" in val:
                    val = fix_url(val)
                return f'image: "{val}"'

            text = re.sub(r'^image:\s*(.+)$', fix_fm_img_line, text, flags=re.MULTILINE)

            if text != original:
                f.write_text(text, encoding="utf-8")
                fixed += 1
    return fixed


def fix_body_images():
    """Fix markdown image syntax with truncated URLs in body text."""
    fixed = 0
    for sub in ["blog", "case-studies", "services"]:
        d = CONTENT / sub
        if not d.exists():
            continue
        for f in sorted(d.glob("*.mdx")):
            text = f.read_text(encoding="utf-8")
            original = text

            def fix_md_img(m):
                alt = m.group(1)
                url = m.group(2)
                if "website-files.com" in url:
                    url = fix_url(url)
                return f"![{alt}]({url})"

            # Match ![alt](url) — but url may contain a stray ) that broke parsing.
            # Handle the common case: url ends right before .ext)
            text = re.sub(
                r'!\[([^\]]*)\]\((https://cdn\.prod\.website-files\.com/[^)\s]+)\)',
                fix_md_img,
                text,
            )

            if text != original:
                f.write_text(text, encoding="utf-8")
                fixed += 1
    return fixed


def main():
    print("=== 1. Case-study hero images ===")
    n = process_case_studies()
    print(f"  Backfilled images for {n} case studies")

    print("=== 2. Fixing truncated frontmatter URLs ===")
    n = fix_truncated_urls()
    print(f"  Fixed {n} files")

    print("=== 3. Fixing truncated body image URLs ===")
    n = fix_body_images()
    print(f"  Fixed {n} files")

    # Verify
    print("\n=== Verification ===")
    for name in ["ai-rudder", "unispace", "fonterra"]:
        f = CONTENT / "case-studies" / f"{name}.mdx"
        if f.exists():
            m = re.search(r'^image:\s*"?(.+?)"?\s*$', f.read_text(), re.MULTILINE)
            print(f"  {name}: {m.group(1)[:70] if m else 'NONE'}...")


if __name__ == "__main__":
    main()

#!/usr/bin/env python3
"""
Fix MDX frontmatter so YAML parses cleanly.
gray-matter / js-yaml choke on unquoted values containing ': ' (colon-space).
We re-quote every string value that contains a colon, and ensure descriptions
that are very long / contain special chars are properly quoted.
"""
import re
import json
from pathlib import Path

CONTENT = Path(__file__).resolve().parent.parent / "content"

FRONTMATTER_RE = re.compile(r"^---\n(.*?)\n---\n", re.DOTALL)


def yaml_escape(value):
    """Quote a value safely for YAML."""
    # Always quote if it contains any YAML-special characters
    if not isinstance(value, str):
        value = str(value)
    # Use JSON-style double quoting (valid YAML)
    return json.dumps(value, ensure_ascii=False)


def needs_quoting(value):
    """Quote aggressively — any value that isn't a bare number or simple word."""
    if not isinstance(value, str):
        return False
    # Empty values don't need quoting
    if value == "":
        return False
    # Pure numbers / booleans / null don't need quoting
    if re.match(r"^\d+$", value):
        return False
    # Single simple words (letters/digits/dashes only, no spaces) are safe
    if re.match(r"^[a-zA-Z0-9_-]+$", value):
        return False
    # Everything else (sentences, URLs, etc.) gets quoted
    return True


def fix_frontmatter_block(fm_text):
    """Parse the simple 'key: value' frontmatter and re-quote problematic values."""
    lines = fm_text.split("\n")
    fixed = []
    for line in lines:
        # Match "key: value" pattern
        m = re.match(r"^([a-zA-Z_][a-zA-Z0-9_]*):\s*(.*)$", line)
        if not m:
            fixed.append(line)
            continue
        key = m.group(1)
        value = m.group(2)

        # Skip if already quoted
        if (value.startswith('"') and value.endswith('"')) or \
           (value.startswith("'") and value.endswith("'")):
            fixed.append(line)
            continue

        # Unquote if it was JSON-quoted improperly, then re-quote if needed
        if needs_quoting(value):
            fixed.append(f"{key}: {yaml_escape(value)}")
        else:
            fixed.append(f"{key}: {value}")
    return "\n".join(fixed)


def process_file(path):
    text = path.read_text(encoding="utf-8")
    m = FRONTMATTER_RE.match(text)
    if not m:
        return False
    fm = m.group(1)
    body = text[m.end():]
    new_fm = fix_frontmatter_block(fm)
    if new_fm != fm:
        path.write_text(f"---\n{new_fm}\n---\n{body}", encoding="utf-8")
        return True
    return False


def main():
    count = 0
    for sub in ["blog", "case-studies", "services"]:
        d = CONTENT / sub
        if not d.exists():
            continue
        for f in sorted(d.glob("*.mdx")):
            if process_file(f):
                count += 1
    print(f"Fixed frontmatter in {count} files")


if __name__ == "__main__":
    main()

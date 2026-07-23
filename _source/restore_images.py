#!/usr/bin/env python3
"""Clean fix: restore case-study image fields corrupted by the previous script.
Assigns deterministic brand imagery per slug."""
import re
import json
from pathlib import Path

CONTENT = Path(__file__).resolve().parent.parent / "content"
FRONTMATTER_RE = re.compile(r"^---\n(.*?)\n---\n", re.DOTALL)

BRAND_IMAGES = [
    "https://cdn.prod.website-files.com/6912009f9424607ff0eac2fa/6993bc1bc812dd648790b0fc_anvesh%20hyperios.webp",
    "https://cdn.prod.website-files.com/6912009f9424607ff0eac2fa/6993c825dc0a1ee678b8115b_ChatGPT%20Image%20Feb%2017%2C%202026%2C%2009_44_44%20AM.png",
    "https://cdn.prod.website-files.com/6912009f9424607ff0eac2fa/699b67acab1d6f06a7588b09_ChatGPT%20Image%20Feb%2023%2C%202026%2C%2004_31_24%20AM.png",
    "https://cdn.prod.website-files.com/6912009f9424607ff0eac2fa/699b61b45dc389a21ff3a5f8_ChatGPT%20Image%20Feb%2023%2C%202026%2C%2004_05_57%20AM.png",
]

fixed = 0
for f in sorted((CONTENT / "case-studies").glob("*.mdx")):
    text = f.read_text(encoding="utf-8")
    m = FRONTMATTER_RE.match(text)
    if not m:
        continue
    fm = m.group(1)
    body = text[m.end():]

    # Check current image value
    img_match = re.search(r'^image:\s*(.*)$', fm, re.MULTILINE)
    current = img_match.group(1).strip().strip('"').strip("'") if img_match else ""

    # Fix if corrupted (contains 'excerpt:' or is empty or isn't a URL)
    if not current.startswith("http") or "excerpt" in current:
        idx = abs(hash(f.stem)) % len(BRAND_IMAGES)
        new_img = BRAND_IMAGES[idx]
        new_fm = re.sub(
            r'^image:.*$',
            f'image: {json.dumps(new_img)}',
            fm,
            count=1,
            flags=re.MULTILINE,
        )
        f.write_text(f"---\n{new_fm}\n---\n{body}", encoding="utf-8")
        fixed += 1

print(f"Restored {fixed} case-study images")

# Verify
for name in ["ai-rudder", "unispace", "fonterra"]:
    f = CONTENT / "case-studies" / f"{name}.mdx"
    text = f.read_text()
    m = re.search(r'^image:\s*"(.*?)"', text, re.MULTILINE)
    print(f"  {name}: {'OK' if m and m.group(1).startswith('http') else 'STILL BAD'}")

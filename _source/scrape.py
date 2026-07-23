#!/usr/bin/env python3
"""
Scrape all digitalsquad.com.sg pages from the sitemap.
Saves raw HTML + extracted markdown for each page.
"""
import os
import re
import json
import time
import concurrent.futures
import requests
from bs4 import BeautifulSoup
from urllib.parse import urlparse
from markdownify import markdownify as md

BASE = "https://digitalsquad.com.sg"
OUT = os.path.dirname(os.path.abspath(__file__))
RAW_DIR = os.path.join(OUT, "raw")
MD_DIR = os.path.join(OUT, "md")

os.makedirs(RAW_DIR, exist_ok=True)
os.makedirs(MD_DIR, exist_ok=True)

HEADERS = {
    "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
    "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
}


def url_to_slug(url):
    """Convert URL to a safe file slug preserving the path structure."""
    path = urlparse(url).path.strip("/")
    if not path:
        return "home"
    return path.replace("/", "__")


def categorize(url):
    path = urlparse(url).path.strip("/")
    if not path:
        return "core"
    if path == "home":
        return "core"
    if path.startswith("blog/"):
        return "blog"
    if path.startswith("services/") and path != "services":
        return "service"
    if path.startswith("case-studies/") and path != "case-studies":
        return "case-study"
    return "core"


def fetch(url):
    """Fetch a single URL, save raw HTML and markdown."""
    slug = url_to_slug(url)
    category = categorize(url)
    raw_path = os.path.join(RAW_DIR, f"{slug}.html")
    md_path = os.path.join(MD_DIR, f"{slug}.md")

    if os.path.exists(md_path) and os.path.getsize(md_path) > 500:
        return (url, "skip", slug)

    try:
        resp = requests.get(url, headers=HEADERS, timeout=45)
        resp.raise_for_status()
        html = resp.text
    except Exception as e:
        return (url, f"error: {e}", slug)

    with open(raw_path, "w", encoding="utf-8") as f:
        f.write(html)

    soup = BeautifulSoup(html, "html.parser")

    # Extract metadata
    meta = {}
    title_tag = soup.find("title")
    meta["title"] = title_tag.get_text(strip=True) if title_tag else ""
    desc = soup.find("meta", attrs={"name": "description"})
    meta["description"] = desc.get("content", "") if desc else ""

    # Extract main content - try common Webflow/WordPress content wrappers
    content = None
    for selector in ["main", "article", ".page-content", "#content", ".entry-content", ".w-container"]:
        content = soup.select_one(selector)
        if content and len(content.get_text(strip=True)) > 200:
            break
    if content is None:
        content = soup.body or soup

    # Remove script/style/nav/footer to clean up
    for tag in content.find_all(["script", "style", "noscript", "nav", "footer", "header", "iframe"]):
        tag.decompose()

    markdown = md(str(content), heading_style="ATX", bullets="-")

    # Prepend metadata
    header = f"""---
source_url: {url}
category: {category}
title: {meta['title']}
description: {meta['description']}
---

"""
    with open(md_path, "w", encoding="utf-8") as f:
        f.write(header + markdown)

    return (url, "ok", slug)


def main():
    with open(os.path.join(OUT, "all_urls.txt")) as f:
        urls = [line.strip() for line in f if line.strip()]

    print(f"Total URLs to scrape: {len(urls)}")
    results = {"ok": 0, "skip": 0, "error": []}

    # Thread pool for speed (these are static pages)
    with concurrent.futures.ThreadPoolExecutor(max_workers=6) as ex:
        future_to_url = {ex.submit(fetch, url): url for url in urls}
        for i, future in enumerate(concurrent.futures.as_completed(future_to_url), 1):
            url, status, slug = future.result()
            if status == "ok":
                results["ok"] += 1
            elif status == "skip":
                results["skip"] += 1
            else:
                results["error"].append((url, status))
            if i % 20 == 0 or i == len(urls):
                print(f"  [{i}/{len(urls)}] ok={results['ok']} skip={results['skip']} err={len(results['error'])}")

    print(f"\nDone. ok={results['ok']} skip={results['skip']} errors={len(results['error'])}")
    for url, err in results["error"]:
        print(f"  ERROR: {url} -> {err}")


if __name__ == "__main__":
    main()

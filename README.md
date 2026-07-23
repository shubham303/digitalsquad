# Digital Squad — Next.js Migration

A faithful page-by-page rebuild of [digitalsquad.com.sg](https://digitalsquad.com.sg), migrated from Webflow to **Next.js 15** (App Router) + **Tailwind CSS**, deployed on **Vercel**.

Singapore's leading digital marketing & AI agency site — **165 static pages** covering 12 core/hub pages, 26 service pages, 11 case studies, and 111 blog articles.

---

## Tech stack

| Layer        | Choice                                              |
| ------------ | --------------------------------------------------- |
| Framework    | Next.js 15 (App Router, static export/SSG)          |
| Language     | TypeScript                                          |
| Styling      | Tailwind CSS (design tokens matched to Webflow)     |
| Content      | MDX/Markdown files + frontmatter (gray-matter)      |
| Markdown     | remark + remark-html for server rendering           |
| Fonts        | IBM Plex Sans / Serif / Mono (next/font)            |
| Icons        | lucide-react                                        |
| Deployment   | Vercel (Singapore region)                           |

---

## Project structure

```
digitalsquad/
├── src/
│   ├── app/                    # App Router pages
│   │   ├── page.tsx            # Homepage
│   │   ├── about/              # About
│   │   ├── services/           # Services hub + [slug] detail route
│   │   ├── case-studies/       # Case-studies hub + [slug] detail route
│   │   ├── blog/[slug]/        # Blog post detail route
│   │   ├── blogs/              # Blog listing (filterable)
│   │   ├── industries/         # Industries hub
│   │   ├── contact-us/         # Contact + form
│   │   ├── book-a-call/        # Booking CTA
│   │   ├── new-zealand/        # Regional page
│   │   ├── indonesia/          # Regional page
│   │   ├── privacy-policy/     # Legal
│   │   ├── terms-of-service/   # Legal
│   │   ├── sitemap.ts          # Dynamic sitemap.xml
│   │   ├── robots.ts           # robots.txt
│   │   └── layout.tsx          # Root layout (fonts, nav, footer)
│   ├── components/             # Reusable UI
│   │   ├── layout/             # Header (mega-menu), Footer
│   │   ├── ui/                 # SectionHeading, CTABand, ArticleCard
│   │   ├── home/               # RotatingHero
│   │   ├── blog/               # BlogGrid (client filter)
│   │   └── mdx/                # MDXRemote (remark renderer)
│   └── lib/                    # content.ts, site.ts (nav config), utils.ts
├── content/                    # All page content as MDX
│   ├── blog/                   # 111 articles
│   ├── case-studies/           # 11 case studies
│   └── services/               # 26 service pages
├── _source/                    # Scrape scripts + reference (not deployed)
└── vercel.json
```

---

## Local development

```bash
npm install
npm run dev      # http://localhost:3000
```

Build & preview production:

```bash
npm run build
npm run start
```

---

## Managing content

All blog posts, case studies, and service pages live as `.mdx` files under `content/`. Each has YAML frontmatter:

```yaml
---
title: "Your Article Title"
description: "Meta description for SEO."
date: "January 8, 2024"
category: "SEO"
author: "Digital Squad"
image: "https://cdn.prod.website-files.com/.../image.png"
readingTime: "4"
excerpt: "Short summary for cards."
---

Your markdown body here...
```

- **Add a blog post** → create `content/blog/my-post-slug.mdx` → live at `/blog/my-post-slug`
- **Add a case study** → create `content/case-studies/my-client.mdx` → live at `/case-studies/my-client`
- **Add a service** → create `content/services/my-service.mdx` → live at `/services/my-service`

The dynamic routes auto-discover files; no code changes needed.

---

## Deploy to Vercel

This repo is configured for one-click Vercel deployment.

### Option A — Vercel CLI (recommended)

```bash
npm i -g vercel      # if not installed
vercel               # preview deploy (follow prompts once)
vercel --prod        # production deploy
```

### Option B — GitHub integration

1. Go to [vercel.com/new](https://vercel.com/new)
2. Import the repo `shubham303/digitalsquad`
3. Vercel auto-detects Next.js — just click **Deploy**

### Domain

After deploying, add the custom domain (`digitalsquad.com.sg`) in **Vercel → Project → Settings → Domains** and update DNS nameservers / records at the registrar to point to Vercel.

`vercel.json` pins the deployment to the **Singapore region** (`sin1`) for lowest APAC latency and sets security headers.

---

## Notes on the migration

- **Design fidelity:** Colors, typography (IBM Plex family), spacing, and layout patterns are matched to the original Webflow build. The signature editorial-italic emphasis and red accent are preserved.
- **Images:** Reference the original Webflow CDN (`cdn.prod.website-files.com`) directly via `next/image` remote patterns — no re-hosting required.
- **Content:** All 160 sitemap pages were scraped and converted to structured MDX with frontmatter.
- **SEO:** Per-page metadata, dynamic `sitemap.xml`, `robots.txt`, Open Graph, and a manifest are all in place.

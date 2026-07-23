import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'

/**
 * Content loading utilities — read MDX/MD files with frontmatter from /content.
 * Used by blog, case-study, and service routes.
 */

const CONTENT_DIR = path.join(process.cwd(), 'content')

export interface ContentMeta {
  slug: string
  title: string
  description: string
  date?: string
  category?: string
  tags?: string[]
  author?: string
  image?: string
  readingTime?: string
  excerpt?: string
  [key: string]: unknown
}

export interface ContentItem extends ContentMeta {
  content: string
}

/** List all content items in a directory (e.g. content/blog). */
export function listContent(dir: 'blog' | 'case-studies' | 'services'): ContentMeta[] {
  const fullPath = path.join(CONTENT_DIR, dir)
  if (!fs.existsSync(fullPath)) return []

  const files = fs.readdirSync(fullPath).filter((f) => /\.(mdx?|md)$/.test(f))

  const items = files.map((file) => {
    const slug = file.replace(/\.mdx?$/, '')
    const raw = fs.readFileSync(path.join(fullPath, file), 'utf-8')
    const { data } = matter(raw)
    return {
      slug,
      title: (data.title as string) || slugToTitle(slug),
      description: (data.description as string) || '',
      date: (data.date as string) || '',
      category: (data.category as string) || '',
      tags: (data.tags as string[]) || [],
      author: (data.author as string) || 'Digital Squad',
      image: (data.image as string) || '',
      readingTime: (data.readingTime as string) || estimateReadingTime(String(data.excerpt || '') + (data.body || '')),
      excerpt: (data.excerpt as string) || '',
    }
  })

  // Sort by date desc (articles) — services/case-studies alphabetical fallback
  return items.sort((a, b) => {
    if (dir === 'blog' && a.date && b.date) {
      return new Date(b.date).getTime() - new Date(a.date).getTime()
    }
    return a.title.localeCompare(b.title)
  })
}

/** Get a single content item by slug, including its raw MDX body. */
export function getContent(
  dir: 'blog' | 'case-studies' | 'services',
  slug: string,
): ContentItem | null {
  const fullPath = path.join(CONTENT_DIR, dir)
  if (!fs.existsSync(fullPath)) return null

  // Try .mdx then .md
  for (const ext of ['.mdx', '.md']) {
    const file = path.join(fullPath, `${slug}${ext}`)
    if (fs.existsSync(file)) {
      const raw = fs.readFileSync(file, 'utf-8')
      const { data, content } = matter(raw)
      return {
        slug,
        title: (data.title as string) || slugToTitle(slug),
        description: (data.description as string) || '',
        date: (data.date as string) || '',
        category: (data.category as string) || '',
        tags: (data.tags as string[]) || [],
        author: (data.author as string) || 'Digital Squad',
        image: (data.image as string) || '',
        readingTime: (data.readingTime as string) || estimateReadingTime(content),
        excerpt: (data.excerpt as string) || '',
        content,
      }
    }
  }
  return null
}

/** Get all content slugs in a directory. */
export function getAllSlugs(dir: 'blog' | 'case-studies' | 'services'): string[] {
  const fullPath = path.join(CONTENT_DIR, dir)
  if (!fs.existsSync(fullPath)) return []
  return fs
    .readdirSync(fullPath)
    .filter((f) => /\.(mdx?|md)$/.test(f))
    .map((f) => f.replace(/\.mdx?$/, ''))
}

function slugToTitle(slug: string): string {
  return slug
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ')
}

function estimateReadingTime(text: string): string {
  const words = text.trim().split(/\s+/).length
  return String(Math.max(1, Math.round(words / 200)))
}

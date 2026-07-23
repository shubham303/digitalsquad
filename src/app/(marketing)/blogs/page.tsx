import { CTABand } from '@/components/ui/CTABand'
import { BlogGrid } from '@/components/blog/BlogGrid'
import { listContent } from '@/lib/content'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Insights & Articles',
  description:
    'Strategic thinking, playbooks and analysis on digital marketing, SEO, AI, B2B growth and more — from the Digital Squad team.',
}

export default function BlogPage() {
  const posts = listContent('blog')
  const categories: string[] = Array.from(
    new Set(posts.map((p) => p.category).filter((c): c is string => Boolean(c))),
  )

  return (
    <>
      <section className="pt-16 sm:pt-20 lg:pt-28">
        <div className="container-site">
          <p className="eyebrow mb-6"><span className="text-red">●</span> Resources</p>
          <h1 className="max-w-4xl font-serif text-hero font-semibold tracking-tight text-ink text-balance">
            Insights &amp; <span className="editorial-italic text-red">articles</span>.
          </h1>
          <p className="mt-8 max-w-2xl text-lead text-ink/70 text-pretty">
            Strategic thinking, playbooks and analysis on digital marketing, SEO, AI and B2B growth — built from 18 years in the trenches.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-site">
          <BlogGrid posts={posts} categories={categories} />
        </div>
      </section>

      <CTABand />
    </>
  )
}

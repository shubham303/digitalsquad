'use client'

import { useState, useMemo } from 'react'
import { ArticleCard } from '@/components/ui/ArticleCard'
import type { ContentMeta } from '@/lib/content'
import { cn } from '@/lib/utils'

export function BlogGrid({
  posts,
  categories,
}: {
  posts: ContentMeta[]
  categories: string[]
}) {
  const [active, setActive] = useState<string>('All')
  const [query, setQuery] = useState('')

  const allCats = useMemo(() => ['All', ...categories], [categories])

  const filtered = useMemo(() => {
    return posts.filter((p) => {
      const matchesCat = active === 'All' || p.category === active
      const matchesQuery =
        query === '' ||
        p.title.toLowerCase().includes(query.toLowerCase()) ||
        p.excerpt?.toLowerCase().includes(query.toLowerCase())
      return matchesCat && matchesQuery
    })
  }, [posts, active, query])

  return (
    <>
      {/* Controls */}
      <div className="mb-10 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          {allCats.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={cn(
                'rounded-full px-4 py-2 text-body-sm font-medium transition-colors',
                active === cat
                  ? 'bg-red text-cream-100'
                  : 'border border-ink/12 text-ink/70 hover:border-ink hover:text-ink',
              )}
            >
              {cat}
            </button>
          ))}
        </div>
        <input
          type="search"
          placeholder="Search articles…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full rounded-full border border-ink/12 bg-cream-100 px-5 py-2.5 text-body-sm text-ink outline-none transition-colors placeholder:text-ink/40 focus:border-red lg:w-72"
        />
      </div>

      {/* Grid */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((post) => (
            <ArticleCard
              key={post.slug}
              href={`/blog/${post.slug}`}
              category={post.category}
              title={post.title}
              excerpt={post.excerpt}
              image={post.image}
              date={post.date}
              readingTime={post.readingTime}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-3xl border border-dashed border-ink/15 py-20 text-center">
          <p className="text-body-lg text-ink/60">No articles match your search.</p>
          <button
            onClick={() => { setActive('All'); setQuery('') }}
            className="mt-4 text-body-sm font-semibold text-red hover:underline"
          >
            Clear filters
          </button>
        </div>
      )}
    </>
  )
}

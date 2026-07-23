import { MDXRemote } from '@/components/mdx/MDXRemote'
import { getContent, getAllSlugs, listContent } from '@/lib/content'

export async function generateStaticParams() {
  return getAllSlugs('blog').map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = getContent('blog', slug)
  if (!post) return {}
  return {
    title: post.title,
    description: post.description || post.excerpt,
    openGraph: {
      title: post.title,
      description: post.description || post.excerpt,
      type: 'article',
      images: post.image ? [{ url: post.image }] : undefined,
    },
  }
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = getContent('blog', slug)

  if (!post) {
    return (
      <div className="container-site py-32 text-center">
        <h1 className="font-serif text-h2 text-ink">Article not found</h1>
        <p className="mt-4 text-ink/60">This post may have moved or been removed.</p>
      </div>
    )
  }

  // Related posts (same category, excluding current)
  const related = listContent('blog')
    .filter((p) => p.slug !== slug && p.category === post.category)
    .slice(0, 3)

  return (
    <article>
      {/* Hero */}
      <header className="pt-12 sm:pt-16">
        <div className="container-site max-w-3xl">
          <div className="flex items-center gap-3 text-body-sm">
            <span className="rounded-full bg-red/10 px-3 py-1 font-medium text-red">{post.category}</span>
            {post.date && <span className="text-ink/50">{post.date}</span>}
          </div>
          <h1 className="mt-6 font-serif text-h1 font-semibold tracking-tight text-ink text-balance">
            {post.title}
          </h1>
          {post.excerpt && (
            <p className="mt-6 text-lead text-ink/70 text-pretty">{post.excerpt}</p>
          )}
          <div className="mt-8 flex items-center gap-3 border-t border-ink/8 pt-6">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-red text-cream-100">
              <span className="font-serif font-bold">D</span>
            </span>
            <div>
              <p className="text-body-sm font-semibold text-ink">{post.author}</p>
              <p className="text-caption text-ink/50">{post.readingTime} min read</p>
            </div>
          </div>
        </div>
      </header>

      {/* Hero image */}
      {post.image && (
        <div className="container-site mt-10">
          <div className="aspect-[16/9] overflow-hidden rounded-4xl bg-cream-300">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={post.image} alt={post.title} className="h-full w-full object-cover" />
          </div>
        </div>
      )}

      {/* MDX body */}
      <div className="container-section">
        <div className="container-site max-w-3xl">
          <div className="prose-ds">
            <MDXRemote source={post.content} />
          </div>
        </div>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <section className="section bg-cream-200">
          <div className="container-site">
            <h2 className="mb-10 font-serif text-h2 font-semibold text-ink">Related reading</h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {related.map((r) => (
                <a
                  key={r.slug}
                  href={`/blog/${r.slug}`}
                  className="group block rounded-3xl border border-ink/8 bg-cream-100 p-6 transition-all hover:shadow-lg"
                >
                  <p className="eyebrow text-red">{r.category}</p>
                  <h3 className="mt-2 font-serif text-h5 font-medium text-ink group-hover:text-red">{r.title}</h3>
                  <p className="mt-2 line-clamp-2 text-body-sm text-ink/60">{r.excerpt}</p>
                </a>
              ))}
            </div>
          </div>
        </section>
      )}
    </article>
  )
}

import Link from 'next/link'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { MDXRemote } from '@/components/mdx/MDXRemote'
import { CTABand } from '@/components/ui/CTABand'
import { getContent, getAllSlugs } from '@/lib/content'
import type { Metadata } from 'next'

export async function generateStaticParams() {
  return getAllSlugs('case-studies').map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const cs = getContent('case-studies', slug)
  if (!cs) return {}
  return {
    title: `${cs.title} — Case Study`,
    description: cs.description || cs.excerpt,
    openGraph: {
      title: `${cs.title} — Case Study`,
      description: cs.description || cs.excerpt,
      images: cs.image ? [{ url: cs.image }] : undefined,
    },
  }
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const cs = getContent('case-studies', slug)

  if (!cs) {
    return (
      <div className="container-site py-32 text-center">
        <h1 className="font-serif text-h2 text-ink">Case study not found</h1>
        <Link href="/case-studies" className="mt-4 inline-block text-red hover:underline">
          ← Back to all case studies
        </Link>
      </div>
    )
  }

  // Next case study for nav
  const all = getAllSlugs('case-studies')
  const idx = all.indexOf(slug)
  const next = all[(idx + 1) % all.length]

  return (
    <article>
      {/* Hero */}
      <header className="pt-12 sm:pt-16">
        <div className="container-site max-w-4xl">
          <Link href="/case-studies" className="inline-flex items-center gap-1 text-body-sm font-medium text-ink/60 hover:text-red">
            <ArrowLeft className="h-4 w-4" /> All case studies
          </Link>
          <p className="eyebrow mt-8"><span className="text-red">●</span> Case Study · {cs.title}</p>
          <h1 className="mt-4 font-serif text-h1 font-semibold tracking-tight text-ink text-balance">
            {cs.title}
          </h1>
          {cs.excerpt && (
            <p className="mt-6 text-lead text-ink/70 text-pretty">{cs.excerpt}</p>
          )}
        </div>
      </header>

      {/* Hero image */}
      {cs.image && (
        <div className="container-site mt-10">
          <div className="aspect-[16/9] overflow-hidden rounded-4xl bg-cream-300">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={cs.image} alt={cs.title} className="h-full w-full object-cover" />
          </div>
        </div>
      )}

      {/* Body */}
      <div className="section">
        <div className="container-site max-w-3xl">
          <div className="prose-ds">
            <MDXRemote source={cs.content} />
          </div>
        </div>
      </div>

      {/* Next case study */}
      <section className="border-t border-ink/8 bg-cream-200">
        <div className="container-site py-12">
          <Link
            href={`/case-studies/${next}`}
            className="group flex items-center justify-between rounded-3xl border border-ink/8 bg-cream-100 p-8 transition-all hover:shadow-lg"
          >
            <div>
              <p className="eyebrow text-ink-slate">Next case study</p>
              <p className="mt-2 font-serif text-h4 font-semibold capitalize text-ink group-hover:text-red">
                {next.replace(/-/g, ' ')}
              </p>
            </div>
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-red text-cream-100 transition-transform group-hover:translate-x-1">
              <ArrowRight className="h-5 w-5" />
            </span>
          </Link>
        </div>
      </section>

      <CTABand />
    </article>
  )
}

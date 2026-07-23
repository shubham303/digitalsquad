import Link from 'next/link'
import { ArrowLeft, ArrowRight, Check } from 'lucide-react'
import { MDXRemote } from '@/components/mdx/MDXRemote'
import { CTABand } from '@/components/ui/CTABand'
import { getContent, getAllSlugs } from '@/lib/content'
import { ALL_SERVICES } from '@/lib/site'
import type { Metadata } from 'next'

export async function generateStaticParams() {
  return getAllSlugs('services').map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const service = getContent('services', slug)
  if (!service) return {}
  return {
    title: service.title,
    description: service.description || service.excerpt,
    openGraph: {
      title: service.title,
      description: service.description || service.excerpt,
      images: service.image ? [{ url: service.image }] : undefined,
    },
  }
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const service = getContent('services', slug)

  if (!service) {
    return (
      <div className="container-site py-32 text-center">
        <h1 className="font-serif text-h2 text-ink">Service not found</h1>
        <Link href="/services" className="mt-4 inline-block text-red hover:underline">
          ← Back to all services
        </Link>
      </div>
    )
  }

  // Related services in the same category
  const sameCategory = ALL_SERVICES.filter(
    (s) => s.category === service.category && s.slug !== slug,
  ).slice(0, 5)

  // Standard service outcomes shown in the sidebar
  const outcomes = [
    'Strategy tailored to your market and goals',
    'Senior team — no hand-offs to juniors',
    'Transparent reporting against outcomes',
    'Integrated with your other channels',
  ]

  return (
    <article>
      {/* Hero */}
      <header className="pt-12 sm:pt-16">
        <div className="container-site max-w-4xl">
          <Link href="/services" className="inline-flex items-center gap-1 text-body-sm font-medium text-ink/60 hover:text-red">
            <ArrowLeft className="h-4 w-4" /> All services
          </Link>
          <p className="eyebrow mt-8"><span className="text-red">●</span> {service.category}</p>
          <h1 className="mt-4 font-serif text-h1 font-semibold tracking-tight text-ink text-balance">
            {service.title}
          </h1>
          {service.excerpt && (
            <p className="mt-6 text-lead text-ink/70 text-pretty">{service.excerpt}</p>
          )}
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/contact-us" className="btn-primary">
              Start your Growth Journey <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/book-a-call" className="btn-secondary">Book a call</Link>
          </div>
        </div>
      </header>

      {/* Body + sidebar */}
      <div className="section">
        <div className="container-site">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-3 lg:gap-16">
            {/* Main content */}
            <div className="lg:col-span-2">
              <div className="prose-ds">
                <MDXRemote source={service.content} />
              </div>
            </div>

            {/* Sidebar */}
            <aside className="lg:col-span-1">
              <div className="sticky top-24 space-y-6">
                {/* Outcomes card */}
                <div className="rounded-3xl border border-ink/8 bg-cream-200 p-6">
                  <p className="eyebrow mb-4">Why Digital Squad</p>
                  <ul className="space-y-3">
                    {outcomes.map((o) => (
                      <li key={o} className="flex gap-2.5 text-body-sm text-ink/75">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-red" />
                        <span>{o}</span>
                      </li>
                    ))}
                  </ul>
                  <Link href="/contact-us" className="btn-primary mt-6 w-full">
                    Get started <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>

                {/* Related services */}
                {sameCategory.length > 0 && (
                  <div className="rounded-3xl border border-ink/8 bg-cream-100 p-6">
                    <p className="eyebrow mb-4">Related services</p>
                    <ul className="space-y-1">
                      {sameCategory.map((s) => (
                        <li key={s.slug}>
                          <Link
                            href={`/services/${s.slug}`}
                            className="block rounded-lg px-2 py-2 text-body-sm text-ink/75 transition-colors hover:bg-cream-300 hover:text-red"
                          >
                            {s.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </aside>
          </div>
        </div>
      </div>

      <CTABand />
    </article>
  )
}

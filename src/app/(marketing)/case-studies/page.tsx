import { CTABand } from '@/components/ui/CTABand'
import { ArticleCard } from '@/components/ui/ArticleCard'
import { listContent } from '@/lib/content'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Case Studies',
  description:
    "Real campaigns, real revenue. Explore how Digital Squad has driven measurable growth for clients across SaaS, fintech, B2B and more in APAC.",
}

export default function CaseStudiesPage() {
  const studies = listContent('case-studies')

  return (
    <>
      <section className="pt-16 sm:pt-20 lg:pt-28">
        <div className="container-site">
          <p className="eyebrow mb-6"><span className="text-red">●</span> Work</p>
          <h1 className="max-w-4xl font-serif text-hero font-semibold tracking-tight text-ink text-balance">
            Outcomes, not <span className="editorial-italic text-red">opinions</span>.
          </h1>
          <p className="mt-8 max-w-2xl text-lead text-ink/70 text-pretty">
            Real campaigns engineered for measurable pipeline, revenue and visibility. A selection of the growth we&apos;s built for clients across APAC.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-site">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {studies.map((cs) => (
              <ArticleCard
                key={cs.slug}
                href={`/case-studies/${cs.slug}`}
                category="Case Study"
                title={cs.title}
                excerpt={cs.excerpt}
                image={cs.image}
              />
            ))}
          </div>
        </div>
      </section>

      <CTABand />
    </>
  )
}

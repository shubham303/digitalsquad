import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { CTABand } from '@/components/ui/CTABand'
import { INDUSTRIES_MENU } from '@/lib/site'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Industries',
  description:
    'Industry-specialised marketing expertise across SaaS, tech, fintech, B2B, real estate, luxury, hotels, and more. Deep sector knowledge that compounds marketing outcomes.',
}

const INDUSTRY_BLURBS: Record<string, string> = {
  'SaaS': 'Shorten sales cycles and scale qualified pipeline with product-led content, lifecycle nurture and CRO.',
  'Tech': 'Translate complex technical value into category-defining narratives buyers and AI engines trust.',
  'B2B': 'Engineer demand generation and ABM programs that reach buyers across a silent research journey.',
  'Financial Services & Fintech': 'Build trust and compliance-ready visibility in regulated financial markets.',
  'Law Firms': 'Position professional services firms as authoritative experts in high-intent practice areas.',
  'Real Estate': 'Drive qualified enquiries across development projects and property portfolios.',
  'Luxury': 'Craft considered, brand-led experiences for high-value, considered purchases.',
  'Hotels': 'Fill occupancy with performance-driven distribution and destination marketing.',
  'Destinations': 'Put places on the map with tourism boards and destination marketing campaigns.',
  'Retreats': 'Attract the right guests to wellness, yoga and retreat experiences.',
  'Bali': 'On-the-ground expertise for brands operating in and around Bali.',
}

export default function IndustriesPage() {
  // Flatten all industry links for display
  const allIndustries = INDUSTRIES_MENU.flatMap((col) =>
    col.links.map((link) => ({ ...link, group: col.heading })),
  )

  return (
    <>
      <section className="pt-16 sm:pt-20 lg:pt-28">
        <div className="container-site">
          <p className="eyebrow mb-6"><span className="text-red">●</span> Industries</p>
          <h1 className="max-w-4xl font-serif text-hero font-semibold tracking-tight text-ink text-balance">
            Deep sector expertise that{' '}
            <span className="editorial-italic text-red">compounds</span>.
          </h1>
          <p className="mt-8 max-w-2xl text-lead text-ink/70 text-pretty">
            We&apos; spent 18 years building specialised expertise across the sectors we serve. That context means faster ramp-up, sharper strategy, and work that speaks your market&apos;s language.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-site">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {allIndustries.map((industry) => (
              <Link
                key={industry.href}
                href={industry.href}
                className="group flex flex-col rounded-3xl border border-ink/8 bg-cream-100 p-7 transition-all duration-300 hover:border-ink/15 hover:shadow-xl hover:shadow-ink/5"
              >
                <div className="flex items-center justify-between">
                  <p className="eyebrow">{industry.group}</p>
                  <ArrowUpRight className="h-4 w-4 text-ink/40 transition-all group-hover:text-red" />
                </div>
                <h3 className="mt-4 font-serif text-h4 font-semibold text-ink group-hover:text-red transition-colors">
                  {industry.label}
                </h3>
                <p className="mt-2 flex-1 text-body-sm text-ink/65">
                  {INDUSTRY_BLURBS[industry.label] || `Specialised ${industry.label.toLowerCase()} expertise.`}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTABand />
    </>
  )
}

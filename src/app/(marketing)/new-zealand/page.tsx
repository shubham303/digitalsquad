import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { CTABand } from '@/components/ui/CTABand'
import { SectionHeading } from '@/components/ui/SectionHeading'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Digital Squad New Zealand',
  description:
    'Digital Squad helps New Zealand brands scale through performance marketing, SEO, AI transformation and strategic branding. Strategy to execution across Aotearoa.',
}

const SERVICES = [
  'SEO & AI SEO', 'Google Ads & Programmatic', 'Social Media Marketing',
  'Content Marketing', 'Conversion Rate Optimisation', 'Data & Analytics',
  'Marketing Automation', 'AI Development & Consultancy', 'Branding & Communications',
]

export default function NewZealandPage() {
  return (
    <>
      <section className="pt-16 sm:pt-20 lg:pt-28">
        <div className="container-site">
          <p className="eyebrow mb-6"><span className="text-red">●</span> New Zealand</p>
          <h1 className="max-w-4xl font-serif text-hero font-semibold tracking-tight text-ink text-balance">
            Growth expertise for{' '}
            <span className="editorial-italic text-red">Aotearoa</span>.
          </h1>
          <p className="mt-8 max-w-2xl text-lead text-ink/70 text-pretty">
            Digital Squad helps New Zealand brands scale through performance marketing, AI transformation and strategic branding. From Auckland to Wellington to Christchurch, we build intelligent growth engines for ambitious Kiwi organisations.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/contact-us" className="btn-primary">
              Start your Growth Journey <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-site">
          <SectionHeading
            eyebrow="What we do in NZ"
            title={<>Full-spectrum capability, <span className="editorial-italic">local expertise</span></>}
            className="mb-10"
          />
          <div className="flex flex-wrap gap-2.5">
            {SERVICES.map((s) => (
              <Link
                key={s}
                href="/services"
                className="rounded-full border border-ink/12 bg-cream-100 px-4 py-2 text-body-sm font-medium text-ink/75 transition-colors hover:border-red hover:text-red"
              >
                {s}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTABand />
    </>
  )
}

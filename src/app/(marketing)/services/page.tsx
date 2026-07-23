import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { CTABand } from '@/components/ui/CTABand'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { SERVICES_MENU } from '@/lib/site'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Services',
  description:
    "Explore Digital Squad's full range of digital marketing, branding, and AI services. Discover how we build connected systems that drive scalable, long-term growth.",
}

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-16 sm:pt-20 lg:pt-28">
        <div className="container-site">
          <p className="eyebrow mb-6"><span className="text-red">●</span> Services</p>
          <h1 className="max-w-4xl font-serif text-hero font-semibold tracking-tight text-ink text-balance">
            Connected systems that drive{' '}
            <span className="editorial-italic text-red">scalable growth</span>.
          </h1>
          <p className="mt-8 max-w-2xl text-lead text-ink/70 text-pretty">
            Explore our full spectrum of digital marketing, branding, and AI services. We don&apos;t sell isolated tactics — every capability is designed to compound the next.
          </p>
        </div>
      </section>

      {/* Service categories */}
      {SERVICES_MENU.map((col, idx) => (
        <section key={col.heading} className={idx % 2 === 1 ? 'section bg-cream-200' : 'section'}>
          <div className="container-site">
            <SectionHeading eyebrow={`0${idx + 1}`} title={col.heading} className="mb-10" />
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {col.links.map((service) => (
                <Link
                  key={service.href}
                  href={service.href}
                  className="group flex items-center justify-between rounded-3xl border border-ink/8 bg-cream-100 p-6 transition-all duration-300 hover:border-ink/15 hover:shadow-lg hover:shadow-ink/5"
                >
                  <span className="font-serif text-h5 font-medium text-ink transition-colors group-hover:text-red">
                    {service.label}
                  </span>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-ink/12 text-ink/50 transition-all group-hover:border-red group-hover:bg-red group-hover:text-cream-100">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ))}

      <CTABand />
    </>
  )
}

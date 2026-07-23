import Link from 'next/link'
import { Check } from 'lucide-react'
import { CTABand } from '@/components/ui/CTABand'
import { SectionHeading } from '@/components/ui/SectionHeading'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About Digital Squad | AI, Digital & Growth Transformation Partner',
  description:
    'Digital Squad is a full-spectrum digital and AI consultancy helping brands scale through performance marketing, data, automation, and AI development. Strategy to execution.',
}

const VALUES = [
  {
    title: 'Strategy to execution',
    description: 'We don\'t hand you a deck and walk away. We design the strategy, then build and run the systems that deliver it.',
  },
  {
    title: 'Senior team, no hand-offs',
    description: 'You work directly with the people doing the work. No account managers, no layers, no junior staff learning on your budget.',
  },
  {
    title: 'Performance isn\'t optional',
    description: 'Every engagement is measured against outcomes — pipeline, revenue, visibility. We build for results, not activity.',
  },
  {
    title: 'AI-native by default',
    description: 'We integrate AI across SEO, analytics, automation and content so our clients compound advantage in an AI-driven market.',
  },
]

const SERVICES_LIST = [
  'SEO', 'AI SEO', 'Google Ads', 'Programmatic Advertising',
  'Social Media Marketing', 'LinkedIn Marketing', 'Content Marketing',
  'Conversion Rate Optimisation', 'Data Analytics', 'Marketing Automation',
  'AI Development & Consultancy', 'Branding & Communications',
]

export default function AboutPage() {
  return (
    <>
      {/* ────────── HERO ────────── */}
      <section className="relative overflow-hidden pt-16 sm:pt-20 lg:pt-28">
        <div className="container-site">
          <p className="eyebrow mb-6"><span className="text-red">●</span> About Digital Squad</p>
          <h1 className="max-w-4xl font-serif text-hero font-semibold tracking-tight text-ink text-balance">
            Not your average agency. Trusted when performance isn&apos;t{' '}
            <span className="editorial-italic text-red">optional</span>.
          </h1>
          <p className="mt-8 max-w-2xl text-lead text-ink/70 text-pretty">
            Digital Squad is a full-spectrum digital and AI consultancy helping brands scale through performance marketing, data, automation, and AI development. From strategy to execution, we build intelligent growth engines for organisations across APAC.
          </p>
        </div>
      </section>

      {/* ────────── POSITIONING ────────── */}
      <section className="section">
        <div className="container-site">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <SectionHeading
                eyebrow="What makes us different"
                title={<>We engineer <span className="editorial-italic">growth</span>, not just campaigns.</>}
              />
            </div>
            <div className="space-y-5 text-body text-ink/75">
              <p>
                Most agencies sell channels — SEO, ads, social — in isolation. We build connected systems where every discipline compounds the next: search visibility feeds pipeline, data informs creative, automation scales what works, and AI accelerates all of it.
              </p>
              <p>
                Over 18 years and 450+ clients across APAC, we&apos;ve helped organisations lead their markets through every shift in digital — from the rise of search to the age of AI. Today we help brands become visible not just on Google, but across the AI ecosystems reshaping how buyers discover and decide.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ────────── VALUES ────────── */}
      <section className="section bg-cream-200">
        <div className="container-site">
          <SectionHeading
            eyebrow="Our principles"
            title={<>How we <span className="editorial-italic">work</span></>}
            align="center"
            className="mb-12"
          />
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {VALUES.map((v) => (
              <div key={v.title} className="rounded-3xl border border-ink/8 bg-cream-100 p-8">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-red/10 text-red">
                  <Check className="h-5 w-5" />
                </span>
                <h3 className="mt-5 font-serif text-h4 font-semibold text-ink">{v.title}</h3>
                <p className="mt-2 text-body text-ink/65">{v.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ────────── CAPABILITIES ────────── */}
      <section className="section">
        <div className="container-site">
          <SectionHeading
            eyebrow="Full-spectrum capability"
            title={<>One partner across the <span className="editorial-italic">entire stack</span></>}
            description="A connected set of disciplines so your brand shows up everywhere buyers look — search engines, AI assistants, social feeds, and paid channels."
            className="mb-10"
          />
          <div className="flex flex-wrap gap-2.5">
            {SERVICES_LIST.map((s) => (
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

      {/* ────────── STATS BAND ────────── */}
      <section className="section bg-ink text-cream-100">
        <div className="container-site">
          <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
            {[
              { v: '18', l: 'Years of expertise' },
              { v: '450+', l: 'Clients across APAC' },
              { v: '795%', l: 'More leads — AI Rudder' },
              { v: '950+', l: 'Leads in 90 days — Unispace' },
            ].map((s) => (
              <div key={s.l}>
                <p className="font-serif text-h1 font-semibold text-red">{s.v}</p>
                <p className="mt-2 text-body-sm text-cream-100/70">{s.l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABand />
    </>
  )
}

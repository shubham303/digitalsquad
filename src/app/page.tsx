import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Sparkles, TrendingUp, Target, BarChart3 } from 'lucide-react'
import { CTABand } from '@/components/ui/CTABand'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { ArticleCard } from '@/components/ui/ArticleCard'
import { RotatingHero } from '@/components/home/RotatingHero'
import { listContent } from '@/lib/content'
import { SERVICES_MENU } from '@/lib/site'

export const metadata = {
  title: 'Digital Squad | Singapore Digital Marketing and AI Agency',
  description:
    'Digital Squad is an award-winning digital marketing agency in Singapore. Services include SEO, Google Ads, Social Media Marketing, AI development and consultancy.',
}

const HERO_WORDS = [
  'Digital Marketing.',
  'Customer Acquisition.',
  'Market Expansion.',
  'Brand Repositioning.',
  'Demand Generation.',
  'AI Transformation.',
  'Scaling.',
  'AI Visibility.',
]

// Brand imagery from the original homepage hero (Webflow CDN)
const HERO_IMAGES = [
  'https://cdn.prod.website-files.com/6912009f9424607ff0eac2fa/6993bc1bc812dd648790b0fc_anvesh%20hyperios.webp',
  'https://cdn.prod.website-files.com/6912009f9424607ff0eac2fa/6993c825dc0a1ee678b8115b_ChatGPT%20Image%20Feb%2017%2C%202026%2C%2009_44_44%20AM.png',
  'https://cdn.prod.website-files.com/6912009f9424607ff0eac2fa/699b67acab1d6f06a7588b09_ChatGPT%20Image%20Feb%2023%2C%202026%2C%2004_31_24%20AM.png',
  'https://cdn.prod.website-files.com/6912009f9424607ff0eac2fa/699b61b45dc389a21ff3a5f8_ChatGPT%20Image%20Feb%2023%2C%202026%2C%2004_05_57%20AM.png',
]

const STATS = [
  { value: '450+', label: 'Clients across APAC' },
  { value: '18', label: 'Years of growth expertise' },
  { value: '795%', label: 'More leads for AI Rudder' },
  { value: '950+', label: 'Leads in 90 days for Unispace' },
]

const CAPABILITIES = [
  {
    icon: TrendingUp,
    title: 'Performance Marketing',
    description: 'SEO, Google Ads, programmatic and paid social engineered for measurable pipeline growth.',
    href: '/services/seo-agency-singapore',
  },
  {
    icon: Sparkles,
    title: 'AI Transformation',
    description: 'AI development, AI SEO and automation that compound advantage across search and AI ecosystems.',
    href: '/services/ai-development-consultancy-singapore',
  },
  {
    icon: Target,
    title: 'Branding & Communications',
    description: 'Strategic positioning and brand systems that strengthen market leadership and repositioning.',
    href: '/services/branding-communications-agency-singapore',
  },
  {
    icon: BarChart3,
    title: 'Data & Analytics',
    description: 'Decision infrastructure and revenue-led analytics that turn marketing data into growth.',
    href: '/services/data-analytics-agency-singapore',
  },
]

export default function HomePage() {
  const posts = listContent('blog').slice(0, 3)
  const caseStudies = listContent('case-studies').slice(0, 3)

  return (
    <>
      {/* ───────────────────────── HERO ───────────────────────── */}
      <section className="relative overflow-hidden pt-12 sm:pt-16 lg:pt-24">
        <div className="container-site">
          <div className="max-w-5xl">
            <p className="eyebrow mb-6">
              <span className="text-red">●</span> Singapore&apos;s leading integrated agency
            </p>
            <h1 className="font-serif text-display font-semibold tracking-tight text-ink text-balance">
              Singapore&apos;s leading integrated agency for{' '}
              <RotatingHero words={HERO_WORDS} />
            </h1>
            <p className="mt-8 max-w-2xl text-lead text-ink/70 text-pretty">
              Digital Squad helps organisations lead, not follow, in an era of AI-driven change. By integrating digital marketing, AI transformation, and strategic branding and communications, we build intelligent growth engines that expand brand visibility across search and AI ecosystems, strengthen market leadership, accelerate demand generation and scale qualified pipeline.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link href="/contact-us" className="btn-primary">
                Start your Growth Journey
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/case-studies" className="btn-secondary">
                See Our Work
              </Link>
            </div>
          </div>

          {/* Hero image collage */}
          <div className="mt-16 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {HERO_IMAGES.map((src, i) => (
              <div
                key={src}
                className={`group relative overflow-hidden rounded-3xl bg-cream-300 ${i === 0 ? 'aspect-[4/5] lg:row-span-2 lg:aspect-auto' : 'aspect-[4/3]'}`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={src}
                  alt="Digital Squad work"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              </div>
            ))}
          </div>

          {/* Trust bar */}
          <p className="mt-16 font-mono text-caption uppercase tracking-[0.12em] text-ink-slate">
            Trusted by 450+ clients over 18 years across APAC
          </p>
          <div className="mt-5 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-ink/8 bg-ink/8 sm:grid-cols-4">
            {STATS.map((s) => (
              <div key={s.label} className="bg-cream-100 p-6">
                <p className="font-serif text-h3 font-semibold text-red">{s.value}</p>
                <p className="mt-1 text-body-sm text-ink/65">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────────────────── CAPABILITIES ───────────────────────── */}
      <section className="section">
        <div className="container-site">
          <SectionHeading
            eyebrow="What we do"
            title={<>Connected systems that <span className="editorial-italic">drive growth</span></>}
            description="We don't sell isolated tactics. We build integrated growth engines spanning performance marketing, AI, brand and data — so every channel compounds the next."
          />
          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CAPABILITIES.map((cap) => (
              <Link
                key={cap.title}
                href={cap.href}
                className="group flex flex-col rounded-3xl border border-ink/8 bg-cream-100 p-7 transition-all duration-300 hover:border-ink/15 hover:shadow-xl hover:shadow-ink/5"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-red/10 text-red transition-colors group-hover:bg-red group-hover:text-cream-100">
                  <cap.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 font-serif text-h5 font-semibold text-ink">{cap.title}</h3>
                <p className="mt-2 flex-1 text-body-sm text-ink/65">{cap.description}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-body-sm font-semibold text-red">
                  Explore <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────────────────── SERVICES GRID ───────────────────────── */}
      <section className="section bg-cream-200">
        <div className="container-site">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Our services"
              title={<>Specialists across the <span className="editorial-italic">full spectrum</span></>}
            />
            <Link href="/services" className="btn-secondary shrink-0">
              View all services <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {SERVICES_MENU.map((col) => (
              <div key={col.heading} className="rounded-3xl border border-ink/8 bg-cream-100 p-7">
                <p className="eyebrow mb-4">{col.heading}</p>
                <ul className="space-y-1">
                  {col.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="flex items-center justify-between rounded-lg px-2 py-2 text-body text-ink/75 transition-colors hover:bg-cream-300 hover:text-red"
                      >
                        {link.label}
                        <ArrowUpRight className="h-4 w-4 opacity-0 transition-opacity group-hover:opacity-100" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────────────────── CASE STUDIES ───────────────────────── */}
      <section className="section">
        <div className="container-site">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Proven results"
              title={<>Work that <span className="editorial-italic">moves the needle</span></>}
              description="Real campaigns, real revenue. A sample of the outcomes we've engineered for clients across APAC."
            />
            <Link href="/case-studies" className="btn-secondary shrink-0">
              All case studies <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {caseStudies.map((cs) => (
              <ArticleCard
                key={cs.slug}
                href={`/case-studies/${cs.slug}`}
                category={cs.category || 'Case Study'}
                title={cs.title}
                excerpt={cs.excerpt}
                image={cs.image}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ───────────────────────── LATEST THINKING ───────────────────────── */}
      <section className="section bg-cream-200">
        <div className="container-site">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Insights & articles"
              title={<>Latest <span className="editorial-italic">thinking</span></>}
            />
            <Link href="/blogs" className="btn-secondary shrink-0">
              All articles <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {posts.map((post) => (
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
        </div>
      </section>

      <CTABand />
    </>
  )
}

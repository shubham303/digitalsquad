import Link from 'next/link'
import { ArrowRight, Calendar, Check, Plus } from 'lucide-react'
import type { Metadata } from 'next'
import { CTABand } from '@/components/ui/CTABand'
import { SectionHeading } from '@/components/ui/SectionHeading'

export const metadata: Metadata = {
  title: 'Book a Strategy Call | Digital Squad',
  description:
    'Schedule a 30-minute discovery call with Digital Squad. We\'ll review your goals, audit current performance, and outline where the biggest wins are.',
}

const EXPECTATIONS = [
  'A quick review of your current funnel, channels, and where leads are leaking',
  'An honest take on where AI can compound your marketing effort',
  'Two or three concrete moves you can make — whether or not we work together',
  'A clear answer on whether Digital Squad is the right fit',
]

const FAQS = [
  {
    q: 'How long is the call?',
    a: 'Thirty minutes. We keep it tight — come with a goal in mind and we\'ll make every minute count. If it makes sense to go deeper, we\'ll book a follow-up.',
  },
  {
    q: 'Is there a cost or commitment?',
    a: 'No. The discovery call is free and there\'s no obligation to proceed. It\'s a chance for both sides to decide if there\'s a fit.',
  },
  {
    q: 'What should I prepare?',
    a: 'Nothing formal. A rough sense of your monthly marketing spend, your top one or two goals, and anything that isn\'t working right now. We\'ll bring the questions.',
  },
]

export default function BookACallPage() {
  return (
    <>
      {/* ────────── HERO ────────── */}
      <section className="relative overflow-hidden pt-16 sm:pt-20 lg:pt-28">
        <div className="container-site">
          <p className="eyebrow mb-6"><span className="text-red">●</span> Book a call</p>
          <h1 className="max-w-4xl font-serif text-hero font-semibold tracking-tight text-ink text-balance">
            Book a <span className="editorial-italic text-red">strategy call</span>.
          </h1>
          <p className="mt-8 max-w-2xl text-lead text-ink/70 text-pretty">
            A focused 30 minutes with a senior strategist. No pitch deck — just a
            clear-eyed look at where your growth is coming from and where it&apos;s
            being left on the table.
          </p>
        </div>
      </section>

      {/* ────────── BOOKING CTA ────────── */}
      <section className="section">
        <div className="container-site">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
            {/* Left — what to expect */}
            <div>
              <SectionHeading
                eyebrow="What to expect"
                title={<>A working session, <span className="editorial-italic">not a sales pitch</span></>}
              />
              <ul className="mt-8 space-y-4">
                {EXPECTATIONS.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-body text-ink/80">
                    <Check className="mt-0.5 h-5 w-5 shrink-0 text-red" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right — booking card */}
            <div className="relative overflow-hidden rounded-5xl border border-ink/8 bg-ink p-8 text-cream-100 sm:p-10">
              {/* Decorative glow */}
              <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-red opacity-20 blur-3xl" />

              <div className="relative">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-red/15 text-red">
                  <Calendar className="h-6 w-6" />
                </span>
                <h3 className="mt-6 font-serif text-h3 font-semibold text-cream-100">
                  Schedule a 30-minute discovery call
                </h3>
                <p className="mt-3 text-body text-cream-100/70">
                  Pick a time that works for you. We&apos;ll send a calendar invite
                  with a video link and a short agenda.
                </p>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <Link href="#" className="btn-primary">
                    Choose a time
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <span className="text-body-sm text-cream-100/60">
                    Singapore time · Mon–Fri
                  </span>
                </div>

                <div className="mt-8 flex items-center gap-3 border-t border-cream-100/10 pt-6 text-body-sm text-cream-100/60">
                  <span className="h-2 w-2 rounded-full bg-lime" />
                  Typically responds same day
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ────────── FAQ ────────── */}
      <section className="section bg-cream-200">
        <div className="container-site">
          <SectionHeading
            eyebrow="Before you book"
            title={<>Good <span className="editorial-italic">questions</span></>}
            align="center"
            className="mb-12"
          />
          <div className="mx-auto max-w-3xl divide-y divide-ink/8 overflow-hidden rounded-3xl border border-ink/8 bg-cream-100">
            {FAQS.map((faq) => (
              <details key={faq.q} className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-cream-200 sm:px-8">
                  <span className="font-serif text-h5 font-semibold text-ink">
                    {faq.q}
                  </span>
                  <Plus className="h-5 w-5 shrink-0 text-red transition-transform duration-300 group-open:rotate-45" />
                </summary>
                <p className="px-6 pb-6 text-body text-ink/70 sm:px-8">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CTABand
        title="Prefer to write it out first?"
        description="Send us the details and we'll reply within one business day with next steps."
        primaryLabel="Contact us"
        primaryHref="/contact-us"
        secondaryLabel="Book a Call"
        secondaryHref="#"
      />
    </>
  )
}

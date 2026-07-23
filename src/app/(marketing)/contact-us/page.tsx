import Link from 'next/link'
import { ArrowRight, Check, Mail, Phone } from 'lucide-react'
import type { Metadata } from 'next'
import { ContactForm } from '@/components/ContactForm'
import { SITE } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Contact Digital Squad | Start Your Growth Journey',
  description:
    'Get in touch with Digital Squad. Tell us about your goals and we\'ll respond within one business day with next steps — initial consultation, proposal, and kickoff.',
}

const NEXT_STEPS = [
  {
    title: 'Initial consultation',
    description:
      'A 30-minute call to understand your goals, market, and where growth is being held back.',
  },
  {
    title: 'Proposal',
    description:
      'We map a tailored plan — channels, scope, milestones, and commercial terms — within a few days.',
  },
  {
    title: 'Kickoff',
    description:
      'A senior team is assembled, access is granted, and execution begins against clear outcomes.',
  },
]

export default function ContactPage() {
  return (
    <>
      {/* ────────── HERO ────────── */}
      <section className="relative overflow-hidden pt-16 sm:pt-20 lg:pt-28">
        <div className="container-site">
          <p className="eyebrow mb-6"><span className="text-red">●</span> Contact</p>
          <h1 className="max-w-4xl font-serif text-hero font-semibold tracking-tight text-ink text-balance">
            Let&apos;s build your{' '}
            <span className="editorial-italic text-red">growth engine</span>.
          </h1>
          <p className="mt-8 max-w-2xl text-lead text-ink/70 text-pretty">
            Tell us where you want to go and we&apos;ll show you how to get there.
            Expect a response within one business day — no automated funnels, no
            sales theatre.
          </p>
        </div>
      </section>

      {/* ────────── FORM + DETAILS ────────── */}
      <section className="section">
        <div className="container-site">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
            {/* Left — form */}
            <div>
              <ContactForm />
            </div>

            {/* Right — contact details */}
            <div className="space-y-10">
              <div>
                <h2 className="font-serif text-h4 font-semibold text-ink">
                  Talk to us directly
                </h2>
                <div className="mt-5 space-y-3">
                  <a
                    href={`mailto:${SITE.email}`}
                    className="group flex items-center gap-3 text-body text-ink hover:text-red"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-red/10 text-red">
                      <Mail className="h-5 w-5" />
                    </span>
                    {SITE.email}
                  </a>
                  <a
                    href={`tel:${SITE.phone.replace(/\s/g, '')}`}
                    className="group flex items-center gap-3 text-body text-ink hover:text-red"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-red/10 text-red">
                      <Phone className="h-5 w-5" />
                    </span>
                    {SITE.phone}
                  </a>
                </div>
              </div>

              <div className="rounded-3xl border border-ink/8 bg-cream-200 p-7">
                <p className="eyebrow">What happens next</p>
                <ul className="mt-5 space-y-5">
                  {NEXT_STEPS.map((step, i) => (
                    <li key={step.title} className="flex gap-4">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-red/10 font-mono text-body-sm font-semibold text-red">
                        {i + 1}
                      </span>
                      <div>
                        <p className="font-medium text-ink">{step.title}</p>
                        <p className="mt-1 text-body-sm text-ink/65">
                          {step.description}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex items-start gap-3 rounded-3xl border border-red/20 bg-red/5 p-6">
                <Check className="mt-0.5 h-5 w-5 shrink-0 text-red" />
                <p className="text-body-sm text-ink/75">
                  Prefer to talk it through first?{' '}
                  <Link
                    href="/book-a-call"
                    className="font-medium text-red underline-offset-2 hover:underline"
                  >
                    Book a strategy call
                  </Link>{' '}
                  <ArrowRight className="inline h-3.5 w-3.5" /> instead.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

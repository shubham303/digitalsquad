import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'

/** Full-width conversion-focused CTA band used at the bottom of most pages. */
export function CTABand({
  title = 'Ready to build your growth engine?',
  description = 'Talk to our team about how Digital Squad can help you lead in an era of AI-driven change.',
  primaryLabel = 'Start your Growth Journey',
  primaryHref = '/contact-us',
  secondaryLabel = 'Book a Call',
  secondaryHref = '/book-a-call',
  variant = 'dark',
}: {
  title?: string
  description?: string
  primaryLabel?: string
  primaryHref?: string
  secondaryLabel?: string
  secondaryHref?: string
  variant?: 'dark' | 'red'
}) {
  return (
    <section className="section">
      <div className="container-site">
        <div
          className={cn(
            'relative overflow-hidden rounded-5xl px-6 py-16 text-center sm:px-12 lg:py-24',
            variant === 'dark' ? 'bg-ink text-cream-100' : 'bg-red text-cream-100',
          )}
        >
          {/* Decorative glow */}
          <div
            className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full opacity-20 blur-3xl"
            style={{ background: variant === 'dark' ? '#ed264b' : '#fffdfa' }}
          />
          <div className="relative mx-auto max-w-2xl">
            <h2 className="font-serif text-h1 font-semibold tracking-tight text-cream-100 text-balance">
              {title}
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-lead text-cream-100/75 text-pretty">
              {description}
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <Link href={primaryHref} className="btn-primary">
                {primaryLabel}
                <ArrowRight className="h-4 w-4" />
              </Link>
              {secondaryLabel && (
                <Link
                  href={secondaryHref}
                  className="btn border border-cream-100/30 text-cream-100 hover:bg-cream-100 hover:text-ink"
                >
                  {secondaryLabel}
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

import { cn } from '@/lib/utils'

interface SectionHeadingProps {
  eyebrow?: string
  title: React.ReactNode
  description?: React.ReactNode
  align?: 'left' | 'center'
  className?: string
  invert?: boolean
}

/** Standard editorial section heading used across the site. */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  className,
  invert = false,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        'max-w-3xl',
        align === 'center' && 'mx-auto text-center',
        className,
      )}
    >
      {eyebrow && (
        <p className={cn('eyebrow mb-4', invert && 'text-cream-700')}>
          {eyebrow}
        </p>
      )}
      <h2
        className={cn(
          'font-serif text-h2 font-semibold tracking-tight text-balance',
          invert ? 'text-cream-100' : 'text-ink',
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            'mt-5 text-lead text-pretty',
            invert ? 'text-cream-100/70' : 'text-ink/70',
          )}
        >
          {description}
        </p>
      )}
    </div>
  )
}

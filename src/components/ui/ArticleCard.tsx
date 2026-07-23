import Link from 'next/link'
import { cn } from '@/lib/utils'

/** Card for blog / case-study / insight listings. */
export function ArticleCard({
  href,
  category,
  title,
  excerpt,
  image,
  date,
  readingTime,
  className,
}: {
  href: string
  category?: string
  title: string
  excerpt?: string
  image?: string
  date?: string
  readingTime?: string
  className?: string
}) {
  return (
    <Link
      href={href}
      className={cn(
        'group flex flex-col overflow-hidden rounded-3xl border border-ink/8 bg-cream-100 transition-all duration-300 hover:border-ink/15 hover:shadow-xl hover:shadow-ink/5',
        className,
      )}
    >
      {image && (
        <div className="aspect-[16/10] overflow-hidden bg-cream-300">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={image}
            alt={title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
        </div>
      )}
      <div className="flex flex-1 flex-col p-6">
        {category && (
          <p className="eyebrow mb-2 text-red">{category}</p>
        )}
        <h3 className="font-serif text-h5 font-semibold leading-snug text-ink transition-colors group-hover:text-red">
          {title}
        </h3>
        {excerpt && (
          <p className="mt-2 line-clamp-2 text-body-sm text-ink/65">{excerpt}</p>
        )}
        <div className="mt-auto flex items-center justify-between pt-4 text-caption text-ink/50">
          <span>{date}</span>
          {readingTime && <span>{readingTime} min read</span>}
        </div>
      </div>
    </Link>
  )
}

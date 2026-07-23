'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState, useEffect } from 'react'
import { Menu, X, ChevronDown, ArrowUpRight } from 'lucide-react'
import { NAV, type MenuColumn } from '@/lib/site'
import { cn } from '@/lib/utils'

export function Header() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [openMega, setOpenMega] = useState<string | null>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false)
    setOpenMega(null)
  }, [pathname])

  // Lock scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full transition-all duration-300',
        scrolled
          ? 'border-b border-ink/8 bg-cream-100/90 backdrop-blur-md'
          : 'bg-transparent',
      )}
    >
      <div className="container-site flex h-16 items-center justify-between lg:h-20">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 text-h5 font-bold tracking-tight text-ink" aria-label="Digital Squad home">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-red text-cream-100">
            <span className="font-serif text-base font-bold">D</span>
          </span>
          <span>Digital Squad</span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 lg:flex">
          {NAV.map((item) => (
            <div
              key={item.label}
              className="relative"
              onMouseEnter={() => item.megaMenu && setOpenMega(item.label)}
              onMouseLeave={() => setOpenMega(null)}
            >
              <Link
                href={item.href}
                className={cn(
                  'flex items-center gap-1 rounded-full px-4 py-2 text-body-sm font-medium transition-colors',
                  pathname.startsWith(item.href) && item.href !== '/'
                    ? 'text-red'
                    : 'text-ink/80 hover:text-ink',
                )}
              >
                {item.label}
                {item.megaMenu && <ChevronDown className="h-3.5 w-3.5 opacity-60" />}
              </Link>

              {/* Mega menu */}
              {item.megaMenu && openMega === item.label && (
                <div className="absolute left-1/2 top-full z-50 w-[680px] -translate-x-1/2 pt-3">
                  <div className="animate-fade-up rounded-3xl border border-ink/8 bg-cream-100 p-6 shadow-2xl shadow-ink/10">
                    <div className="grid grid-cols-3 gap-6">
                      {item.megaMenu.columns.map((col) => (
                        <MegaColumn key={col.heading} column={col} />
                      ))}
                    </div>
                    <div className="mt-5 border-t border-ink/8 pt-4">
                      <Link
                        href={item.href}
                        className="inline-flex items-center gap-1 text-body-sm font-semibold text-red hover:gap-2 transition-all"
                      >
                        View all {item.label.toLowerCase()} <ArrowUpRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden items-center gap-3 lg:flex">
          <Link href="/contact-us" className="btn-primary">
            Start your Growth Journey
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          className="flex h-10 w-10 items-center justify-center rounded-full text-ink lg:hidden"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="fixed inset-0 top-16 z-40 overflow-y-auto bg-cream-100 lg:hidden">
          <nav className="container-site flex flex-col gap-1 py-6">
            {NAV.map((item) => (
              <div key={item.label} className="border-b border-ink/8 py-2">
                {item.megaMenu ? (
                  <>
                    <button
                      className="flex w-full items-center justify-between py-2 text-h5 font-semibold text-ink"
                      onClick={() => setOpenMega(openMega === item.label ? null : item.label)}
                    >
                      {item.label}
                      <ChevronDown className={cn('h-5 w-5 transition-transform', openMega === item.label && 'rotate-180')} />
                    </button>
                    {openMega === item.label && (
                      <div className="pb-3 pl-3">
                        {item.megaMenu.columns.map((col) => (
                          <div key={col.heading} className="py-2">
                            <p className="eyebrow mb-1">{col.heading}</p>
                            {col.links.map((link) => (
                              <Link
                                key={link.href}
                                href={link.href}
                                className="block py-1.5 text-body text-ink/80 hover:text-red"
                              >
                                {link.label}
                              </Link>
                            ))}
                          </div>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <Link href={item.href} className="block py-3 text-h5 font-semibold text-ink">
                    {item.label}
                  </Link>
                )}
              </div>
            ))}
            <div className="pt-6">
              <Link href="/contact-us" className="btn-primary w-full">
                Start your Growth Journey
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}

function MegaColumn({ column }: { column: MenuColumn }) {
  return (
    <div>
      <p className="eyebrow mb-3">{column.heading}</p>
      <ul className="space-y-0.5">
        {column.links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="block rounded-lg px-2 py-1.5 text-body-sm text-ink/75 transition-colors hover:bg-cream-300 hover:text-red"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

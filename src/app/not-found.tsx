import Link from 'next/link'
import { ArrowLeft, Home } from 'lucide-react'

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center">
      <div className="container-site max-w-2xl text-center">
        <p className="eyebrow mb-4 text-red">404 — Page not found</p>
        <h1 className="font-serif text-hero font-semibold tracking-tight text-ink">
          This page took a <span className="editorial-italic text-red">wrong turn</span>.
        </h1>
        <p className="mt-6 text-lead text-ink/65 text-pretty">
          The page you&apos;re looking for may have moved or no longer exists. Let&apos;s get you back on track.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link href="/" className="btn-primary">
            <Home className="h-4 w-4" /> Back home
          </Link>
          <Link href="/services" className="btn-secondary">
            <ArrowLeft className="h-4 w-4" /> Browse services
          </Link>
        </div>
      </div>
    </section>
  )
}

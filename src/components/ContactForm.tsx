'use client'

import { useState, type FormEvent } from 'react'
import { ArrowRight, Check } from 'lucide-react'

const SERVICES = [
  'SEO',
  'AI SEO',
  'Google Ads',
  'Programmatic Advertising',
  'Social Media Marketing',
  'LinkedIn Marketing',
  'Content Marketing',
  'Conversion Rate Optimisation',
  'Data Analytics',
  'Marketing Automation',
  'AI Development & Consultancy',
  'Branding & Communications',
]

type Status = 'idle' | 'submitting' | 'success'

export function ContactForm() {
  const [status, setStatus] = useState<Status>('idle')

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus('submitting')
    // Simulated submission — no backend required.
    window.setTimeout(() => setStatus('success'), 900)
  }

  if (status === 'success') {
    return (
      <div className="flex min-h-[420px] flex-col items-center justify-center rounded-3xl border border-ink/8 bg-cream-100 p-10 text-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-red/10 text-red">
          <Check className="h-7 w-7" />
        </span>
        <h3 className="mt-6 font-serif text-h3 font-semibold text-ink">
          Thanks — we&apos;ll be in touch within one business day.
        </h3>
        <p className="mt-3 max-w-sm text-body text-ink/65">
          A member of our team will review your enquiry and reach out to schedule an
          initial conversation.
        </p>
        <button
          type="button"
          onClick={() => setStatus('idle')}
          className="btn-secondary mt-8"
        >
          Send another message
        </button>
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-ink/8 bg-cream-100 p-6 sm:p-8"
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field label="Name" name="name" type="text" placeholder="Jane Doe" required />
        <Field
          label="Email"
          name="email"
          type="email"
          placeholder="jane@company.com"
          required
        />
      </div>

      <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field
          label="Company"
          name="company"
          type="text"
          placeholder="Acme Pte Ltd"
        />

        <div>
          <label
            htmlFor="service"
            className="block text-body-sm font-medium text-ink"
          >
            Service
          </label>
          <select
            id="service"
            name="service"
            defaultValue=""
            className="mt-2 w-full appearance-none rounded-2xl border border-ink/12 bg-cream-50 px-4 py-3 text-body text-ink transition-colors focus:border-red focus:outline-none focus-visible:ring-2 focus-visible:ring-red/40"
          >
            <option value="" disabled>
              Select a service
            </option>
            {SERVICES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-5">
        <label
          htmlFor="message"
          className="block text-body-sm font-medium text-ink"
        >
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          placeholder="Tell us a little about your goals…"
          className="mt-2 w-full resize-none rounded-2xl border border-ink/12 bg-cream-50 px-4 py-3 text-body text-ink transition-colors placeholder:text-ink/40 focus:border-red focus:outline-none focus-visible:ring-2 focus-visible:ring-red/40"
        />
      </div>

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="btn-primary mt-6 w-full sm:w-auto disabled:cursor-not-allowed disabled:opacity-70"
      >
        {status === 'submitting' ? 'Sending…' : 'Send message'}
        {status !== 'submitting' && <ArrowRight className="h-4 w-4" />}
      </button>
    </form>
  )
}

function Field({
  label,
  name,
  type,
  placeholder,
  required,
}: {
  label: string
  name: string
  type: string
  placeholder?: string
  required?: boolean
}) {
  return (
    <div>
      <label htmlFor={name} className="block text-body-sm font-medium text-ink">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="mt-2 w-full rounded-2xl border border-ink/12 bg-cream-50 px-4 py-3 text-body text-ink transition-colors placeholder:text-ink/40 focus:border-red focus:outline-none focus-visible:ring-2 focus-visible:ring-red/40"
      />
    </div>
  )
}

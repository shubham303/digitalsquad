import { CTABand } from '@/components/ui/CTABand'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Terms of Service | Digital Squad',
  description:
    'Review the Terms of Service for Digital Squad, including service scope, payment terms, client obligations, intellectual property, and limitations of liability.',
}

const CONTACT_EMAIL = 'hello@digitalsquad.com.sg'

export default function TermsOfServicePage() {
  return (
    <>
      {/* ────────── HERO ────────── */}
      <section className="relative overflow-hidden pt-16 sm:pt-20 lg:pt-28">
        <div className="container-site">
          <p className="eyebrow mb-6">
            <span className="text-red">●</span> Legal
          </p>
          <h1 className="max-w-4xl font-serif text-h1 font-semibold tracking-tight text-ink text-balance">
            Terms of Service
          </h1>
          <p className="mt-6 font-mono text-body-sm uppercase tracking-[0.12em] text-ink-slate">
            Effective March 2026 · Last updated March 2026
          </p>
          <p className="mt-6 max-w-2xl text-lead text-ink/70 text-pretty">
            The terms that govern use of the Digital Squad website and form part of the basis of any
            formal engagement with us.
          </p>
        </div>
      </section>

      {/* ────────── TERMS BODY ────────── */}
      <section className="section pt-4 sm:pt-8 lg:pt-12">
        <div className="container-site">
          <div className="prose-ds max-w-3xl">
            <h2>1. Agreement to These Terms</h2>
            <p>
              By accessing or using the Digital Squad website at digitalsquad.com (the
              &ldquo;Site&rdquo;), or by engaging Digital Squad Pte. Ltd. (&ldquo;Digital
              Squad&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;) for services, you
              (&ldquo;Client&rdquo;, &ldquo;you&rdquo;) agree to these Terms of Service.
            </p>
            <p>
              These Terms govern website use and form part of the basis of any formal engagement.
              Specific client engagements are governed by a separate Service Agreement or Statement
              of Work (&ldquo;SOW&rdquo;), which takes precedence over these Terms where there is
              conflict.
            </p>

            <h2>2. Our Services</h2>
            <p>
              Digital Squad provides digital marketing and AI services including, but not limited to:
              paid advertising management, SEO, content marketing, conversion rate optimisation,
              marketing automation, data analytics, automation, and AI development.
            </p>
            <p>
              The specific scope, deliverables, timelines, and fees for your engagement are defined in
              your SOW. Nothing on this website constitutes a binding offer or guarantee of specific
              results.
            </p>

            <h2>3. No Guarantee of Results</h2>
            <p>
              Marketing outcomes are influenced by factors beyond our control, including market
              conditions, competition, platform algorithm changes, and client-side variables. While we
              apply best-practice methodologies and our full expertise to every engagement, Digital
              Squad does not guarantee specific outcomes including traffic volumes, lead quantities,
              conversion rates, or revenue targets unless expressly stated in a signed SOW.
            </p>

            <h2>4. Client Obligations</h2>
            <p>You agree to:</p>
            <ul>
              <li>Provide accurate, complete, and timely information required for us to deliver services</li>
              <li>Grant necessary access to advertising accounts, analytics, CMS, or other platforms</li>
              <li>Review and approve materials within agreed timelines (delays may affect delivery schedules)</li>
              <li>Ensure you have the right to use any creative assets, trademarks, or content provided to us</li>
              <li>Comply with all applicable advertising platform policies and laws</li>
            </ul>

            <h2>5. Intellectual Property</h2>
            <h3>Work Product</h3>
            <p>
              Upon receipt of full payment, all custom deliverables created specifically for your
              engagement (ad copy, content, reports) become your property, unless otherwise stated in
              the SOW.
            </p>
            <h3>Pre-Existing IP and Tools</h3>
            <p>
              Digital Squad retains all rights to its proprietary methodologies, frameworks, AI tools,
              templates, and processes used in the delivery of services. These are not transferred to
              clients.
            </p>
            <h3>Third-Party Assets</h3>
            <p>
              Any third-party assets (stock images, licensed fonts, platform-provided tools) are
              subject to their respective licence terms. Client is responsible for ensuring continued
              compliance with those licences.
            </p>

            <h2>6. Confidentiality</h2>
            <p>
              Both parties agree to keep confidential any non-public, proprietary, or commercially
              sensitive information disclosed during the engagement. This obligation survives
              termination of the engagement for a period of 3 years.
            </p>
            <p>
              This does not apply to information that: (a) is or becomes publicly available through no
              breach of this agreement; (b) was already known to the receiving party; or (c) is
              required to be disclosed by law or regulatory order.
            </p>

            <h2>7. Fees and Payment</h2>
            <p>Fees are specified in your SOW or proposal. Unless otherwise agreed:</p>
            <ul>
              <li>Retainer fees are invoiced monthly in advance</li>
              <li>Project fees follow the payment schedule in the SOW</li>
              <li>Invoices are due within 14 days of issue</li>
              <li>Late payments may incur interest at 1.5% per month</li>
              <li>Digital Squad reserves the right to pause or suspend services for accounts more than 30 days overdue</li>
            </ul>
            <p>
              Third-party ad spend (Google, Meta, etc.) is paid directly by the client or via a
              pre-authorised budget held by Digital Squad, as specified in your SOW. Ad spend is not
              included in agency fees unless explicitly stated.
            </p>

            <h2>8. Website Use</h2>
            <h3>Permitted Use</h3>
            <p>
              The Site is provided for informational purposes. You may not use it to scrape content,
              submit false information, attempt unauthorised access, or distribute malware.
            </p>
            <h3>Accuracy</h3>
            <p>
              We take reasonable care to ensure content on the Site is accurate and current, but make
              no warranty regarding its completeness or accuracy.
            </p>
            <h3>Availability</h3>
            <p>
              We do not warrant that the Site will be available at all times or free from errors. We
              reserve the right to modify, suspend, or discontinue the Site without notice.
            </p>

            <h2>9. Limitation of Liability</h2>
            <p>To the maximum extent permitted by law:</p>
            <ul>
              <li>
                Digital Squad&rsquo;s total liability for any claim arising from services or use of the
                Site is limited to fees paid by you in the 3 months preceding the claim
              </li>
              <li>
                Digital Squad is not liable for indirect, consequential, incidental, or special
                damages, including lost profits, loss of data, or loss of business opportunity, even
                if advised of the possibility of such damages
              </li>
            </ul>
            <p>
              Nothing in these Terms excludes liability for death or personal injury caused by
              negligence, or for fraud or fraudulent misrepresentation.
            </p>

            <h2>10. Indemnification</h2>
            <p>
              You agree to indemnify and hold harmless Digital Squad, its directors, employees, and
              agents from any claims, damages, or expenses (including legal fees) arising from: your
              breach of these Terms; your use of the Site in violation of any law; or any content or
              materials you provide to us that infringe third-party rights.
            </p>

            <h2>11. Termination</h2>
            <p>
              Either party may terminate a service engagement by providing written notice per the
              terms of the relevant SOW (typically 30 days). On termination:
            </p>
            <ul>
              <li>Fees accrued up to the termination date remain payable</li>
              <li>Digital Squad will provide reasonable transition assistance</li>
              <li>Each party will return or destroy confidential information of the other party</li>
            </ul>

            <h2>12. Third-Party Platforms</h2>
            <p>
              Our services involve operating within third-party platforms (Google, Meta, LinkedIn,
              etc.). We are not responsible for changes to these platforms&rsquo; policies,
              algorithms, pricing, or availability, and such changes do not constitute grounds for
              refund or termination.
            </p>

            <h2>13. Governing Law and Dispute Resolution</h2>
            <p>
              These Terms are governed by the laws of Singapore. Any disputes shall first be attempted
              to be resolved through good-faith negotiation. If unresolved within 30 days, disputes
              shall be referred to the Singapore Mediation Centre, or if mediation fails, to the
              courts of Singapore.
            </p>

            <h2>14. Modifications</h2>
            <p>
              We reserve the right to update these Terms at any time. Updates will be posted on this
              page with a revised effective date. Continued use of the Site or engagement of services
              after posting constitutes acceptance of the updated Terms.
            </p>

            <h2>15. Contact</h2>
            <p>
              <strong>Digital Squad Pte. Ltd.</strong>
              <br />
              Email: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
            </p>
          </div>
        </div>
      </section>

      <CTABand />
    </>
  )
}

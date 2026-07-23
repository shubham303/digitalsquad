import { CTABand } from '@/components/ui/CTABand'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Privacy Policy | Digital Squad',
  description:
    'Learn how Digital Squad collects, uses, and protects your personal data across our website and services, including cookies, data retention, and your privacy rights.',
}

const CONTACT_EMAIL = 'hello@digitalsquad.com.sg'

export default function PrivacyPolicyPage() {
  return (
    <>
      {/* ────────── HERO ────────── */}
      <section className="relative overflow-hidden pt-16 sm:pt-20 lg:pt-28">
        <div className="container-site">
          <p className="eyebrow mb-6">
            <span className="text-red">●</span> Legal
          </p>
          <h1 className="max-w-4xl font-serif text-h1 font-semibold tracking-tight text-ink text-balance">
            Privacy Policy
          </h1>
          <p className="mt-6 font-mono text-body-sm uppercase tracking-[0.12em] text-ink-slate">
            Effective March 2026 · Last updated March 2026
          </p>
          <p className="mt-6 max-w-2xl text-lead text-ink/70 text-pretty">
            How Digital Squad collects, uses, stores, and protects personal data submitted to us via
            our websites and during the course of our services.
          </p>
        </div>
      </section>

      {/* ────────── POLICY BODY ────────── */}
      <section className="section pt-4 sm:pt-8 lg:pt-12">
        <div className="container-site">
          <div className="prose-ds max-w-3xl">
            <h2>1. Who We Are</h2>
            <p>
              Digital Squad Pte. Ltd. (&ldquo;Digital Squad&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;,
              &ldquo;our&rdquo;) is a digital marketing and AI development agency headquartered in
              Singapore. We operate websites including digitalsquad.com and associated regional
              domains.
            </p>
            <p>
              This Privacy Policy explains how we collect, use, store, and protect personal data
              submitted to us via our websites and during the course of our services.
            </p>

            <h2>2. What Personal Data We Collect</h2>
            <h3>Information you provide directly</h3>
            <ul>
              <li>Full name</li>
              <li>Business email address</li>
              <li>Phone number</li>
              <li>Company name and role</li>
              <li>Project details submitted via enquiry or booking forms</li>
            </ul>
            <h3>Information collected automatically</h3>
            <ul>
              <li>IP address and approximate location</li>
              <li>Browser type, device type, and operating system</li>
              <li>Pages visited, time on site, referral source</li>
              <li>Click behaviour and scroll depth</li>
              <li>Cookies and similar tracking identifiers (see Section 6)</li>
            </ul>
            <p>
              We do not knowingly collect sensitive personal data such as health, financial, or
              government ID information through our website.
            </p>

            <h2>3. How We Collect Your Data</h2>
            <p>
              We collect personal data through contact and enquiry forms (such as &ldquo;Get a
              Proposal&rdquo; or &ldquo;Request Strategy Session&rdquo;), through analytics tools as
              you browse our website, through advertising platforms when you arrive via paid campaigns
              or are included in remarketing audiences, and through direct communications such as
              email, calls, or meetings.
            </p>

            <h2>4. Why We Use Your Data</h2>
            <p>
              We use your personal data to respond to enquiries, schedule consultations, and provide
              our marketing services. Where relevant, this processing is necessary to perform a
              contract with you or to take steps at your request before entering into one.
            </p>
            <p>
              We may also use your data to send communications about our services, where you have
              given consent or where permitted with an option to opt out.
            </p>
            <p>
              To improve our website, content, and overall user experience, we analyse user behaviour
              and engagement data. This is carried out based on our legitimate interests in
              maintaining and improving our services.
            </p>
            <p>
              We use cookies and tracking technologies to support remarketing and advertising,
              subject to your consent preferences.
            </p>
            <p>We may process personal data where required to comply with legal and regulatory obligations.</p>
            <p>We do not use your data for automated decision-making that produces significant legal effects.</p>

            <h2>5. Third-Party Tools and Service Providers</h2>
            <p>
              We use third-party platforms to operate our website and deliver our services, including
              tools for analytics, advertising and remarketing, scheduling and CRM, and hosting and
              infrastructure.
            </p>
            <p>
              These providers may process data on our behalf or as independent data controllers, and
              operate under their own privacy policies. Where required, we enter into appropriate data
              processing agreements and ensure reasonable safeguards are in place.
            </p>

            <h2>6. Cookies and Tracking Technologies</h2>
            <p>
              We use cookies and similar technologies to remember user preferences, measure website
              performance, understand how visitors interact with our site, and support advertising
              and remarketing efforts.
            </p>
            <p>
              Some cookies are strictly necessary for the site to function, while others are used for
              analytics, marketing, or storing preferences such as language or region. These cookies
              may persist for the duration of your session or for longer periods, typically up to two
              years depending on their purpose.
            </p>
            <p>
              You can manage or withdraw your cookie consent at any time via your browser settings.
              Disabling certain cookies may affect site functionality.
            </p>

            <h2>7. Data Retention</h2>
            <p>We retain personal data only for as long as necessary to fulfil the purposes outlined in this policy.</p>
            <p>
              Website enquiries and lead data are typically retained for up to three years from the
              last interaction. Client records may be retained for up to seven years following the end
              of an engagement to meet legal and accounting requirements. Analytics and cookie data
              are retained according to the settings of the relevant platforms.
            </p>
            <p>When personal data is no longer required, it is securely deleted or anonymised.</p>

            <h2>8. Your Rights</h2>
            <p>
              Under Singapore&rsquo;s Personal Data Protection Act (PDPA), you have the right to
              access and correct your personal data, withdraw consent with reasonable notice, and
              lodge a complaint with the{' '}
              <a
                href="https://www.pdpc.gov.sg"
                target="_blank"
                rel="noopener noreferrer"
              >
                Personal Data Protection Commission
              </a>{' '}
              (pdpc.gov.sg).
            </p>
            <p>
              If you are located in the European Economic Area, you may also have rights under the
              GDPR, including the right to access, correct, or erase your data, request data
              portability, and object to certain types of processing.
            </p>
            <p>
              To exercise your rights, contact us at{' '}
              <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. We aim to respond within 30
              days.
            </p>

            <h2>9. International Data Transfers</h2>
            <p>
              Digital Squad operates across APAC and may transfer personal data to service providers
              located outside Singapore. Where this occurs, we implement appropriate safeguards,
              including contractual protections and ensuring transfers are made to jurisdictions with
              adequate data protection standards.
            </p>

            <h2>10. Data Security</h2>
            <p>
              We implement technical and organisational measures to protect personal data, including
              encrypted transmission (HTTPS/TLS), access controls, and regular security reviews.
            </p>
            <p>
              If a data breach occurs that is likely to result in significant harm, we will notify
              affected individuals and the PDPC in accordance with applicable requirements.
            </p>

            <h2>11. Children&rsquo;s Privacy</h2>
            <p>
              Our website and services are intended for business use. We do not knowingly collect
              personal data from individuals under 18. If you believe such data has been collected,
              please contact us at <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
            </p>

            <h2>12. Links to Third-Party Sites</h2>
            <p>
              Our website may contain links to external sites. We are not responsible for their
              privacy practices and encourage you to review their policies independently.
            </p>

            <h2>13. Changes to This Policy</h2>
            <p>
              We may update this Privacy Policy from time to time. When we do, we will revise the
              &ldquo;Last Updated&rdquo; date at the top of this page. Continued use of our website
              constitutes acceptance of the updated policy.
            </p>

            <h2>14. Contact Us</h2>
            <p>
              <strong>Digital Squad Pte. Ltd.</strong>
              <br />
              Singapore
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

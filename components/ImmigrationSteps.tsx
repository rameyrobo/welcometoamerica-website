import { ArrowRight, ClipboardList, Download, Phone, Video, FileCheck } from 'lucide-react'
import { BOOKING_URL, INTAKE_FORM_URL, INTAKE_PDF_KEY, OFFICE_PHONE, OFFICE_PHONE_DISPLAY } from '@/lib/links'
import { MEDIA_BASE } from '@/lib/media'

/**
 * "Immigration help in three steps" (Inez's video, 2026-12-01). Same three steps as her printed
 * flyer: 1 tell us about yourself, 2 a legal consultation by phone or video to see if you qualify ($50, or
 * free with Medi-Cal through IEHP, L.A. Care or Molina), 3 we prepare your forms. She wants people
 * to know up front that they won't meet her in person first.
 *
 * The home page's "Get Immigration Help" button lands here (/immigration#get-started), and her
 * flyer's QR code can point here too. scroll-mt clears the fixed navbar plus this page's sticky
 * sub-nav, so the heading isn't hidden under them.
 *
 * Step 1 switches from "call us" (what the flyer says today) to her intake form as soon as
 * INTAKE_FORM_URL is set in lib/links.ts.
 */
export default function ImmigrationSteps() {
  const hasForm = Boolean(INTAKE_FORM_URL)

  const steps = [
    {
      icon: hasForm ? ClipboardList : Phone,
      title: 'Tell us about yourself',
      body: hasForm
        ? 'Fill out a short form with your name, address, phone number, email, health plan and the help you need. We’ll contact you to set up your consultation.'
        : `Call ${OFFICE_PHONE_DISPLAY} with your name, phone number and email. We’ll send you an intake form and an eligibility form.`,
      action: hasForm
        ? { label: 'Fill out the form', href: INTAKE_FORM_URL, external: true }
        : { label: `Call ${OFFICE_PHONE_DISPLAY}`, href: `tel:${OFFICE_PHONE}`, external: false },
      download:
        hasForm && INTAKE_PDF_KEY
          ? { label: 'Download the form as a PDF', href: `${MEDIA_BASE}/${INTAKE_PDF_KEY}` }
          : null,
    },
    {
      icon: Video,
      title: 'Legal consultation by phone or video',
      body: 'Talk with a DOJ Accredited Representative by phone or video. They review your case and tell you whether you qualify. The consultation is $50, or free if you have Medi-Cal through IEHP, L.A. Care or Molina.',
      action: { label: 'Book your consultation', href: BOOKING_URL, external: true },
      download: null,
    },
    {
      icon: FileCheck,
      title: 'We prepare your forms',
      body: 'Once you qualify, our team takes on your immigration services and prepares the forms and documents your case needs.',
      action: null,
      download: null,
    },
  ]

  return (
    <section
      id="get-started"
      className="py-16 sm:py-20 bg-white scroll-mt-48"
      aria-labelledby="steps-heading"
    >
      <div className="section-wrapper">
        <div className="max-w-3xl mb-10">
          <span className="eyebrow">
            How it works · <span lang="es">Cómo funciona</span>
          </span>
          <h2 id="steps-heading" className="section-title mb-4">
            Immigration help in three steps.
          </h2>
          <p className="section-subtitle">
            We review every case before we meet with you, so this is where it starts. Services are
            by appointment only.
          </p>
        </div>

        <ol className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map((step, i) => {
            const Icon = step.icon
            return (
              <li key={step.title} className="card flex flex-col">
                <div className="flex items-center gap-3 mb-5">
                  <span
                    className="inline-flex size-10 items-center justify-center rounded-full bg-navy text-white font-display text-lg"
                    aria-hidden="true"
                  >
                    {i + 1}
                  </span>
                  <Icon className="size-6 text-terracotta-700" aria-hidden="true" />
                </div>
                <h3 className="font-display text-2xl text-navy font-medium mb-3">
                  <span className="sr-only">Step {i + 1}: </span>
                  {step.title}
                </h3>
                <p className="text-ink/75 leading-relaxed flex-1">{step.body}</p>
                {step.action && (
                  <a
                    href={step.action.href}
                    {...(step.action.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className="link-arrow mt-6 self-start"
                  >
                    {step.action.label}
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </a>
                )}
                {step.download && (
                  <a
                    href={step.download.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-arrow mt-3 self-start"
                  >
                    {step.download.label}
                    <Download className="size-4" aria-hidden="true" />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                )}
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}

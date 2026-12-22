import { ArrowRight, ClipboardList, Download, Phone, Video, FileCheck } from 'lucide-react'
import { BOOKING_URL, INTAKE_EMAIL, INTAKE_PDF_KEY_EN, INTAKE_PDF_KEY_ES, OFFICE_PHONE, OFFICE_PHONE_DISPLAY } from '@/lib/links'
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
 * Step 1 is her fillable PDF, downloaded and emailed back (her choice, 2026-12-17: the online form
 * is no longer offered). Since 2026-12-22 there is one PDF per language, each linked in its own
 * language. With either key empty it falls back to "call us".
 */
export default function ImmigrationSteps() {
  const hasPdf = Boolean(INTAKE_PDF_KEY_EN && INTAKE_PDF_KEY_ES)

  const steps = [
    {
      icon: hasPdf ? ClipboardList : Phone,
      title: 'Tell us about yourself',
      titleEs: 'Cuéntenos sobre usted',
      bodyEs: hasPdf
        ? `Descargue el formulario de consulta, llénelo y envíelo por correo electrónico a ${INTAKE_EMAIL}. Nos comunicaremos con usted para programar su consulta.`
        : `Llame al ${OFFICE_PHONE_DISPLAY} y denos su nombre, número de teléfono y correo electrónico. Le enviaremos un formulario de admisión y un formulario de elegibilidad.`,
      body: hasPdf
        ? `Download the consultation form, fill it out, and email it to ${INTAKE_EMAIL}. We’ll contact you to set up your consultation.`
        : `Call ${OFFICE_PHONE_DISPLAY} with your name, phone number and email. We’ll send you an intake form and an eligibility form.`,
      action: hasPdf
        ? null
        : { label: `Call ${OFFICE_PHONE_DISPLAY}`, labelEs: `Llame al ${OFFICE_PHONE_DISPLAY}`, href: `tel:${OFFICE_PHONE}`, external: false },
      downloads: hasPdf
        ? [
            { label: 'Download the form in English (PDF)', lang: 'en', href: `${MEDIA_BASE}/${INTAKE_PDF_KEY_EN}` },
            { label: 'Descargue el formulario en español (PDF)', lang: 'es', href: `${MEDIA_BASE}/${INTAKE_PDF_KEY_ES}` },
          ]
        : [],
    },
    {
      icon: Video,
      title: 'Legal consultation by phone or video',
      titleEs: 'Consulta legal por teléfono o video',
      bodyEs: 'Hable por teléfono o video con un Representante Acreditado por el Departamento de Justicia (DOJ). Revisará su caso y le dirá si califica. La consulta cuesta $50, o es gratis si tiene Medi-Cal con IEHP, L.A. Care o Molina.',
      body: 'Talk with a DOJ Accredited Representative by phone or video. They review your case and tell you whether you qualify. The consultation is $50, or free if you have Medi-Cal through IEHP, L.A. Care or Molina.',
      action: { label: 'Book your consultation', labelEs: 'Haga su cita', href: BOOKING_URL, external: true },
      downloads: [],
    },
    {
      icon: FileCheck,
      title: 'We prepare your forms',
      titleEs: 'Preparamos sus formas',
      bodyEs: 'Una vez que se determine su elegibilidad, nuestro equipo le brindará los servicios de inmigración y preparará las formas y documentos necesarios para su caso.',
      body: 'Once you qualify, our team takes on your immigration services and prepares the forms and documents your case needs.',
      action: null,
      downloads: [],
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
          {/* Spanish on this section only (Inez, 2026-12-18): same steps, her flyer's wording where
              it fits. */}
          <div lang="es" className="mt-6 border-l-2 border-terracotta/40 pl-4">
            <p className="font-display text-2xl text-navy font-medium mb-2">
              Ayuda de inmigración en tres pasos.
            </p>
            <p className="font-body text-ink/70 leading-relaxed">
              Revisamos cada caso antes de reunirnos con usted, así que aquí es donde empieza.
              Servicios solo con cita.
            </p>
          </div>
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
                <p className="text-ink/75 leading-relaxed">{step.body}</p>
                <div lang="es" className="mt-4 pt-4 border-t border-ink/10 flex-1">
                  <h4 className="font-display text-lg text-navy font-medium mb-2">
                    <span className="sr-only">Paso {i + 1}: </span>
                    {step.titleEs}
                  </h4>
                  <p className="text-ink/75 leading-relaxed">{step.bodyEs}</p>
                </div>
                {step.action && (
                  <a
                    href={step.action.href}
                    {...(step.action.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className="link-arrow mt-6 self-start"
                  >
                    <span>
                      {step.action.label} · <span lang="es">{step.action.labelEs}</span>
                    </span>
                    <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
                  </a>
                )}
                {step.downloads.map((d, j) => (
                  <a
                    key={d.href}
                    href={d.href}
                    hrefLang={d.lang}
                    lang={d.lang}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`link-arrow ${step.action || j > 0 ? 'mt-3' : 'mt-6'} self-start`}
                  >
                    <span>{d.label}</span>
                    <Download className="size-4 shrink-0" aria-hidden="true" />
                    <span className="sr-only">{d.lang === 'es' ? ' (se abre en una pestaña nueva)' : ' (opens in a new tab)'}</span>
                  </a>
                ))}
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}

/**
 * Links to Welcome to America's own outside services, kept in one place so a change is one line.
 */

/** Inez's Microsoft Bookings page: "Immigration Legal Consultation / Consulta Legal de Inmigracion",
 *  30 min, virtual. Opens without a Microsoft account ("Continue as guest"). Set 2026-11-20. */
export const BOOKING_URL =
  'https://bookings.cloud.microsoft/bookwithme/user/4aea79ff973446b28dda305cf054e0fc@welcometoamericaservices.com/meetingtype/Gi8GOFAb8UaCdYhVBMRfKw2?anonymous&ismsaljsauthenabled'

/**
 * Step 1 of "Immigration help in three steps" (Inez's 12-01 video): her Microsoft Form,
 * "Application for Immigration Services / Aplicacion para Servicios de Inmigracion", in their
 * Microsoft 365. Read 2026-12-04, it opens without a sign-in and asks 12 questions: how they heard
 * of us, name, address, phone number, email, a minor's parent or guardian, health plan, Medi-Cal number, insurance
 * member number, power of attorney, the help needed, and phone / video / in-person for the
 * consultation. It holds health-plan data, so it lives in their tenant (under Microsoft's BAA),
 * never on our servers.
 *
 * It must be a "Collect responses → Anyone can respond" link (forms.office.com/r/… or
 * forms.cloud.microsoft/…). While it is empty, step 1 says what her printed flyer says: call us.
 * Set 2026-12-04. Not linked from the site since 2026-12-17 (the PDF below replaced it); kept
 * here in case it comes back.
 */
export const INTAKE_FORM_URL = 'https://forms.cloud.microsoft/r/43MGth9xRy'

if (
  INTAKE_FORM_URL &&
  !/^https:\/\/forms\.(office\.com|cloud\.microsoft)\/(r\/|e\/|pages\/responsepage\.aspx\?id=)/i.test(INTAKE_FORM_URL)
) {
  throw new Error(`INTAKE_FORM_URL is not a public Microsoft Forms link: "${INTAKE_FORM_URL}"`)
}

/**
 * Step 1 is Inez's fillable consultation attestation, one PDF in English and one in Spanish (her
 * 2026-12-20 versions, replacing the single bilingual form from 12-17). The files live in the media
 * bucket (lib/media.ts), never in this repo. A new version of a form goes up under a new key, and
 * its line here changes with it.
 */
/** Where the finished PDF goes: the address printed on the form's last page. */
export const INTAKE_EMAIL = 'inez@welcometoamericaservices.com'

export const INTAKE_PDF_KEY_EN = 'forms/wta-immigration-consultation-attestation-2027-en.pdf'
export const INTAKE_PDF_KEY_ES = 'forms/wta-immigration-consultation-attestation-2027-es.pdf'

export const OFFICE_PHONE = '8449826374'
export const OFFICE_PHONE_DISPLAY = '844-982-6374'

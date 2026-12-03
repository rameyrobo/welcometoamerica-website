/**
 * Links to Welcome to America's own outside services, kept in one place so a change is one line.
 */

/** Inez's Microsoft Bookings page: "Immigration Legal Consultation / Consulta Legal de Inmigracion",
 *  30 min, virtual. Opens without a Microsoft account ("Continue as guest"). Set 2026-11-20. */
export const BOOKING_URL =
  'https://bookings.cloud.microsoft/bookwithme/user/4aea79ff973446b28dda305cf054e0fc@welcometoamericaservices.com/meetingtype/Gi8GOFAb8UaCdYhVBMRfKw2?anonymous&ismsaljsauthenabled'

/**
 * Step 1 of "Immigration help in three steps" (Inez's 12-01 video): a Microsoft Form in their
 * Microsoft 365 that asks name, address, phone, health plan, Medi-Cal yes/no and services needed,
 * with responses in Excel. It holds health-plan data, so it lives in their tenant (under Microsoft's
 * BAA), never on our servers.
 *
 * Paste her form's "Collect responses → Anyone can respond" link here (forms.office.com/r/… or
 * forms.cloud.microsoft/…). While it is empty, step 1 says what her printed flyer says: call us.
 */
export const INTAKE_FORM_URL = ''

if (
  INTAKE_FORM_URL &&
  !/^https:\/\/forms\.(office\.com|cloud\.microsoft)\/(r\/|e\/|pages\/responsepage\.aspx\?id=)/i.test(INTAKE_FORM_URL)
) {
  throw new Error(`INTAKE_FORM_URL is not a public Microsoft Forms link: "${INTAKE_FORM_URL}"`)
}

export const OFFICE_PHONE = '8449826374'
export const OFFICE_PHONE_DISPLAY = '844-982-6374'

// Shared sign-up state: the newsletter tick (on by default outside the EU/EEA/UK, the same on the welcome page and in
// the sign-up dialog)
// and "Continue with Google", which leaves the page for Google and comes back signed in (see app/google_auth.py).
import { useSyncExternalStore } from 'react'
import { toast } from 'sonner'
import { session } from './store'

/** EU, EEA and UK visitors (GDPR / UK GDPR): a pre-ticked box is not valid consent there, so the newsletter box starts
 * unticked. Read from the device's time zone (no IP lookup). Errs strict: every Europe/* zone, the EU's outermost
 * regions, Cyprus, Iceland and an unknown time zone all count. */
const EU_UK_TZ =
  /^(Europe\/.+|Atlantic\/(Canary|Madeira|Azores|Faroe|Reykjavik)|Asia\/(Nicosia|Famagusta)|Arctic\/Longyearbyen|Indian\/(Reunion|Mayotte)|America\/(Guadeloupe|Martinique|Cayenne|Marigot))$/

export function needsOptIn(tz?: string): boolean {
  try {
    const zone = tz ?? Intl.DateTimeFormat().resolvedOptions().timeZone
    return !zone || EU_UK_TZ.test(zone)
  } catch {
    return true
  }
}

/** whether the newsletter box starts ticked for this visitor */
export const NEWSLETTER_DEFAULT = !needsOptIn()

let newsletter = NEWSLETTER_DEFAULT
const subs = new Set<() => void>()

export const newsletterPref = {
  get: () => newsletter,
  set(v: boolean) {
    newsletter = v
    subs.forEach((f) => f())
  },
}

export function useNewsletterPref() {
  const v = useSyncExternalStore(
    (cb) => (subs.add(cb), () => subs.delete(cb)),
    () => newsletter,
  )
  return [v, newsletterPref.set] as const
}

export function continueWithGoogle() {
  if (session.google !== 'on') {
    toast('Google sign-in is being set up. Use your email for now.', { duration: 6000 })
    return
  }
  location.href = `/api/auth/google/start?newsletter=${newsletter ? 1 : 0}`
}

/** messages for /#/welcome?auth=<reason> (where the Google callback sends people when it cannot sign them in) */
export const AUTH_PROBLEMS: Record<string, string> = {
  google_cancelled: 'Google sign-in was cancelled.',
  google_expired: 'That sign-in took too long. Please try again.',
  google_failed: 'Google sign-in did not work. Please try again.',
  google_unverified: 'That Google account has no verified email address.',
  google_unavailable: 'Google sign-in is being set up. Use your email for now.',
  email_exists: 'You already have an account with that email. Sign in with your password.',
}

/** a username suggestion from an email address (the person can change it before signing up) */
export function suggestUsername(email: string) {
  const local = (email.split('@')[0] || '')
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9._-]+/g, '.')
    .replace(/[._-]{2,}/g, '.')
    .replace(/^[._-]+|[._-]+$/g, '')
    .slice(0, 24)
  return local.length >= 3 ? local : ''
}

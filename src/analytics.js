import { industries } from './pages.js'

// Local event only. An approved listener can subscribe before the app mounts.
// Confirmed bookings must come from calendar records, never a browser redirect.
export function marketingEvent(event, page) {
  const query = new URLSearchParams(location.search)
  const source =
    ['email', 'google', 'linkedin', 'outreach'].find((value) => value === query.get('utm_source')) ||
    (!document.referrer
      ? 'direct'
      : new URL(document.referrer).origin === location.origin
        ? 'internal'
        : 'referral')
  const campaign = industries.find((item) => item.slug === query.get('utm_campaign'))?.slug || 'other'
  window.dispatchEvent(new CustomEvent('zivo:marketing', { detail: { event, page, source, campaign } }))
}

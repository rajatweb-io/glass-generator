/**
 * Loads Cloudflare Web Analytics (no cookies, no personal data) when a beacon
 * token is configured. Does nothing in development or when the token is empty.
 */
export function initAnalytics(token = import.meta.env.VITE_CF_BEACON_TOKEN): boolean {
  if (!token || import.meta.env.DEV) return false
  if (document.querySelector('script[data-cf-beacon]')) return true

  const script = document.createElement('script')
  script.defer = true
  script.src = 'https://static.cloudflareinsights.com/beacon.min.js'
  script.dataset.cfBeacon = JSON.stringify({ token })
  document.head.appendChild(script)
  return true
}

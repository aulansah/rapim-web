const dtf = new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })

export const fmtDateTime = (iso) => (iso ? dtf.format(new Date(iso)) : '')

export function fmtDistance(m) {
  if (m == null) return '-'
  return m < 1000 ? `${Math.round(m)} m` : `${(m / 1000).toFixed(1)} km`
}

// Maps the app's deep links (rapim://app/<path>) to web routes.
export function deepLinkToRoute(link) {
  if (!link || !link.startsWith('rapim://app/')) return null
  const path = link.slice('rapim://app/'.length)
  const map = {
    rundown: '/rundown', feedback: '/feedback', attendance: '/attendance', presence: '/presence', maps: '/maps', news: '/news',
    askboe: '/ask', gallery: '/gallery', content: '/content', selfie: '/selfie', notifications: '/notifications', settings: '/settings', help: '/help',
  }
  return map[path.split('/')[0]] || '/'
}

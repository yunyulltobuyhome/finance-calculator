import { PAGE_DATES } from '../data/pageDates.js'

// 'Aug 2026' for a route, from git history rather than a hand-typed claim.
export function editedLabel(route) {
  const iso = PAGE_DATES[route.endsWith('/') ? route : route + '/']
  if (!iso) return ''
  return new Date(iso + 'T00:00:00Z').toLocaleDateString('en-GB', { month: 'short', year: 'numeric', timeZone: 'UTC' })
}

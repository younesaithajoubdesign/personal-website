export function formatDate(iso, locale = 'en-US') {
  if (!iso) return ''
  return new Date(iso).toLocaleDateString(locale, { year: 'numeric', month: 'long', day: 'numeric' })
}

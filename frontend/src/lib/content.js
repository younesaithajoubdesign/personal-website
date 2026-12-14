/**
 * Couche d'accès au contenu.
 * Le CMS (PHP, InfinityFree) publie le contenu en fichiers JSON ; le front ne fait
 * que les lire. Changer de source (autre CDN, autre API) = modifier ce fichier seulement.
 */
const BASE_URL = (import.meta.env.VITE_CONTENT_BASE_URL ?? '/content').replace(/\/$/, '')

const cache = new Map()

export async function getContent(path, { signal } = {}) {
  if (cache.has(path)) return cache.get(path)

  const response = await fetch(`${BASE_URL}/${path}.json`, { signal })

  // Un fichier absent peut être réécrit en index.html (fallback SPA) : on vérifie le type.
  const isJson = response.headers.get('content-type')?.includes('json')
  if (response.status === 404 || (response.ok && !isJson)) {
    throw new Response('Not found', { status: 404 })
  }
  if (!response.ok) {
    throw new Error(`Impossible de charger « ${path} » (${response.status}).`)
  }

  const data = await response.json()
  cache.set(path, data)
  return data
}

export const content = {
  site: (opts) => getContent('site', opts),
  about: (opts) => getContent('about', opts),
  projects: (opts) => getContent('projects', opts),
  project: (slug, opts) => getContent(`projects/${slug}`, opts),
  gallery: (opts) => getContent('gallery', opts),
  articles: (opts) => getContent('articles', opts),
  article: (slug, opts) => getContent(`articles/${slug}`, opts),
}

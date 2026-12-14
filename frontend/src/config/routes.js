/**
 * Chemins des routes publiques — à utiliser partout au lieu d'écrire les URL à la main.
 */
export const ROUTES = {
  home: '/',
  about: '/about',
  portfolio: '/portfolio',
  projects: '/portfolio/projects',
  gallery: '/portfolio/gallery',
  project: (slug) => `/portfolio/project/${slug}`,
  blog: '/blog',
  article: (slug) => `/blog/${slug}`,
  contact: '/contact',
}

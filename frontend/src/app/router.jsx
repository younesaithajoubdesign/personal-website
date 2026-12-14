import { createBrowserRouter } from 'react-router'
import RootLayout from '@/layouts/RootLayout.jsx'
import ErrorPage from '@/pages/ErrorPage.jsx'
import PageLoader from '@/components/ui/PageLoader.jsx'
import { content } from '@/lib/content.js'

/**
 * Chaque page est chargée à la demande (code splitting).
 * Un module de page exporte `default` (le composant) et éventuellement `loader`.
 */
const page = (importer) => async () => {
  const module = await importer()
  return { Component: module.default, loader: module.loader }
}

export const router = createBrowserRouter([
  {
    path: '/',
    Component: RootLayout,
    ErrorBoundary: ErrorPage,
    HydrateFallback: PageLoader,
    loader: ({ request }) => content.site({ signal: request.signal }),
    id: 'root',
    children: [
      {
        // Route sans chemin : une erreur dans une page garde le header et le footer.
        ErrorBoundary: ErrorPage,
        children: [
          { index: true, lazy: page(() => import('@/pages/HomePage.jsx')) },
          { path: 'about', lazy: page(() => import('@/pages/AboutPage.jsx')) },
          {
            path: 'portfolio',
            children: [
              { index: true, lazy: page(() => import('@/pages/PortfolioPage.jsx')) },
              { path: 'projects', lazy: page(() => import('@/pages/ProjectsPage.jsx')) },
              { path: 'gallery', lazy: page(() => import('@/pages/GalleryPage.jsx')) },
              { path: 'project/:slug', lazy: page(() => import('@/pages/ProjectPage.jsx')) },
            ],
          },
          {
            path: 'blog',
            children: [
              { index: true, lazy: page(() => import('@/pages/BlogPage.jsx')) },
              { path: ':slug', lazy: page(() => import('@/pages/ArticlePage.jsx')) },
            ],
          },
          { path: 'contact', lazy: page(() => import('@/pages/ContactPage.jsx')) },
          { path: '*', lazy: page(() => import('@/pages/NotFoundPage.jsx')) },
        ],
      },
    ],
  },
])

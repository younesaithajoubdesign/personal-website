import { ROUTES } from './routes'

export const MAIN_NAV = [
  { label: 'Home', to: ROUTES.home, end: true },
  { label: 'About', to: ROUTES.about },
  {
    label: 'Portfolio',
    to: ROUTES.portfolio,
    children: [
      { label: 'Projects', to: ROUTES.projects, description: 'UX/UI case studies' },
      { label: 'Gallery', to: ROUTES.gallery, description: 'Graphic, 3D and visual works' },
    ],
  },
  { label: 'Blog', to: ROUTES.blog },
]

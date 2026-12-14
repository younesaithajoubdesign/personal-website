import { Link } from 'react-router'
import PageHeader from '@/components/ui/PageHeader.jsx'
import { ROUTES } from '@/config/routes.js'
import { pageTitle } from '@/lib/meta.js'

const ENTRIES = [
  {
    to: ROUTES.projects,
    title: 'Projects',
    text: 'UX/UI case studies: research, ideation, prototyping and development.',
    accent: 'bg-blue text-white',
  },
  { to: ROUTES.gallery, title: 'Gallery', text: 'Graphic design, 3D and visual works.', accent: 'bg-yellow' },
]

export default function PortfolioPage() {
  return (
    <>
      <title>{pageTitle('Portfolio')}</title>
      <PageHeader title="Portfolio" />
      <div className="container-page grid gap-6 pb-24 md:grid-cols-2">
        {ENTRIES.map((e) => (
          <Link key={e.to} to={e.to} className={`group rounded-2xl p-10 ${e.accent}`}>
            <h2 className="text-title">
              {e.title} <span aria-hidden="true">↗</span>
            </h2>
            <p className="mt-3 opacity-80">{e.text}</p>
          </Link>
        ))}
      </div>
    </>
  )
}

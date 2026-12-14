import { useLoaderData, useSearchParams } from 'react-router'
import PageHeader from '@/components/ui/PageHeader.jsx'
import ProjectCard from '@/components/content/ProjectCard.jsx'
import { content } from '@/lib/content.js'
import { pageTitle } from '@/lib/meta.js'

export const loader = ({ request }) => content.projects({ signal: request.signal })

/** Le filtre est dans l'URL (?category=…) : une vue filtrée peut être partagée. */
export default function ProjectsPage() {
  const { items, categories } = useLoaderData()
  const [params, setParams] = useSearchParams()
  const active = params.get('category')
  const visible = active ? items.filter((p) => p.category === active) : items

  const select = (category) => setParams(category ? { category } : {}, { preventScrollReset: true })

  return (
    <>
      <title>{pageTitle('Projects')}</title>
      <PageHeader title="My Projects" />
      <div className="container-page grid gap-10 pb-24 md:grid-cols-[1fr_2.5fr]">
        <nav aria-label="Filter projects" className="md:sticky md:top-8 md:self-start">
          <ul className="flex flex-wrap gap-x-4 gap-y-1 md:flex-col">
            {[{ slug: null, label: 'All' }, ...categories].map((c) => (
              <li key={c.slug ?? 'all'}>
                <button
                  type="button"
                  aria-pressed={active === c.slug}
                  onClick={() => select(c.slug)}
                  className={`underline-offset-4 hover:underline ${active === c.slug ? 'underline' : ''}`}
                >
                  {c.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>
        <div className="space-y-16">
          <p className="sr-only" aria-live="polite">
            {visible.length} projects shown
          </p>
          {visible.map((project) => (
            <ProjectCard key={project.slug} project={project} size="lg" />
          ))}
          {visible.length === 0 && <p className="text-black/60">No project in this category yet.</p>}
        </div>
      </div>
    </>
  )
}

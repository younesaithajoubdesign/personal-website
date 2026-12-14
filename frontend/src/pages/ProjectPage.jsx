import { Link, useLoaderData } from 'react-router'
import BlockRenderer from '@/components/blocks/BlockRenderer.jsx'
import Media from '@/components/ui/Media.jsx'
import { TagList } from '@/components/ui/Tag.jsx'
import { ROUTES } from '@/config/routes.js'
import { content } from '@/lib/content.js'
import { pageTitle } from '@/lib/meta.js'

export const loader = ({ params, request }) => content.project(params.slug, { signal: request.signal })

export default function ProjectPage() {
  const project = useLoaderData()

  return (
    <article className="pb-24">
      <title>{pageTitle(project.title)}</title>
      <meta name="description" content={project.summary} />

      <header className="container-page pt-16 pb-10">
        <Link to={ROUTES.projects} className="text-sm text-black/60 hover:underline">
          ← All projects
        </Link>
        <h1 className="text-display mt-6">{project.title}</h1>
        <p className="mt-6 max-w-2xl text-lg text-black/80">{project.summary}</p>
        <dl className="mt-8 grid gap-6 sm:grid-cols-4">
          {[
            ['Role', project.role],
            ['Year', project.year],
            ['Context', project.context],
          ].map(([k, v]) =>
            v ? (
              <div key={k}>
                <dt className="text-sm text-black/60">{k}</dt>
                <dd>{v}</dd>
              </div>
            ) : null,
          )}
          {project.tools?.length > 0 && (
            <div>
              <dt className="mb-1 text-sm text-black/60">Tools</dt>
              <dd>
                <TagList items={project.tools} label="Tools" />
              </dd>
            </div>
          )}
        </dl>
      </header>

      <div className="container-page">
        <Media image={project.cover} className="w-full" eager />
      </div>

      <div className="container-page mt-16 max-w-4xl">
        <BlockRenderer blocks={project.blocks} />
      </div>
    </article>
  )
}

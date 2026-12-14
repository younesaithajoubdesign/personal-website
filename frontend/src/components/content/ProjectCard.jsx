import { Link } from 'react-router'
import Media from '@/components/ui/Media.jsx'
import { ROUTES } from '@/config/routes.js'

export default function ProjectCard({ project, size = 'md' }) {
  const href = ROUTES.project(project.slug)
  return (
    <article className="group space-y-3">
      <Link to={href} tabIndex={-1} aria-hidden="true" className="block overflow-hidden rounded-card">
        <Media image={project.cover} className="w-full transition-transform duration-500 group-hover:scale-[1.02]" />
      </Link>
      <div>
        <h3 className={size === 'lg' ? 'text-2xl' : 'text-lg font-semibold'}>
          <Link to={href} className="hover:underline">
            {project.title}
          </Link>
        </h3>
        <p className="mt-1 text-black/75">{project.summary}</p>
      </div>
    </article>
  )
}

import { Link } from 'react-router'

export default function SectionHeading({ id, title, action }) {
  return (
    <div className="mb-8 flex items-end justify-between gap-4">
      <h2 id={id} className="text-title font-semibold">
        {title}
      </h2>
      {action && (
        <Link to={action.to} className="rounded-md px-2 py-0.5 text-sm ring-1 ring-black/20 hover:ring-black">
          {action.label} ↗
        </Link>
      )}
    </div>
  )
}

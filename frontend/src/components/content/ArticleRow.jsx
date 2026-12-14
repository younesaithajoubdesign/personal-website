import { Link } from 'react-router'
import { ROUTES } from '@/config/routes.js'
import { formatDate } from '@/lib/format.js'

export default function ArticleRow({ article }) {
  return (
    <article className="relative grid gap-2 border-b border-black/15 py-5 sm:grid-cols-[140px_1fr_auto] sm:gap-6">
      <time dateTime={article.publishedAt} className="text-sm text-black/60">
        {formatDate(article.publishedAt)}
      </time>
      <div>
        <h3 className="text-lg font-semibold">
          <Link to={ROUTES.article(article.slug)} className="after:absolute after:inset-0 hover:underline">
            {article.title}
          </Link>
        </h3>
        <p className="text-black/75">{article.excerpt}</p>
      </div>
      <span aria-hidden="true" className="hidden size-8 place-items-center rounded-full ring-1 ring-black/25 sm:grid">
        ↗
      </span>
    </article>
  )
}

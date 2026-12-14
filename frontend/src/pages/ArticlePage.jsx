import { Link, useLoaderData } from 'react-router'
import BlockRenderer from '@/components/blocks/BlockRenderer.jsx'
import { ROUTES } from '@/config/routes.js'
import { content } from '@/lib/content.js'
import { formatDate } from '@/lib/format.js'
import { pageTitle } from '@/lib/meta.js'

export const loader = ({ params, request }) => content.article(params.slug, { signal: request.signal })

export default function ArticlePage() {
  const article = useLoaderData()
  return (
    <article className="container-page max-w-3xl pt-16 pb-24">
      <title>{pageTitle(article.title)}</title>
      <meta name="description" content={article.excerpt} />
      <Link to={ROUTES.blog} className="text-sm text-black/60 hover:underline">
        ← Blog
      </Link>
      <header className="mt-6 mb-12">
        <time dateTime={article.publishedAt} className="text-sm text-black/60">
          {formatDate(article.publishedAt)}
        </time>
        <h1 className="mt-2 text-5xl leading-tight font-semibold tracking-tight">{article.title}</h1>
        <p className="mt-4 text-xl text-black/75">{article.excerpt}</p>
      </header>
      <BlockRenderer blocks={article.blocks} />
    </article>
  )
}

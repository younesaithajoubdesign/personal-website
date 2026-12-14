import { useLoaderData } from 'react-router'
import PageHeader from '@/components/ui/PageHeader.jsx'
import ArticleRow from '@/components/content/ArticleRow.jsx'
import { content } from '@/lib/content.js'
import { pageTitle } from '@/lib/meta.js'

export const loader = ({ request }) => content.articles({ signal: request.signal })

export default function BlogPage() {
  const { items } = useLoaderData()
  return (
    <>
      <title>{pageTitle('Blog')}</title>
      <PageHeader title="Blog" intro="Articles, ideas and visions on interaction design, accessibility and the web." />
      <div className="container-page pb-24">
        {items.map((article) => (
          <ArticleRow key={article.slug} article={article} />
        ))}
      </div>
    </>
  )
}

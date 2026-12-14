import { useLoaderData, useSearchParams } from 'react-router'
import PageHeader from '@/components/ui/PageHeader.jsx'
import Media from '@/components/ui/Media.jsx'
import { content } from '@/lib/content.js'
import { pageTitle } from '@/lib/meta.js'

export const loader = ({ request }) => content.gallery({ signal: request.signal })

export default function GalleryPage() {
  const { items, categories } = useLoaderData()
  const [params, setParams] = useSearchParams()
  const active = params.get('type')
  const visible = active ? items.filter((w) => w.type === active) : items

  return (
    <>
      <title>{pageTitle('Gallery')}</title>
      <PageHeader title="My Works" />
      <div className="container-page pb-24">
        <nav aria-label="Filter works" className="mb-8">
          <ul className="flex flex-wrap gap-4">
            {[{ slug: null, label: 'All' }, ...categories].map((c) => (
              <li key={c.slug ?? 'all'}>
                <button
                  type="button"
                  aria-pressed={active === c.slug}
                  onClick={() => setParams(c.slug ? { type: c.slug } : {}, { preventScrollReset: true })}
                  className={`underline-offset-4 hover:underline ${active === c.slug ? 'underline' : ''}`}
                >
                  {c.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        {/* Grille « masonry » en colonnes CSS. Lightbox + commentaires : étape suivante. */}
        <ul className="gap-4 sm:columns-2 lg:columns-4">
          {visible.map((work) => (
            <li key={work.id} className="mb-6 break-inside-avoid">
              <figure>
                <Media
                  image={work.image}
                  ratio={work.ratio ?? 'aspect-[4/5]'}
                  className="w-full"
                  sizes="(min-width: 1024px) 25vw, 50vw"
                />
                <figcaption className="mt-2">
                  <span className="block text-lg">{work.title}</span>
                  <span className="block text-sm text-black/60">{work.typeLabel}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}

import Media from '@/components/ui/Media.jsx'

export function HeadingBlock({ data }) {
  const Tag = data.level === 3 ? 'h3' : 'h2'
  return <Tag className={Tag === 'h2' ? 'text-title font-semibold' : 'text-xl font-semibold'}>{data.text}</Tag>
}

/** Texte en paragraphes (séparés par une ligne vide). Pas de HTML brut : pas de risque XSS. */
export function TextBlock({ data }) {
  return (
    <div className="space-y-4 text-lg leading-relaxed text-black/85">
      {String(data.text ?? '')
        .split(/\n{2,}/)
        .map((p, i) => (
          <p key={i}>{p}</p>
        ))}
    </div>
  )
}

export function ImageBlock({ data }) {
  return (
    <figure className="space-y-2">
      <Media image={data.image} sizes="(min-width: 1024px) 960px, 100vw" />
      {data.caption && <figcaption className="text-sm text-black/60">{data.caption}</figcaption>}
    </figure>
  )
}

export function QuoteBlock({ data }) {
  return (
    <blockquote className="border-l-4 border-blue pl-5 text-xl">
      <p>“{data.text}”</p>
      {data.source && <footer className="mt-2 text-sm text-black/60">— {data.source}</footer>}
    </blockquote>
  )
}

export function ListBlock({ data }) {
  const Tag = data.ordered ? 'ol' : 'ul'
  return (
    <Tag className={`space-y-1 pl-6 text-lg ${data.ordered ? 'list-decimal' : 'list-disc'}`}>
      {data.items?.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </Tag>
  )
}

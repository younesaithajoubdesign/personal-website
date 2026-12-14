import Media from '@/components/ui/Media.jsx'

/** Modèles UX prédéfinis : persona, carte d'empathie, mind map. */

export function PersonaBlock({ data }) {
  const sections = [
    ['Goals', data.goals],
    ['Frustrations', data.frustrations],
    ['Needs', data.needs],
  ].filter(([, items]) => items?.length)

  return (
    <article className="grid gap-6 rounded-card bg-paper p-6 sm:grid-cols-[180px_1fr] sm:p-8">
      <div className="space-y-3">
        <Media image={data.photo} ratio="aspect-square" className="w-full" />
        <div>
          <p className="text-xs tracking-wide text-black/50 uppercase">Persona</p>
          <h3 className="text-xl font-semibold">{data.name}</h3>
          <p className="text-black/70">
            {[data.age && `${data.age} y.o.`, data.occupation].filter(Boolean).join(' · ')}
          </p>
        </div>
      </div>
      <div className="space-y-5">
        {data.quote && <p className="text-lg italic">“{data.quote}”</p>}
        {data.bio && <p className="text-black/80">{data.bio}</p>}
        <div className="grid gap-5 sm:grid-cols-3">
          {sections.map(([title, items]) => (
            <div key={title}>
              <h4 className="mb-2 font-semibold">{title}</h4>
              <ul className="list-disc space-y-1 pl-5 text-black/80">
                {items.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </article>
  )
}

const EMPATHY_QUADRANTS = [
  ['says', 'Says', 'bg-blue/10'],
  ['thinks', 'Thinks', 'bg-yellow/30'],
  ['does', 'Does', 'bg-green/15'],
  ['feels', 'Feels', 'bg-pink/35'],
]

export function EmpathyMapBlock({ data }) {
  return (
    <section className="space-y-3" aria-label={`Empathy map${data.subject ? ` — ${data.subject}` : ''}`}>
      {data.subject && <h3 className="text-xl font-semibold">Empathy map — {data.subject}</h3>}
      <div className="grid gap-3 sm:grid-cols-2">
        {EMPATHY_QUADRANTS.map(([key, label, bg]) => (
          <div key={key} className={`rounded-card p-5 ${bg}`}>
            <h4 className="mb-2 font-semibold">{label}</h4>
            <ul className="list-disc space-y-1 pl-5">
              {(data[key] ?? []).map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}

function MindNode({ node }) {
  return (
    <li>
      <span className="inline-block rounded-md bg-paper px-3 py-1 ring-1 ring-black/10">{node.label}</span>
      {node.children?.length > 0 && (
        <ul className="mt-2 ml-4 space-y-2 border-l border-black/15 pl-4">
          {node.children.map((child, i) => (
            <MindNode key={i} node={child} />
          ))}
        </ul>
      )}
    </li>
  )
}

/** Mind map rendue en arbre accessible (une version graphique pourra remplacer ce rendu). */
export function MindMapBlock({ data }) {
  return (
    <section aria-label="Mind map" className="rounded-card bg-black/3 p-6">
      <ul className="space-y-2">
        <MindNode node={data.root ?? { label: 'Topic' }} />
      </ul>
    </section>
  )
}

import { BLOCKS } from './registry.js'

export default function BlockRenderer({ blocks = [] }) {
  return (
    <div className="space-y-10">
      {blocks.map((block, index) => {
        const Component = BLOCKS[block.type]
        if (!Component) {
          return import.meta.env.DEV ? (
            <p key={block.id ?? index} className="rounded-md bg-orange/20 p-3 text-sm">
              Bloc inconnu : « {block.type} » — ajoute-le dans components/blocks/registry.js
            </p>
          ) : null
        }
        return <Component key={block.id ?? index} data={block.data ?? {}} />
      })}
    </div>
  )
}

export default function Tag({ children }) {
  return <span className="inline-block rounded-full bg-black/8 px-3 py-0.5 text-sm">{children}</span>
}

export function TagList({ items = [], label }) {
  if (!items.length) return null
  return (
    <ul className="flex flex-wrap gap-2" aria-label={label}>
      {items.map((item) => (
        <li key={item}>
          <Tag>{item}</Tag>
        </li>
      ))}
    </ul>
  )
}

import { useRouteLoaderData } from 'react-router'

const YEAR = new Date().getFullYear()

export default function Footer() {
  const site = useRouteLoaderData('root')

  return (
    <footer className="container-page flex flex-col items-center gap-3 py-10 text-sm text-black/70">
      {site?.socials?.length > 0 && (
        <ul className="flex gap-4">
          {site.socials.map((s) => (
            <li key={s.url}>
              <a href={s.url} target="_blank" rel="noreferrer" className="hover:underline">
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      )}
      <p>
        © {YEAR} {site?.owner?.name ?? 'Younes Ait Hajoub'}. All rights reserved
      </p>
    </footer>
  )
}

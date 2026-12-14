import { Link } from 'react-router'

/** Remplace le contenu par ton logo SVG (monogramme). */
export default function Logo() {
  return (
    <Link to="/" aria-label="Younes Ait Hajoub — home" className="text-lg font-semibold tracking-tight">
      YAH
    </Link>
  )
}

import { ButtonLink } from '@/components/ui/Button.jsx'
import { pageTitle } from '@/lib/meta.js'

export default function NotFoundPage() {
  return (
    <div className="container-page py-32">
      <title>{pageTitle('Page not found')}</title>
      <p className="text-display">404</p>
      <p className="mt-4 text-lg">This page doesn’t exist (or not anymore).</p>
      <ButtonLink to="/" className="mt-8">
        Back to home
      </ButtonLink>
    </div>
  )
}

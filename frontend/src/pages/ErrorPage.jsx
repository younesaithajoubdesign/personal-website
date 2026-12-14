import { isRouteErrorResponse, Link, useRouteError } from 'react-router'

/** Affichée si une page ou son contenu échoue (ex. JSON introuvable). */
export default function ErrorPage() {
  const error = useRouteError()
  const notFound = isRouteErrorResponse(error) && error.status === 404

  return (
    <div className="mx-auto max-w-xl px-5 py-32">
      <h1 className="text-5xl font-semibold">{notFound ? 'Not found' : 'Something went wrong'}</h1>
      <p className="mt-4 text-black/70">
        {notFound ? 'This content doesn’t exist.' : 'The content could not be loaded. Please try again later.'}
      </p>
      {import.meta.env.DEV && !notFound && (
        <pre className="mt-6 overflow-auto rounded-md bg-black/5 p-4 text-sm">{String(error?.message ?? error)}</pre>
      )}
      <Link to="/" className="mt-8 inline-block underline">
        Back to home
      </Link>
    </div>
  )
}

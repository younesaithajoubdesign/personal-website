import { useState } from 'react'
import { useRouteLoaderData } from 'react-router'
import Button from '@/components/ui/Button.jsx'
import PageHeader from '@/components/ui/PageHeader.jsx'
import { pageTitle } from '@/lib/meta.js'

const field = 'w-full rounded-md bg-paper px-4 py-2.5 ring-1 ring-black/15 focus:ring-blue focus:outline-none'

/** Formulaire géré par Netlify Forms (aucun serveur à maintenir). */
export default function ContactPage() {
  const site = useRouteLoaderData('root')
  const [status, setStatus] = useState('idle') // idle | sending | sent | error

  async function handleSubmit(event) {
    event.preventDefault()
    const form = event.currentTarget
    setStatus('sending')
    const body = new URLSearchParams(new FormData(form)).toString()
    try {
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body,
      })
      if (!res.ok) throw new Error()
      setStatus('sent')
      form.reset()
    } catch {
      setStatus('error')
    }
  }

  return (
    <>
      <title>{pageTitle('Contact')}</title>
      <PageHeader
        title="Contact Me"
        intro="Internship, job, freelance project or just a conversation about interaction design — write to me."
      />

      <div className="container-page grid gap-12 pb-24 md:grid-cols-[1fr_2fr]">
        <div className="space-y-2">
          {site?.owner?.email && (
            <p>
              <a className="underline" href={`mailto:${site.owner.email}`}>
                {site.owner.email}
              </a>
            </p>
          )}
          {site?.owner?.location && <p className="text-black/70">{site.owner.location}</p>}
        </div>

        {status === 'sent' ? (
          <p role="status" className="rounded-card bg-green/20 p-6 text-lg">
            Thank you! Your message was sent — I’ll answer soon.
          </p>
        ) : (
          <form name="contact" method="POST" onSubmit={handleSubmit} className="grid gap-5">
            <input type="hidden" name="form-name" value="contact" />
            <p hidden>
              <label>
                Don’t fill this out: <input name="bot-field" />
              </label>
            </p>
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="grid gap-1.5">
                Name
                <input name="name" required autoComplete="name" className={field} />
              </label>
              <label className="grid gap-1.5">
                Email
                <input type="email" name="email" required autoComplete="email" className={field} />
              </label>
            </div>
            <label className="grid gap-1.5">
              Subject
              <input name="subject" className={field} />
            </label>
            <label className="grid gap-1.5">
              Message
              <textarea name="message" required rows={6} className={field} />
            </label>
            {status === 'error' && (
              <p role="alert" className="text-orange">
                Sending failed. Please try again or email me directly.
              </p>
            )}
            <div>
              <Button type="submit" size="lg" disabled={status === 'sending'}>
                {status === 'sending' ? 'Sending…' : 'Send message'}
              </Button>
            </div>
          </form>
        )}
      </div>
    </>
  )
}

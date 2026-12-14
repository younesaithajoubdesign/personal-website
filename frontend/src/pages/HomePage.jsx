import { useLoaderData, useRouteLoaderData } from 'react-router'
import { ButtonLink } from '@/components/ui/Button.jsx'
import Media from '@/components/ui/Media.jsx'
import SectionHeading from '@/components/ui/SectionHeading.jsx'
import ProjectCard from '@/components/content/ProjectCard.jsx'
import ArticleRow from '@/components/content/ArticleRow.jsx'
import { ROUTES } from '@/config/routes.js'
import { content } from '@/lib/content.js'
import { pageTitle } from '@/lib/meta.js'

export async function loader({ request }) {
  const [projects, articles] = await Promise.all([
    content.projects({ signal: request.signal }),
    content.articles({ signal: request.signal }),
  ])
  return {
    featured: projects.items.filter((p) => p.featured).slice(0, 2),
    latestArticles: articles.items.slice(0, 3),
  }
}

export default function HomePage() {
  const site = useRouteLoaderData('root')
  const { featured, latestArticles } = useLoaderData()
  const { hero, intro } = site.home

  return (
    <>
      <title>{pageTitle()}</title>

      <section className="container-page grid items-center gap-10 py-12 md:grid-cols-2">
        <div>
          <h1 className="text-5xl font-semibold tracking-tight">{hero.greeting}</h1>
          <p className="mt-3 text-lg">{hero.tagline}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <ButtonLink to={ROUTES.projects}>Explore my projects</ButtonLink>
            <ButtonLink to={ROUTES.contact} variant="secondary">
              Contact me
            </ButtonLink>
          </div>
        </div>
        <Media
          image={hero.portrait}
          ratio="aspect-[4/5]"
          className="w-full grayscale"
          eager
          sizes="(min-width: 768px) 50vw, 100vw"
        />
      </section>

      <section className="container-page py-20" aria-labelledby="selected-projects">
        <SectionHeading
          id="selected-projects"
          title="My selected projects"
          action={{ to: ROUTES.projects, label: 'All projects' }}
        />
        <div className="grid gap-8 md:grid-cols-2">
          {featured.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>

      <section className="container-page grid items-center gap-10 py-20 md:grid-cols-2" aria-labelledby="who-am-i">
        <Media
          image={intro.photo}
          ratio="aspect-[5/4]"
          className="w-full grayscale"
          sizes="(min-width: 768px) 50vw, 100vw"
        />
        <div>
          <h2 id="who-am-i" className="text-title font-semibold">
            Who am I?
          </h2>
          <p className="mt-4 text-black/80">{intro.text}</p>
          <ButtonLink to={ROUTES.about} variant="secondary" size="sm" className="mt-5">
            Know more ↗
          </ButtonLink>
        </div>
      </section>

      <section className="container-page py-20" aria-labelledby="latest-articles">
        <SectionHeading
          id="latest-articles"
          title="My latest articles"
          action={{ to: ROUTES.blog, label: 'My blog' }}
        />
        {latestArticles.map((article) => (
          <ArticleRow key={article.slug} article={article} />
        ))}
      </section>

      <section className="container-page py-20">
        <div className="rounded-2xl bg-black px-6 py-16 text-center text-white">
          <h2 className="text-title font-semibold sm:text-5xl">Let’s build something together</h2>
          <p className="mt-4 text-white/80">
            I’m open to internships, freelance projects, collaborations and creative conversations.
          </p>
          <ButtonLink to={ROUTES.contact} variant="inverse" size="lg" className="mt-8">
            Let’s talk
          </ButtonLink>
        </div>
      </section>
    </>
  )
}

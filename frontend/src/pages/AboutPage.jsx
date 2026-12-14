import { useLoaderData } from 'react-router'
import PageHeader from '@/components/ui/PageHeader.jsx'
import { TagList } from '@/components/ui/Tag.jsx'
import { content } from '@/lib/content.js'
import { pageTitle } from '@/lib/meta.js'

export const loader = ({ request }) => content.about({ signal: request.signal })

const SECTIONS = [
  ['skills', 'Skills'],
  ['tools', 'Tools'],
  ['experience', 'Experience'],
  ['studies', 'Studies'],
  ['soft-skills', 'Soft skills'],
]

export default function AboutPage() {
  const about = useLoaderData()

  return (
    <>
      <title>{pageTitle('About')}</title>
      <PageHeader title="About Me" />

      <div className="container-page grid gap-10 pb-24 md:grid-cols-[1fr_2.5fr]">
        <nav aria-label="On this page" className="md:sticky md:top-8 md:self-start">
          <ul className="flex flex-wrap gap-x-4 gap-y-1 md:flex-col">
            {SECTIONS.map(([id, label]) => (
              <li key={id}>
                <a href={`#${id}`} className="hover:underline">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="space-y-20">
          <p className="max-w-2xl text-lg">{about.intro}</p>

          <section id="skills" aria-labelledby="skills-title" className="scroll-mt-8">
            <h2 id="skills-title" className="text-title mb-6">
              {about.skillsTitle}
            </h2>
            <div className="grid gap-2 sm:grid-cols-3">
              {about.disciplines.map((d) => (
                <div key={d.title} className="bg-paper p-4">
                  <h3 className="mb-2 text-xl">{d.title}</h3>
                  <ul>
                    {d.items.map((i) => (
                      <li key={i}>{i}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section id="tools" aria-labelledby="tools-title" className="scroll-mt-8">
            <h2 id="tools-title" className="text-title mb-6">
              Tools
            </h2>
            <div className="grid gap-8 sm:grid-cols-3">
              {about.tools.map((group) => (
                <div key={group.title}>
                  <h3 className="mb-2">{group.title}</h3>
                  <TagList items={group.items} label={group.title} />
                </div>
              ))}
            </div>
          </section>

          <section id="experience" aria-labelledby="experience-title" className="scroll-mt-8">
            <h2 id="experience-title" className="text-title mb-6">
              Experience
            </h2>
            <ol className="space-y-10">
              {about.experience.map((xp) => (
                <li key={xp.title}>
                  <div className="mb-2 flex flex-wrap items-center gap-3">
                    <span className="rounded-full px-3 py-0.5 text-sm ring-1 ring-black">{xp.period}</span>
                    <h3 className="text-xl font-semibold">{xp.title}</h3>
                  </div>
                  <ul className="space-y-1 text-black/85">
                    {xp.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </section>

          <section id="studies" aria-labelledby="studies-title" className="scroll-mt-8">
            <h2 id="studies-title" className="text-title mb-6">
              Studies
            </h2>
            <ol className="space-y-4">
              {about.studies.map((s) => (
                <li key={s.title}>
                  <span className="text-sm text-black/60">{s.period}</span>
                  <h3 className="text-lg font-semibold">{s.title}</h3>
                  <p className="text-black/75">{s.school}</p>
                </li>
              ))}
            </ol>
          </section>

          <section id="soft-skills" aria-labelledby="soft-title" className="scroll-mt-8">
            <h2 id="soft-title" className="text-title mb-6">
              Soft skills
            </h2>
            <TagList items={about.softSkills} label="Soft skills" />
          </section>
        </div>
      </div>
    </>
  )
}

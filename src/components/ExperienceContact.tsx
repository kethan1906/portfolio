import { ExternalLink, Mail, Phone } from 'lucide-react'
import { linkedProfiles, missingProfiles } from '../content/areas'
import { experience } from '../content/experience'
import { profile, showPlaceholders } from '../content/profile'
import { Chips, Edge, GitHubMark, ToAdd } from './ui'

export function Experience() {
  if (!experience.length && !showPlaceholders) return null
  return (
    <section id="experience" className="bg-soil-dark pb-20">
      <Edge above="var(--color-deep)" seed={5} />
      <div className="wrap pt-12 sm:pt-16">
        <h2>Experience base</h2>
        <div className="mt-8 space-y-8">
          {experience.map((e) => (
            <article key={e.organization + e.title} className="slab grid gap-x-10 gap-y-5 bg-[#5f412f] p-6 sm:p-8 md:grid-cols-[260px_minmax(0,1fr)]">
              <div><h3>{e.title}</h3><p className="mt-2 font-semibold">{e.organization}</p><p>{e.period}</p></div>
              <div className="space-y-4">
                <ul className="list-disc space-y-1 pl-5">{[...e.responsibilities, ...e.outcomes].map((r) => <li key={r}>{r}</li>)}</ul>
                <Chips items={e.technologies} dark />
              </div>
            </article>
          ))}
          {!experience.length && <ToAdd>Internships: organisation, title, dates, what I did, technologies and results.</ToAdd>}
        </div>
      </div>
    </section>
  )
}

export function Contact() {
  const { github, linkedin, email, phone } = profile.links
  return (
    <footer id="contact" className="bg-[#17585a] pb-10">
      <Edge above={experience.length || showPlaceholders ? 'var(--color-soil-dark)' : 'var(--color-deep)'} seed={9} />
      <div className="wrap space-y-10 pt-12 sm:pt-16">
        <div>
          <h2>Step through and say hello</h2>
          <p className="mt-5 max-w-[52ch] text-lg">Hiring for backend, data or AI work, or building something at a hackathon? Send me a message.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a className="btn btn-sun" href={linkedin} target="_blank" rel="noreferrer">Message me on LinkedIn <ExternalLink size={19} aria-hidden="true" /></a>
            <a className="btn btn-stone" href={github} target="_blank" rel="noreferrer"><GitHubMark size={20} /> GitHub</a>
            {email && <a className="btn btn-stone" href={`mailto:${email}`}><Mail size={20} aria-hidden="true" /> {email}</a>}
            {phone && <a className="btn btn-stone" href={`tel:${phone.replaceAll(' ', '')}`}><Phone size={20} aria-hidden="true" /> {phone}</a>}
          </div>
          {!email && <div className="mt-6"><ToAdd>My email address.</ToAdd></div>}
        </div>
        <div>
          {linkedProfiles.length > 0 && <><h3>Coding profiles</h3><ul className="mt-4 flex flex-wrap gap-x-6">{linkedProfiles.map((p) => <li key={p.name}><a className="inline-block py-1.5 underline decoration-glow decoration-2 underline-offset-4" href={p.url} target="_blank" rel="noreferrer">{p.name}{p.handle && `, ${p.handle}`}</a></li>)}</ul></>}
          {missingProfiles.length > 0 && <div className="mt-6"><ToAdd>Links to {missingProfiles.map((p) => p.name).join(', ')}.</ToAdd></div>}
        </div>
      </div>
      <p className="wrap mt-14 border-t-2 border-white/20 pt-5 text-[15px]">{profile.fullName}. The block world is drawn in code for this site and is not affiliated with Mojang or Microsoft.</p>
    </footer>
  )
}

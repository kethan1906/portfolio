import { useState } from 'react'
import { projects } from '../content/projects'
import { learning, skillSets } from '../content/skills'
import { blip } from '../lib'
import { Item } from './Item'
import { Edge } from './ui'

const nameOf = (slug: string) => projects.find((p) => p.slug === slug)?.name ?? slug

export function Skills() {
  const [picked, setPicked] = useState(skillSets[0].skills[0])
  const set = skillSets.find((g) => g.skills.includes(picked)) ?? skillSets[0]
  return (
    <section id="skills" className="bg-deep pb-24">
      <Edge above="#6b1d2a" seed={11} />
      <div className="wrap pt-12 sm:pt-16">
        <h2>Knowledge library</h2>
        <p className="mt-4 max-w-[60ch] text-lg">The core of what I build with. Pick a skill to see how I used it and where.</p>

        <div className="mt-10 grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_330px]">
          <aside className="slab sticky top-3 z-10 flex gap-5 bg-[#6b4527] p-5 lg:order-2 lg:block" aria-live="polite">
            <div className="grid size-16 shrink-0 place-items-center bg-black/35 lg:mb-4 lg:size-24 lg:[&_svg]:size-16"><Item icon={set.icon} color={set.color} /></div>
            <div>
              <h3>{picked.name}</h3>
              <p className="mt-2 leading-snug">{picked.note}</p>
              <ul className="mt-2 flex flex-wrap gap-x-4 lg:mt-4 lg:block">
                {picked.seenIn.map((slug) => <li key={slug}><a className="inline-block py-1 font-semibold underline decoration-gold decoration-2 underline-offset-4" href={`#project-${slug}`}>{nameOf(slug)}</a></li>)}
              </ul>
            </div>
          </aside>
          <div className="lg:order-1">
            <div className="grid gap-5 md:grid-cols-2">
              {skillSets.map((g) => (
                <div key={g.name} className="slab bg-[#22262d] p-5">
                  <div className="mb-4 flex items-center gap-3"><Item icon={g.icon} color={g.color} /><h3>{g.name}</h3></div>
                  <ul className="grid grid-cols-2 gap-2">
                    {g.skills.map((s) => (
                      <li key={s.name}>
                        <button aria-pressed={picked === s} onClick={() => { blip(); setPicked(s) }}
                          className={`min-h-14 w-full px-3 py-2 text-left font-semibold leading-tight shadow-[inset_3px_3px_0_rgb(0_0_0/0.35),inset_-3px_-3px_0_rgb(255_255_255/0.12)] ${picked === s ? 'bg-sun text-[#23150a]' : 'bg-[#343942] hover:bg-[#434a55]'}`}>
                          {s.name}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            {learning.length > 0 && <p className="mt-6"><span className="font-semibold text-sun">Now learning:</span> {learning.join(', ')}</p>}
          </div>
        </div>
      </div>
    </section>
  )
}

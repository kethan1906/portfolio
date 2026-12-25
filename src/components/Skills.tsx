import { useState } from 'react'
import { projects } from '../content/projects'
import { skills } from '../content/skills'
import type { Skill, SkillGroup } from '../content/types'
import { blip } from '../lib'
import { Item } from './Item'
import { Edge } from './ui'

const nameOf = (slug: string) => projects.find((p) => p.slug === slug)?.name ?? slug

function Slot({ s, on, pick }: { s: Skill; on: boolean; pick: (s: Skill) => void }) {
  return (
    <li>
      <button aria-pressed={on} onClick={() => { blip(); pick(s) }}
        className={`flex h-full w-full flex-col items-center gap-2 p-3 text-center text-[15px] leading-tight shadow-[inset_3px_3px_0_rgb(0_0_0/0.35),inset_-3px_-3px_0_rgb(255_255_255/0.12)] ${on ? 'bg-sun text-[#23150a]' : 'bg-[#2d3138] hover:bg-[#3b4049]'}`}>
        <Item group={s.group} color={s.color} dim={s.level === 'learning' && !on} />{s.name}
      </button>
    </li>
  )
}

export function Skills() {
  const [picked, setPicked] = useState<Skill>(skills[0])
  const shown = skills.filter((s) => s.level === 'demonstrated')
  const groups = [...new Set(shown.map((s) => s.group))] as SkillGroup[]
  const grid = 'grid grid-cols-[repeat(auto-fill,minmax(116px,1fr))] gap-2'
  return (
    <section id="skills" className="bg-deep pb-24">
      <Edge above="#6b1d2a" seed={11} />
      <div className="wrap pt-12 sm:pt-16">
        <h2>Knowledge library</h2>
        <p className="mt-4 max-w-[60ch] text-lg">No percentages. Pick an item to see which project proves it.</p>

        <div className="mt-10 grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_330px]">
          <aside className="slab sticky top-3 z-10 flex gap-5 bg-[#6b4527] p-5 lg:order-2 lg:block" aria-live="polite">
            <div className="grid size-16 shrink-0 place-items-center bg-black/35 lg:mb-4 lg:size-24 lg:[&_svg]:size-16"><Item group={picked.group} color={picked.color} /></div>
            <div>
              <h3>{picked.name}</h3>
              <p className="mt-1 text-[#f9dcae]">{{ demonstrated: 'Demonstrated in a project', working: 'Working knowledge', learning: 'Currently working on, as part of AI engineering' }[picked.level]}</p>
              {picked.note && <p className="mt-2 leading-snug">{picked.note}</p>}
              {picked.seenIn ? (
                <ul className="mt-2 flex flex-wrap gap-x-4 lg:mt-4 lg:block">
                  {picked.seenIn.map((slug) => <li key={slug}><a className="inline-block py-1 font-semibold underline decoration-gold decoration-2 underline-offset-4" href={`#project-${slug}`}>{nameOf(slug)}</a></li>)}
                </ul>
              ) : !picked.note && picked.level !== 'learning' && <p className="mt-2 leading-snug">No project to show yet.</p>}
            </div>
          </aside>
          <div className="space-y-12 lg:order-1">
            <div>
              <h3 className="text-glow">Demonstrated in projects</h3>
              <div className="mt-5 grid gap-x-8 gap-y-7 xl:grid-cols-2">
                {groups.map((g) => (
                  <div key={g}><h4 className="mb-2 font-semibold">{g}</h4><ul className={grid}>{shown.filter((s) => s.group === g).map((s) => <Slot key={s.name} s={s} on={picked === s} pick={setPicked} />)}</ul></div>
                ))}
              </div>
            </div>
            <div className="grid gap-x-8 gap-y-12 xl:grid-cols-2">
              <div><h3 className="mb-4 text-gold">Working knowledge</h3><ul className={grid}>{skills.filter((s) => s.level === 'working').map((s) => <Slot key={s.name} s={s} on={picked === s} pick={setPicked} />)}</ul></div>
              <div><h3 className="text-sun">Currently working on</h3><p className="mt-1 mb-4">AI engineering</p><ul className={grid}>{skills.filter((s) => s.level === 'learning').map((s) => <Slot key={s.name} s={s} on={picked === s} pick={setPicked} />)}</ul></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

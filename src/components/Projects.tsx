import { projects } from '../content/projects'
import type { Project } from '../content/types'
import { asset, blip } from '../lib'
import { Edge } from './ui'

const SPANS = ['lg:col-span-7', 'lg:col-span-5']

function Card({ p, big, span }: { p: Project; big: boolean; span: string }) {
  return (
    <a href={`#project-${p.slug}`} onClick={() => blip('open')} className={`group slab flex flex-col bg-[#5f412f] hover:bg-[#6c4b37] ${span}`}>
      <div className="relative m-2 mb-0 flex justify-center overflow-hidden bg-(--window)">
        <img src={asset(`images/builds/${p.build}.webp`)} width={960} height={800} loading="lazy" alt="" className={`w-auto object-contain transition-transform duration-300 group-hover:-translate-y-2 ${big ? 'h-64 sm:h-80' : 'h-60'}`} />
        {p.live && <span className="absolute top-0 right-0 bg-glow px-2.5 pt-1 pb-1.5 font-pixel text-xl leading-none text-[#0c2623]">Live demo</span>}
      </div>
      <div className="flex flex-1 flex-col p-5 pb-6">
        <h3 className={big ? 'text-[2.4rem]' : ''}>{p.name}</h3>
        <p className="mt-1 text-[15px] text-[#f3d9b8]">{p.kind}</p>
        <p className="mt-3 leading-snug">{p.line}</p>
        {p.proof && <p className="mt-4 flex items-center gap-3"><strong className="shrink-0 font-pixel text-4xl leading-none font-normal text-gold">{p.proof.value}</strong><span className="text-[15px] leading-snug">{p.proof.label}</span></p>}
        <p className="mt-auto pt-5 text-[15px] text-[#f3d9b8]">{p.stack.slice(0, 4).join(', ')}</p>
        <span className="mt-3 font-pixel text-2xl leading-none underline decoration-sun decoration-3 underline-offset-6">Look inside</span>
      </div>
    </a>
  )
}

export function Projects() {
  return (
    <section id="projects" className="bg-soil pb-24">
      <Edge above="var(--color-grass)" seed={3} />
      <div className="wrap pt-12 sm:pt-16">
        <h2>Project world</h2>
        <p className="mt-4 max-w-[60ch] text-lg">Every build is a real repository. Open one to see the problem, how it works, what was hard and what it still cannot do.</p>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-12">
          {projects.map((p, i) => <Card key={p.slug} p={p} big={i < 2} span={SPANS[i] ?? 'lg:col-span-6'} />)}
        </div>
      </div>
    </section>
  )
}

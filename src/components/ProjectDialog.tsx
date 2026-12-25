import { ExternalLink, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { projects } from '../content/projects'
import { asset } from '../lib'
import { Lightbox } from './Lightbox'
import { Chips, GitHubMark, ToAdd } from './ui'

const List = ({ items }: { items: string[] }) => (
  <ul className="space-y-2">{items.map((i) => <li key={i} className="relative pl-6 before:absolute before:top-[0.55em] before:left-0 before:size-2.5 before:bg-grass-light">{i}</li>)}</ul>
)

export function ProjectDialog({ slug, onClose }: { slug: string; onClose: () => void }) {
  const p = projects.find((q) => q.slug === slug)
  const box = useRef<HTMLDialogElement>(null)
  const [shot, setShot] = useState<number | null>(null)
  useEffect(() => {
    const d = box.current
    if (!d) return
    if (!d.open) d.showModal()
    d.scrollTop = 0
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [slug])
  useEffect(() => { if (!p) onClose() }, [p, onClose])
  if (!p) return null
  const next = projects[(projects.indexOf(p) + 1) % projects.length]

  return (
    <dialog ref={box} aria-labelledby="project-name" onClose={onClose} onClick={(e) => { if (e.target === box.current) onClose() }}
      className="m-auto h-dvh w-full overflow-y-auto overscroll-contain bg-stone-dark text-chalk sm:h-[min(92dvh,1000px)] sm:w-[min(1040px,94vw)]">
      <div className="sticky top-0 z-20 h-0">
        <button onClick={onClose} className="btn btn-dark absolute top-3 right-3 !min-h-11 !px-3 !py-2" aria-label="Close project"><X size={24} /></button>
      </div>
      <div className="grid items-end bg-(--window) sm:grid-cols-[1fr_minmax(0,420px)]">
        <div className="order-2 bg-black/55 p-5 sm:order-1 sm:self-stretch sm:p-9">
          <h2 id="project-name" className="text-[clamp(2.6rem,6vw,4rem)]">{p.name}</h2>
          <p className="mt-3 text-lg leading-snug">{p.line}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            {p.live && <a className="btn btn-sun" href={p.live.url} target="_blank" rel="noreferrer">Open live demo <ExternalLink size={19} aria-hidden="true" /></a>}
            <a className="btn btn-stone" href={p.repo} target="_blank" rel="noreferrer"><GitHubMark size={20} /> View code</a>
          </div>
          {p.live?.note && <p className="mt-3 text-[15px]">{p.live.note}</p>}
        </div>
        <img src={asset(`images/builds/${p.build}.webp`)} width={960} height={800} alt="" className="order-1 mx-auto max-h-64 w-auto object-contain sm:order-2 sm:max-h-none sm:w-full" />
      </div>

      <div className="space-y-11 p-5 pb-10 sm:p-9">
        <div className="grid gap-8 md:grid-cols-2">
          <section><h3>The problem</h3><p className="mt-3">{p.problem}</p></section>
          <section><h3>The goal</h3><p className="mt-3">{p.objective}</p></section>
        </div>
        {p.shots.length > 0 && (
          <section aria-label="Screenshots">
            <ul className="rail flex gap-4 pb-3">
              {p.shots.map((s, i) => (
                <li key={s.src} className="w-[min(560px,84%)] shrink-0 snap-start">
                  <button onClick={() => setShot(i)} className="block w-full bg-black/30 p-1.5" aria-label={`View larger: ${s.caption}`}>
                    <img src={asset(s.src)} alt={s.caption} loading="lazy" className="aspect-[16/10] w-full bg-white object-contain" />
                  </button>
                  <p className="mt-2 text-[15px]">{s.caption}</p>
                </li>
              ))}
            </ul>
          </section>
        )}
        <section>
          <h3>How it works</h3><p className="mt-3 max-w-[70ch]">{p.description}</p>
          <ol className="mt-5 grid gap-2 sm:grid-cols-3">
            {p.architecture.map((a, i) => <li key={a} className="slab flex items-center gap-3 bg-[#454a53] px-4 py-3 leading-snug"><span className="font-pixel text-3xl leading-none text-gold">{i + 1}</span>{a}</li>)}
          </ol>
        </section>
        <section><h3 className="mb-4">Built with</h3><Chips items={p.stack} /></section>
        <div className="grid gap-9 md:grid-cols-2">
          <section><h3 className="mb-4">What it does</h3><List items={p.features} /></section>
          <section><h3 className="mb-4">Under the hood</h3><List items={p.details} /></section>
        </div>
        <section>
          <h3 className="mb-4">What was hard</h3>
          <dl className="grid gap-x-9 gap-y-6 md:grid-cols-2">{p.challenges.map((c) => <div key={c.title}><dt className="font-semibold text-gold">{c.title}</dt><dd className="mt-1">{c.text}</dd></div>)}</dl>
        </section>
        {p.contribution ? <section><h3>My part</h3><p className="mt-3 max-w-[70ch]">{p.contribution}</p></section> : <ToAdd>My part in {p.name}, in my own words.</ToAdd>}
        {p.limits && <section><h3 className="mb-4">What it cannot do yet</h3><List items={p.limits} /></section>}
        <a className="btn btn-dark" href={`#project-${next.slug}`}>Next build: {next.name}</a>
      </div>
      {shot !== null && <Lightbox items={p.shots.map((s) => ({ src: s.src, alt: s.caption, caption: s.caption }))} index={shot} onIndex={setShot} onClose={() => setShot(null)} />}
    </dialog>
  )
}

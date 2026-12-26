import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { projects } from '../content/projects'
import { asset } from '../lib'
import { Lightbox } from './Lightbox'
import { paint } from './Work'

const List = ({ items }: { items: string[] }) => <ul className="lines">{items.map((i) => <li key={i}>{i}</li>)}</ul>

export function ProjectPage({ slug, onClose }: { slug: string; onClose: () => void }) {
  const p = projects.find((q) => q.slug === slug)
  const box = useRef<HTMLDialogElement>(null)
  const [shot, setShot] = useState<number | null>(null)
  useLayoutEffect(() => {
    const d = box.current
    if (!d) return
    if (!d.open) d.showModal()
    d.scrollTop = 0
    document.documentElement.style.overflow = 'hidden'
    return () => { document.documentElement.style.overflow = '' }
  }, [slug])
  useEffect(() => { if (!p) onClose() }, [p, onClose])
  if (!p) return null
  const next = projects[(projects.indexOf(p) + 1) % projects.length]

  return (
    <dialog ref={box} className="project" aria-labelledby="project-name" style={paint(p)} onCancel={(e) => { if (e.target === box.current) { e.preventDefault(); onClose() } }} onClose={(e) => { if (e.target === box.current) onClose() }}>
      <header className="project-top">
        <button className="close" onClick={onClose}>Close</button>
        <h2 id="project-name" className={p.name.length > 12 ? 'long' : undefined}>{p.name}</h2>
        <div className="project-intro">
          <p className="card-line">{p.line}</p>
          <div>
            {p.fact && <p>{p.fact}</p>}
            <p className="links">
              {p.live && <a href={p.live.url} target="_blank" rel="noreferrer">Live demo</a>}
              <a href={p.repo} target="_blank" rel="noreferrer">Code</a>
            </p>
            {p.live?.note && <p className="note">{p.live.note}</p>}
          </div>
        </div>
      </header>

      <div className="project-body">
        {p.shots.length > 0 && (
          <ul className="shots" aria-label="Screenshots" tabIndex={0}>
            {p.shots.map((s, i) => (
              <li key={s.src}><button onClick={() => setShot(i)} aria-label={`View larger: ${s.caption}`}><img src={asset(s.src)} alt="" loading="lazy" /></button><p>{s.caption}</p></li>
            ))}
          </ul>
        )}
        <div className="pair">
          <section><h3>The problem</h3><p>{p.problem}</p></section>
          <section><h3>The goal</h3><p>{p.objective}</p></section>
        </div>
        <section>
          <h3>How it works</h3>
          <p className="prose">{p.description}</p>
          <ol className="steps">{p.architecture.map((a, i) => <li key={a}><span>{i + 1}</span>{a}</li>)}</ol>
          <p className="prose"><strong>Built with</strong> {p.stack.join(', ')}</p>
        </section>
        <div className="pair">
          <section><h3>What it does</h3><List items={p.features} /></section>
          <section><h3>Under the hood</h3><List items={p.details} /></section>
        </div>
        <section>
          <h3>What was hard</h3>
          <dl className="hard">{p.challenges.map((c) => <div key={c.title}><dt>{c.title}</dt><dd>{c.text}</dd></div>)}</dl>
        </section>
        {p.contribution && <section><h3>My part</h3><p className="prose">{p.contribution}</p></section>}
        {p.limits && <section><h3>What it cannot do yet</h3><List items={p.limits} /></section>}
      </div>
      <a className="next" href={`#project-${next.slug}`} style={paint(next)}><span>Next project</span>{next.name}</a>
      {shot !== null && <Lightbox items={p.shots.map((s) => ({ src: s.src, alt: s.caption, caption: s.caption }))} index={shot} onIndex={setShot} onClose={() => setShot(null)} />}
    </dialog>
  )
}

import type { CSSProperties } from 'react'
import { projects } from '../content/projects'
import type { Project } from '../content/types'
import { asset } from '../lib'

export const paint = (p: Project) => ({ '--color': p.color, '--ink': p.ink === 'light' ? '#ffffff' : '#17191c' }) as CSSProperties

function Card({ p, first }: { p: Project; first: boolean }) {
  return (
    <article id={`card-${p.slug}`} className={`card ${p.size}`} style={paint(p)}>
      <div className="card-text">
        <h2 className={p.name.length > 12 ? 'long' : undefined}><a className="card-link" href={`#project-${p.slug}`}>{p.name}</a></h2>
        <div>
          <p className="card-line">{p.line}</p>
          {p.fact && <p className="card-fact">{p.fact}</p>}
          <p className="links">
            <a href={`#project-${p.slug}`} aria-label={`How ${p.name} works`}>How it works</a>
            {p.live && <a href={p.live.url} target="_blank" rel="noreferrer" aria-label={`${p.name} live demo`}>Live demo</a>}
            <a href={p.repo} target="_blank" rel="noreferrer" aria-label={`${p.name} code on GitHub`}>Code</a>
          </p>
        </div>
      </div>
      {p.cover
        ? <img src={asset(p.cover.src)} width={p.cover.width} height={p.cover.height} alt={p.cover.alt} loading={first ? 'eager' : 'lazy'} />
        : <ol className="layers">{p.architecture.slice(1).map((a) => <li key={a}>{a}</li>)}</ol>}
    </article>
  )
}

export function Work() {
  return <section id="work" className="work" aria-label="Work">{projects.map((p, i) => <Card key={p.slug} p={p} first={i === 0} />)}</section>
}

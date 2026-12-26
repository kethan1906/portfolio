import { useState } from 'react'
import { certificates, win } from '../content/achievements'
import { experience } from '../content/experience'
import { profile } from '../content/profile'
import { skillSets } from '../content/skills'
import { asset } from '../lib'
import { Lightbox } from './Lightbox'

export function About() {
  const [open, setOpen] = useState<number | null>(null)
  return (
    <section id="about" className="about">
      <h2>About me</h2>
      <div className="bio">{profile.about.map((t) => <p key={t}>{t}</p>)}</div>
      <div className="wide">
        <h3>Skills</h3>
        <dl className="skills">
          {skillSets.map((s) => (
            <div key={s.name}>
              <dt>{s.name}</dt>
              <dd><ul>{s.skills.map((k) => <li key={k.name}><img src={asset(k.icon)} width={32} height={32} alt="" loading="lazy" />{k.name}</li>)}</ul></dd>
            </div>
          ))}
        </dl>
      </div>
      {experience.length > 0 && (
        <div className="wide">
          <h3>Experience</h3>
          {experience.map((e) => <div key={e.organization + e.period} className="job"><p><strong>{e.title}, {e.organization}</strong><br />{e.period}</p><ul>{e.points.map((x) => <li key={x}>{x}</li>)}</ul></div>)}
        </div>
      )}
      <img className="photo" src={asset(win.photo.src)} width={win.photo.width} height={win.photo.height} alt={win.photo.alt} loading="lazy" />
      <div className="win">
        <h2>{win.title}</h2>
        <p className="prose">{win.text}</p>
      </div>
      <div className="wide">
        <h3>Certificates</h3>
        <ul className="certificates">
          {certificates.map((c, i) => (
            <li key={c.title}><button onClick={() => setOpen(i)}>
              <img src={asset(c.src)} alt="" loading="lazy" />
              <span><strong>{c.title}</strong><span>{c.organization}, {c.date}</span></span>
            </button></li>
          ))}
        </ul>
      </div>
      {open !== null && <Lightbox items={certificates.map((c) => ({ src: c.src, alt: c.alt, caption: c.title }))} index={open} onIndex={setOpen} onClose={() => setOpen(null)} />}
    </section>
  )
}

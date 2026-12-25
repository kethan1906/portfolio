import { Maximize2 } from 'lucide-react'
import { useState } from 'react'
import { achievements } from '../content/achievements'
import type { Achievement } from '../content/types'
import { asset, blip } from '../lib'
import { Lightbox } from './Lightbox'
import { Edge, ToAdd } from './ui'

function Entry({ a, lead, onOpen }: { a: Achievement; lead: boolean; onOpen: () => void }) {
  return (
    <li className={lead ? 'grid items-center gap-x-10 gap-y-5 md:col-span-full lg:grid-cols-[minmax(0,1.75fr)_minmax(0,1fr)]' : ''}>
      {lead ? (
        <img src={asset(a.picture.src)} width={1600} height={1093} loading="lazy" alt={a.picture.alt} className="hung h-auto w-full" />
      ) : (
        <button onClick={() => { blip('open'); onOpen() }} aria-label={`Enlarge: ${a.title}`} className="block w-full cursor-zoom-in">
          <img src={asset(a.picture.src)} width={1600} height={1159} loading="lazy" alt={a.picture.alt} className="hung aspect-[1600/1159] w-full object-contain object-bottom" />
        </button>
      )}
      <div className={lead ? '' : 'mt-8'}>
        <h3 className={lead ? 'text-[clamp(2.4rem,4vw,3.4rem)] text-gold' : 'text-[2rem]'}>{a.title}</h3>
        <p className="mt-3 leading-snug font-semibold">{a.organization}</p>
        <p>{a.date}</p>
        <p className="mt-3">{a.description}</p>
        {a.photo && <button className="btn btn-stone mt-6" aria-label={`View photo: ${a.title}`} onClick={() => { blip('open'); onOpen() }}><Maximize2 size={19} aria-hidden="true" /> View photo</button>}
      </div>
    </li>
  )
}

export function Achievements() {
  // Opens on the hackathons. Certificates and anything else wait behind their own button.
  const [filter, setFilter] = useState<string>('Hackathon')
  const [open, setOpen] = useState<number | null>(null)
  const kinds = [...new Set(achievements.map((a) => a.category))]
  const list = achievements.filter((a) => a.category === filter)
  // What opens large: the real photo of a hackathon, or the framed certificate
  const photos = list.map((a) => ({ ...(a.photo ?? a.picture), id: a.id, caption: `${a.title}, ${a.date}` }))
  return (
    <section id="achievements" className="hall">
      <Edge above="var(--color-soil)" seed={7} />
      <div className="garland" aria-hidden="true" />
      <div className="wrap pt-6 pb-20">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2>Achievement hall</h2>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Choose what to show">
            {kinds.map((k) => <button key={k} aria-pressed={filter === k} onClick={() => { blip(); setFilter(k) }} className={`btn !min-h-11 !text-xl ${filter === k ? 'btn-sun' : 'btn-dark'}`}>{`${k}s`}</button>)}
          </div>
        </div>
        <ul className="mt-10 grid gap-x-7 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
          {list.map((a) => <Entry key={a.id} a={a} lead={a.category === 'Hackathon'} onOpen={() => setOpen(photos.findIndex((p) => p.id === a.id))} />)}
        </ul>
        <div className="mt-14"><ToAdd>More hackathon photos, awards and competition results.</ToAdd></div>
      </div>
      <div className="floor" aria-hidden="true" />
      {open !== null && <Lightbox items={photos} index={open} onIndex={setOpen} onClose={() => setOpen(null)} />}
    </section>
  )
}

import { Moon, Sun } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { areas } from '../content/areas'
import { profile } from '../content/profile'
import { asset, blip, useNight } from '../lib'
import type { AreaId, World } from '../voxel/world'
import { GitHubMark } from './ui'

const KEYS: Record<string, string> = { ArrowUp: 'up', KeyW: 'up', ArrowDown: 'down', KeyS: 'down', ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right' }
/** Stars stay out of the intro text: only the top strip on phones, plus the right half on wide screens. */
const STARS = Array.from({ length: 90 }, (_, i) => ({ x: (i * 61.8) % 100, y: (i * 37.3) % 62, opacity: 0.35 + ((i * 7) % 6) / 10 }))
  .filter((s) => s.y < 8 || s.x > 50)

export function Hero() {
  const host = useRef<HTMLDivElement>(null)
  const world = useRef<World | null>(null)
  const labels = useRef<Partial<Record<AreaId, HTMLElement>>>({})
  const [state, setState] = useState<'building' | 'ready' | 'failed'>('building')
  const [heading, setHeading] = useState<AreaId | null>(null)
  const [arrived, setArrived] = useState<AreaId | null>(null)
  const [night, toggleNight] = useNight()
  const nightNow = useRef(night)

  useEffect(() => {
    let live = true
    import('../voxel/world').then(({ createWorld }) => {
      if (!live || !host.current) return
      world.current = createWorld({
        host: host.current, labels: labels.current, avoid: () => document.querySelectorAll('#top [data-clear]'), night: nightNow.current,
        onReady: () => live && setState('ready'),
        onArrive: (id) => { if (live && areas.some((a) => a.id === id)) { setHeading(id); setArrived(id); blip('arrive') } },
      })
    }).catch(() => live && setState('failed'))
    return () => { live = false; world.current?.dispose(); world.current = null }
  }, [])
  useEffect(() => { nightNow.current = night; world.current?.setNight(night) }, [night])

  const visit = (id: AreaId) => { blip(); setArrived(null); setHeading(id); world.current?.goTo(id) }
  const place = areas.find((a) => a.id === arrived)
  const press = (e: React.KeyboardEvent, down: boolean) => {
    const k = KEYS[e.code]
    if (!k || e.target !== e.currentTarget) return
    e.preventDefault(); world.current?.key(k, down)
  }

  return (
    <header id="top" className="relative overflow-clip text-(--hero-ink)" style={{ background: 'linear-gradient(var(--sky), var(--sky-low))' }}>
      {night && <div aria-hidden="true">{STARS.map((s, i) => <i key={i} className={`star ${s.y < 8 ? '' : 'max-[999px]:hidden'}`} style={{ left: `${s.x}%`, top: `${s.y}%`, opacity: s.opacity }} />)}</div>}

      <div data-clear className="absolute top-4 right-4 z-20 flex gap-2 sm:top-6 sm:right-6">
        <a className="btn btn-dark !min-h-11 !px-3 !py-2" href={profile.links.github} aria-label="GitHub profile"><GitHubMark /></a>
        <button className="btn btn-dark !min-h-11 !px-3 !py-2" onClick={toggleNight} aria-pressed={night} aria-label="Night mode">{night ? <Sun size={22} /> : <Moon size={22} />}</button>
      </div>

      <div className="relative min-[1000px]:h-[min(100svh,920px)] min-[1000px]:min-h-[660px]">
        <div className="wrap pointer-events-none relative z-10 pt-24 min-[1000px]:absolute min-[1000px]:inset-x-0 min-[1000px]:top-0 min-[1000px]:pt-[clamp(4.5rem,13vh,8.5rem)]">
          <div className="max-w-[430px] *:pointer-events-auto">
            <h1 data-clear className="w-fit text-[clamp(3.6rem,18vw,4.4rem)] sm:text-[clamp(4.4rem,9vw,8.2rem)] leading-[0.82]">{profile.name}</h1>
            <p data-clear className="mt-5 text-xl leading-snug font-medium">{profile.headline}</p>
            <p data-clear className="mt-3">{profile.degree}, VNR VJIET, Hyderabad.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a data-clear className="btn btn-sun" href="#projects" onClick={() => blip()}>See projects</a>
            </div>
          </div>
        </div>

        <div
          ref={host} tabIndex={0} role="group"
          aria-label="Map of the block world. Use the arrow keys to walk, or choose a place."
          className="relative h-[430px] min-[1000px]:absolute min-[1000px]:inset-0 min-[1000px]:h-auto"
          onKeyDown={(e) => press(e, true)} onKeyUp={(e) => press(e, false)}
          onBlur={() => ['up', 'down', 'left', 'right'].forEach((k) => world.current?.key(k, false))}
        >
{/* Without 3D graphics: a still picture beside the text. The bar at the bottom reaches every place */}
          {state === 'failed' && (
            <div className="flex h-full flex-col justify-end gap-4 px-4 pb-6 min-[1000px]:absolute min-[1000px]:inset-y-0 min-[1000px]:right-4 min-[1000px]:left-[max(400px,calc(50%-250px))] min-[1000px]:justify-center min-[1000px]:px-0 min-[1000px]:pt-24">
              <img src={asset(night ? 'images/world-night.webp' : 'images/world-day.webp')} alt="A floating block island with a house, a library, a hall, a workshop, a camp and a portal" className="min-h-0 w-full flex-1 object-contain min-[1000px]:max-h-[62vh]" />
            </div>
          )}
          {state !== 'failed' && areas.map((a) => (
            <div key={a.id} className="tag" ref={(el) => { if (el) labels.current[a.id] = el }}>
              <button className="slab" aria-pressed={heading === a.id} onClick={() => visit(a.id)}>{a.place}</button>
            </div>
          ))}
          {state === 'building' && (
            <div className="absolute top-24 left-1/2 w-56 min-[1000px]:top-auto -translate-x-1/2 min-[1000px]:bottom-28 min-[1000px]:left-[63%]" role="status">
              <p className="font-pixel text-2xl">Placing blocks</p>
              <div className="mt-1 h-4 bg-black/25 p-1"><div className="h-full bg-sun" style={{ animation: 'fill 2.6s steps(12) forwards' }} /></div>
            </div>
          )}
        </div>

        <div className="pointer-events-none sticky bottom-[calc(80px+env(safe-area-inset-bottom))] z-10 h-0 min-[1000px]:absolute min-[1000px]:inset-x-0 min-[1000px]:bottom-28 min-[1000px]:h-auto">
          <div className="wrap absolute inset-x-0 bottom-0 flex justify-center min-[1000px]:static min-[1000px]:justify-start" aria-live="polite">
            {place ? (
              <div key={place.id} className="toast slab pointer-events-auto flex w-full max-w-[480px] items-center gap-4 bg-[#262a31] p-3 pl-5 text-chalk">
                <p className="flex-1 leading-snug"><strong className="block font-pixel text-2xl leading-none font-normal">{place.place}</strong>{place.hint}</p>
                <a className="btn btn-sun shrink-0" href={`#${place.id}`} onClick={() => blip('open')}>Go in</a>
              </div>
            ) : state === 'ready' && <p className="hidden max-w-[260px] font-medium leading-snug min-[1000px]:block">Pick a place to walk there, or click the map and use the arrow keys.</p>}
          </div>
        </div>
      </div>
    </header>
  )
}

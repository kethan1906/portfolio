import { BookOpen, Hammer, House, Send, Tent, Trophy, Volume2, VolumeX } from 'lucide-react'
import { useEffect, useState } from 'react'
import { areas } from '../content/areas'
import { blip, useSound } from '../lib'

const ICONS = { about: House, projects: Hammer, achievements: Trophy, skills: BookOpen, experience: Tent, contact: Send }

/** The regular navigation, always one tap away at the bottom of the screen. */
export function Hotbar() {
  const [active, setActive] = useState('')
  const [sound, toggleSound] = useSound()
  useEffect(() => {
    const seen = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) setActive(e.target.id)
    }), { rootMargin: '-45% 0px -50% 0px' })
    ;['top', ...areas.map((a) => a.id)].forEach((id) => { const el = document.getElementById(id); if (el) seen.observe(el) })
    return () => seen.disconnect()
  }, [])
  return (
    <nav aria-label="Sections" className="fixed inset-x-0 bottom-0 z-40 flex justify-center pb-[env(safe-area-inset-bottom)] sm:bottom-3">
      <ul className="slab flex w-full bg-[#15171b] p-1.5 sm:w-auto sm:gap-1">
        {areas.map((a) => {
          const Icon = ICONS[a.id], on = active === a.id
          return (
            <li key={a.id} className="flex-1">
              <a href={`#${a.id}`} onClick={() => blip()} aria-current={on ? 'true' : undefined}
                className={`flex min-h-13 flex-col items-center justify-center gap-0.5 px-1 text-[13px] leading-none font-medium sm:min-w-21 ${on ? 'bg-sun text-[#23150a]' : 'bg-[#2b2f36] text-chalk hover:bg-[#3d424b]'}`}>
                <Icon size={20} aria-hidden="true" />{a.short}
              </a>
            </li>
          )
        })}
        <li className="flex-1">
          <button onClick={toggleSound} aria-pressed={sound} aria-label="Music and sounds" className="flex min-h-13 w-full flex-col items-center justify-center gap-0.5 bg-[#2b2f36] px-1 text-[13px] leading-none font-medium text-chalk hover:bg-[#3d424b] sm:min-w-21">
            {sound ? <Volume2 size={20} aria-hidden="true" /> : <VolumeX size={20} aria-hidden="true" />}Music
          </button>
        </li>
      </ul>
    </nav>
  )
}

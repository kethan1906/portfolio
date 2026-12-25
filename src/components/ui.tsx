import type { ReactNode } from 'react'
import { showPlaceholders } from '../content/profile'

/** A stepped, blocky edge that sits on top of a section and shows the colour of the section above. */
export function Edge({ above, seed = 1 }: { above: string; seed?: number }) {
  const cells = Array.from({ length: 60 }, (_, i) => 8 + ((i * 37 + seed * 53 + ((i * i) % 7) * 11) % 4) * 8)
  return (
    <svg className="edge" viewBox="0 0 1920 32" preserveAspectRatio="xMidYMin slice" aria-hidden="true" shapeRendering="crispEdges">
      <path fill={above} d={cells.map((h, i) => `M${i * 32} 0h32v${h}h-32z`).join('')} />
    </svg>
  )
}

/** Marks information that still has to come from the owner. Hidden when showPlaceholders is false. */
export function ToAdd({ children }: { children: ReactNode }) {
  if (!showPlaceholders) return null
  return (
    <div className="border-3 border-dashed border-gold/70 bg-black/20 px-5 py-4">
      <span className="mr-2 inline-block bg-gold px-2 pt-0.5 pb-1 font-pixel text-xl leading-none text-[#2a1d05]">To add</span>
      {children}
    </div>
  )
}

export function Chips({ items, dark = false }: { items: string[]; dark?: boolean }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((s) => <li key={s} className={`px-2.5 py-1 text-[15px] leading-snug ${dark ? 'bg-black/30' : 'bg-white/12'}`}>{s}</li>)}
    </ul>
  )
}

export const GitHubMark = ({ size = 22 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M8 0a8 8 0 0 0-2.53 15.59c.4.07.55-.17.55-.38v-1.34c-2.23.48-2.7-1.07-2.7-1.07-.36-.93-.89-1.17-.89-1.17-.73-.5.05-.49.05-.49.8.06 1.23.83 1.23.83.72 1.23 1.88.87 2.34.67.07-.52.28-.87.5-1.07-1.77-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.01.08-2.12 0 0 .67-.21 2.2.82a7.6 7.6 0 0 1 4 0c1.53-1.03 2.2-.82 2.2-.82.44 1.11.16 1.92.08 2.12.51.56.82 1.28.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48v2.2c0 .21.15.46.55.38A8 8 0 0 0 8 0z" /></svg>
)

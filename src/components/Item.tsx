import type { SkillIcon } from '../content/types'
import { shadeHex } from './shade'

/** Ten by ten pixel items, one shape per skill set. a is the main colour, b lighter, c darker, w wood, k outline, o pale. */
const SHAPES: Record<SkillIcon, string> = {
  wand: '.......kk.|......kbak|.....kbak.|....kbak..|...kbak...|..kbak....|.kwak.....|kwwk......|kwk.......|.k........',
  chest: '..........|.kkkkkkkk.|kabbbbbbak|kaaaaaaack|kkkkookkkk|kaakookack|kaaakkaack|kaaaaaaack|kcccccccck|.kkkkkkkk.',
  gear: '...kkkk...|.kkkbbkkk.|.kabaaaak.|kkaakkaakk|kaakookabk|kaakookaak|kkaakkaakk|.kaaaaack.|.kkkcckkk.|...kkkk...',
  database: '..kkkkkk..|.kbbbbbak.|kabbbbaack|kcaaaaacck|kakkkkkkak|kbaaaaaack|kakkkkkkak|kbaaaaaack|.kaaaacck.|..kkkkkk..',
  crystal: '....kk....|...kbbk...|..kbbaak..|.kbbaaack.|kbbaaaacck|kaaaaacccK|.kaaaack..|..kaack...|...kck....|....k.....',
}

export function Item({ icon, color }: { icon: SkillIcon; color: string }) {
  const tone: Record<string, string> = { a: color, b: shadeHex(color, 1.3), c: shadeHex(color, 0.68), w: '#9a6a38', k: '#14161a', K: '#14161a', o: '#f3efe2' }
  return (
    <svg viewBox="0 0 10 10" className="size-11 shrink-0" shapeRendering="crispEdges" aria-hidden="true">
      {SHAPES[icon].split('|').flatMap((row, y) => [...row].map((c, x) => (c === '.' ? null : <rect key={`${x}-${y}`} x={x} y={y} width={1.02} height={1.02} fill={tone[c]} />)))}
    </svg>
  )
}

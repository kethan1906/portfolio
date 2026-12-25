import type { SkillGroup } from '../content/types'
import { shadeHex } from './shade'

/** Ten by ten pixel items, one shape per skill group. a is the main colour, b lighter, c darker, w wood, k outline, o pale. */
const SHAPES: Record<SkillGroup, string> = {
  Languages: '.kkkkkkk..|kaaaaaabk.|kaoooooak.|kaoccooak.|kaoooooak.|kaocccoak.|kaoooooak.|kaaaaaabk.|kcccccock.|.kkkkkkkk.',
  Frontend: '.......kk.|......kbak|.....kbak.|....kbak..|...kbak...|..kbak....|.kwak.....|kwwk......|kwk.......|.k........',
  Backend: '...kkkk...|.kkkbbkkk.|.kabaaaak.|kkaakkaakk|kaakookabk|kaakookaak|kkaakkaakk|.kaaaaack.|.kkkcckkk.|...kkkk...',
  Databases: '..kkkkkk..|.kbbbbbak.|kabbbbaack|kcaaaaacck|kakkkkkkak|kbaaaaaack|kakkkkkkak|kbaaaaaack|.kaaaacck.|..kkkkkk..',
  'Data and analytics': 'k.........|k......kkk|k......kbk|k..kkk.kak|k..kbk.kak|kkkkak.kak|kbkkak.kak|kakkak.kak|kckkck.kck|kkkkkkkkkk',
  'Machine learning and AI': '....kk....|...kbbk...|..kbbaak..|.kbbaaack.|kbbaaaacck|kaaaaacccK|.kaaaack..|..kaack...|...kck....|....k.....',
  'Tools and cloud': '..........|.kkkkkkkk.|kabbbbbbak|kaaaaaaack|kkkkookkkk|kaakookack|kaaakkaack|kaaaaaaack|kcccccccck|.kkkkkkkk.',
  Testing: '...kkkk...|...kwwk...|....ook...|...kook...|..koooak..|.kobaaaak.|.kabaaaak.|.kaabaack.|..kcccck..|...kkkk...',
  Foundations: 'kkkkkkkkkk|kbaakbaaak|kaackaaack|kkkkkkkkkk|kaaakbakba|kacckackac|kkkkkkkkkk|kbaakbaaak|kaackaaack|kkkkkkkkkk',
}

export function Item({ group, color, dim }: { group: SkillGroup; color: string; dim?: boolean }) {
  const tone: Record<string, string> = { a: color, b: shadeHex(color, 1.3), c: shadeHex(color, 0.68), w: '#9a6a38', k: '#14161a', K: '#14161a', o: '#f3efe2' }
  return (
    <svg viewBox="0 0 10 10" className={`size-11 ${dim ? 'opacity-55 grayscale-[0.6]' : ''}`} shapeRendering="crispEdges" aria-hidden="true">
      {SHAPES[group].split('|').flatMap((row, y) => [...row].map((c, x) => (c === '.' ? null : <rect key={`${x}-${y}`} x={x} y={y} width={1.02} height={1.02} fill={tone[c]} />)))}
    </svg>
  )
}

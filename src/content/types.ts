export type Shot = { src: string; caption: string }

export type Project = {
  /** Used in the address, for example #project-fraudlens */
  slug: string
  name: string
  /** One sentence for the card. */
  line: string
  /** Background of the project's block and of the top of its detail page. */
  color: string
  /** 'light' writes white text on the colour, 'dark' writes near-black text. */
  ink: 'light' | 'dark'
  /** Width of the block on a large screen: the whole row, half of it or a third. */
  size: 'full' | 'half' | 'third'
  /** Optional second line on the card. Only use measured results. */
  fact?: string
  /** Picture on the card. Without one, the card lists the first steps of `architecture`. */
  cover?: { src: string; width: number; height: number; alt: string }
  problem: string
  objective: string
  description: string
  stack: string[]
  architecture: string[]
  features: string[]
  /** What you did yourself. Leave empty until you have written it. */
  contribution?: string
  challenges: { title: string; text: string }[]
  details: string[]
  limits?: string[]
  repo: string
  live?: { url: string; note?: string }
  shots: Shot[]
}

export type Certificate = { title: string; organization: string; date: string; src: string; alt: string }
export type SkillSet = { name: string; skills: { name: string; icon: string }[] }
export type Experience = { organization: string; title: string; period: string; points: string[] }

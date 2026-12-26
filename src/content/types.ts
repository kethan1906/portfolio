import type { Tech } from './tech'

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
  /** Picture on the card. Without one, the card shows the logos of `stack`. */
  cover?: { src: string; width: number; height: number; alt: string }
  /** What the product does. */
  what: string
  /** Why it is helpful. */
  why: string
  stack: Tech[]
  /** Future improvements. */
  next: string[]
  repo: string
  live?: { url: string; note?: string }
  shots: Shot[]
}

export type Certificate = { title: string; organization: string; date: string; src: string; alt: string }
export type SkillSet = { name: string; skills: Tech[] }
export type Experience = { organization: string; title: string; period: string; points: string[] }

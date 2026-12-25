import type { BuildPicture } from './builds'

export type Shot = { src: string; caption: string }

export type Project = {
  /** Used in the address, for example #project-fraudlens */
  slug: string
  name: string
  kind: string
  /** One sentence for the card. */
  line: string
  build: BuildPicture
  /** Optional headline figure for the card. Only use measured results. */
  proof?: { value: string; label: string }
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

export type AchievementCategory = 'Hackathon' | 'Certificate' | 'Award' | 'Internship' | 'Coding' | 'Workshop'

export type Achievement = {
  id: string
  title: string
  organization: string
  date: string
  description: string
  category: AchievementCategory
  /** The block picture or painting shown on the page. */
  picture: { src: string; alt: string }
  /** Optional real photo. Adds a "View photo" button. */
  photo?: { src: string; alt: string }
}

export type SkillLevel = 'demonstrated' | 'working' | 'learning'
export type SkillGroup = 'Languages' | 'Frontend' | 'Backend' | 'Databases' | 'Data and analytics' | 'Machine learning and AI' | 'Tools and cloud' | 'Testing' | 'Foundations'
export type Skill = { name: string; group: SkillGroup; level: SkillLevel; color: string; /** Project slugs that show it. */ seenIn?: string[]; note?: string }

export type Experience = { organization: string; title: string; period: string; responsibilities: string[]; technologies: string[]; outcomes: string[] }

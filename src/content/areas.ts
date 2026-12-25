import type { AreaId } from '../voxel/world'
import { experience } from './experience'
import { codingProfiles, showPlaceholders } from './profile'

export type Area = { id: AreaId; place: string; short: string; hint: string }

const all: Area[] = [
  { id: 'about', place: 'Spawn village', short: 'About', hint: 'Who I am and what I am working towards.' },
  { id: 'projects', place: 'Project world', short: 'Projects', hint: 'Six builds with code, screenshots and live demos.' },
  { id: 'achievements', place: 'Achievement hall', short: 'Wins', hint: 'First prize at Hackfiniti 2025, and my certificates.' },
  { id: 'skills', place: 'Knowledge library', short: 'Skills', hint: 'An inventory where every skill points to its proof.' },
  { id: 'experience', place: 'Experience base', short: 'Work', hint: 'Internships and experience.' },
  { id: 'contact', place: 'Contact portal', short: 'Contact', hint: 'Email, phone, LinkedIn and GitHub.' },
]
/** The experience area only exists when there is something to show. */
export const areas = all.filter((a) => a.id !== 'experience' || experience.length > 0 || showPlaceholders)
export const linkedProfiles = codingProfiles.filter((p) => p.url)
export const missingProfiles = codingProfiles.filter((p) => !p.url)

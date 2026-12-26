import type { Certificate } from './types'

const file = (name: string) => `images/achievements/${name}.webp`

/** The win shown beside the photo. */
export const win = {
  title: 'Our team won a 24\u2011hour hackathon',
  text: 'First prize at Hackfiniti 2025, a national-level event at B V Raju Institute of Technology.',
  photo: { src: file('hackfiniti-stage'), width: 739, height: 490, alt: 'The winning team on stage at Hackfiniti, receiving the prize envelope and holding the certificate' },
}

/** Shown in this order. Each one opens its picture. Put pictures in public/images/achievements. */
export const certificates: Certificate[] = [
  { title: 'Oracle Certified AI Foundations Associate', organization: 'Oracle University', date: 'December 2026', src: file('oracle-ai-foundations'), alt: 'Oracle Certified Foundations Associate certificate for Srinikethan Mallavajjala, valid until 23 December 2028' },
  { title: 'Hackfiniti 2025, first prize', organization: 'B V Raju Institute of Technology', date: 'April 2025', src: file('hackfiniti-certificate'), alt: 'Hackfiniti certificate of achievement awarded to Srinikethan for first prize' },
  { title: 'Tableau Certified Data Analyst Training', organization: 'Udemy, 59 hours', date: 'May 2024', src: file('tableau-training'), alt: 'Udemy certificate of completion for the 2024 Tableau Certified Data Analyst Training, awarded to M. Srinikethan' },
]

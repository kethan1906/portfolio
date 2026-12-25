import type { Achievement } from './types'

const file = (name: string) => `images/achievements/${name}.webp`

/** Shown in this order. A hackathon gets a full row, everything else shares a row. Put pictures in public/images/achievements. */
export const achievements: Achievement[] = [
  {
    id: 'hackfiniti-win',
    title: 'First prize at Hackfiniti 2025',
    organization: 'B V Raju Institute of Technology, organised by InfinitiTech',
    date: '3 and 4 April 2025',
    description: 'A 24-hour national-level hackathon run by the Department of Artificial Intelligence and Data Science. Our team came first.',
    category: 'Hackathon',
    picture: { src: file('hackfiniti-stage-framed'), alt: 'The winning team on stage at Hackfiniti, drawn as block characters' },
    photo: { src: file('hackfiniti-stage'), alt: 'The winning team on stage at Hackfiniti, receiving the prize envelope and holding the certificate' },
  },
  {
    id: 'hackfiniti-certificate',
    title: 'Certificate of achievement',
    organization: 'B V Raju Institute of Technology',
    date: 'April 2025',
    description: 'Awarded for first prize in Hackfiniti 2025, signed by the head of department and the principal.',
    category: 'Certificate',
    picture: { src: file('hackfiniti-framed'), alt: 'Hackfiniti certificate of achievement awarded to Srinikethan for first prize, in a wooden block frame' },
  },
  {
    id: 'oracle-ai-foundations',
    title: 'Oracle Certified AI Foundations Associate',
    organization: 'Oracle University',
    date: '23 December 2026',
    description: 'Oracle Cloud Infrastructure certification in AI foundations, valid until 23 December 2028.',
    category: 'Certificate',
    picture: { src: file('oracle-framed'), alt: 'Oracle Certified Foundations Associate certificate for Srinikethan Mallavajjala, in a wooden block frame' },
  },
  {
    id: 'tableau-training',
    title: 'Tableau Certified Data Analyst Training',
    organization: 'Udemy',
    date: '31 May 2024',
    description: 'Completed the full 59-hour course, taught by Jed Guinto.',
    category: 'Certificate',
    picture: { src: file('tableau-framed'), alt: 'Udemy certificate of completion for the 2024 Tableau Certified Data Analyst Training, awarded to M. Srinikethan, in a wooden block frame' },
  },
]

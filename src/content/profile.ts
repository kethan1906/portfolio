export const profile = {
  name: 'Srinikethan',
  fullName: 'Mallavajjala Srinikethan',
  role: 'Software developer',
  headline: 'I build backend systems, machine learning pipelines and AI apps you can open and try.',
  degree: 'B.Tech, Data Science',
  college: 'VNR Vignana Jyothi Institute of Engineering and Technology (VNR VJIET)',
  interests: ['Backend engineering', 'Data science', 'Applied AI', 'Full-stack development'],
  about: [
    'I am a computer science undergraduate focused on Data Science at VNR VJIET. I like the part of software where data, models and APIs meet, and where the result has to explain itself to the person using it.',
    'My projects follow that line. FraudLens scores transactions with rules and a machine learning model, and shows its reasons. EduPilot AI answers from your own PDFs and cites the page. EMS took me into Java and Spring Boot.',
    'Right now I am working towards becoming an AI engineer, building with language models, retrieval and agents.',
  ],
  links: {
    github: 'https://github.com/kethan1906',
    linkedin: 'https://www.linkedin.com/in/srinikethan',
    /** Leave empty to hide the email button. */
    email: 'kethan1906@gmail.com',
    /** Shown on the site as written. Leave empty to hide it. */
    phone: '+91 70137 76124',
  },
}

/** Coding profiles. Add a url and the profile appears as a link. Never add ratings you cannot show. */
export const codingProfiles: { name: string; url: string; handle?: string }[] = [
  { name: 'LeetCode', url: '' },
  { name: 'HackerRank', url: '' },
  { name: 'Smart Interviews', url: '' },
  { name: 'CodeChef', url: '' },
  { name: 'Codeforces', url: '' },
]

/**
 * true: missing information shows as a dashed "to add" box, so you can see what is left.
 * false: those boxes disappear. Turn this off before sharing the site if something is still missing.
 */
export const showPlaceholders = false

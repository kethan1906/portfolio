import type { SkillSet } from './types'

/** Shown in this order. Only list skills you can explain in an interview. */
export const skillSets: SkillSet[] = [
  { name: 'Backend', skills: ['Python', 'Java', 'Flask', 'FastAPI', 'Spring Boot', 'Node.js', 'Express.js'] },
  { name: 'AI and ML', skills: ['scikit-learn', 'pandas', 'NumPy', 'Generative AI', 'LLMs', 'RAG'] },
  { name: 'Databases', skills: ['MySQL', 'MongoDB', 'SQLite'] },
  { name: 'Frontend', skills: ['React.js', 'JavaScript', 'HTML', 'CSS', 'Tailwind CSS'] },
  { name: 'Tools', skills: ['Git and GitHub', 'VS Code', 'Postman', 'Docker', 'Tableau'] },
]

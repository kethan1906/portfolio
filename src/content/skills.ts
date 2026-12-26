import type { SkillSet } from './types'

const icon = (name: string) => `images/skills/${name}.svg`

/** Shown in this order. Only list skills you can explain in an interview. Icons live in public/images/skills. */
export const skillSets: SkillSet[] = [
  { name: 'Backend', skills: [
    { name: 'Python', icon: icon('python') },
    { name: 'Java', icon: icon('java') },
    { name: 'Flask', icon: icon('flask') },
    { name: 'FastAPI', icon: icon('fastapi') },
    { name: 'Spring Boot', icon: icon('spring') },
    { name: 'Node.js', icon: icon('nodejs') },
    { name: 'Express.js', icon: icon('express') },
  ] },
  { name: 'AI and ML', skills: [
    { name: 'scikit-learn', icon: icon('scikitlearn') },
    { name: 'pandas', icon: icon('pandas') },
    { name: 'NumPy', icon: icon('numpy') },
    { name: 'Generative AI', icon: icon('generative-ai') },
    { name: 'LLMs', icon: icon('llm') },
    { name: 'RAG', icon: icon('rag') },
  ] },
  { name: 'Databases', skills: [
    { name: 'MySQL', icon: icon('mysql') },
    { name: 'MongoDB', icon: icon('mongodb') },
    { name: 'SQLite', icon: icon('sqlite') },
  ] },
  { name: 'Frontend', skills: [
    { name: 'React.js', icon: icon('react') },
    { name: 'JavaScript', icon: icon('javascript') },
    { name: 'HTML', icon: icon('html5') },
    { name: 'CSS', icon: icon('css3') },
    { name: 'Tailwind CSS', icon: icon('tailwindcss') },
  ] },
  { name: 'Tools', skills: [
    { name: 'Git', icon: icon('git') },
    { name: 'GitHub', icon: icon('github') },
    { name: 'VS Code', icon: icon('vscode') },
    { name: 'Postman', icon: icon('postman') },
    { name: 'Docker', icon: icon('docker') },
    { name: 'Tableau', icon: icon('tableau') },
  ] },
]

import type { Skill } from './types'

/**
 * demonstrated: visible in a repository you can open.
 * working: used in a smaller part of a project.
 * learning: being studied now, with no project to show yet.
 * Move a skill by changing its level. Leave out anything you could not explain in an interview.
 */
export const skills: Skill[] = [
  { name: 'Python', group: 'Languages', level: 'demonstrated', color: '#4b8bbe', seenIn: ['fraudlens', 'edupilot-ai', 'tripzy', 'certificate-generator'] },
  { name: 'Java', group: 'Languages', level: 'demonstrated', color: '#e8792f', seenIn: ['ems'] },
  { name: 'JavaScript', group: 'Languages', level: 'demonstrated', color: '#f7c544', seenIn: ['tripzy', 'fraudlens', 'edupilot-ai'] },
  { name: 'TypeScript', group: 'Languages', level: 'demonstrated', color: '#3f7fd0', seenIn: ['btr-bites'] },
  { name: 'SQL', group: 'Languages', level: 'demonstrated', color: '#9aa3ad', seenIn: ['fraudlens', 'btr-bites'] },
  { name: 'HTML and CSS', group: 'Frontend', level: 'demonstrated', color: '#e8622f', seenIn: ['fraudlens', 'edupilot-ai'] },
  { name: 'React', group: 'Frontend', level: 'demonstrated', color: '#57c8e8', seenIn: ['tripzy', 'btr-bites'] },
  { name: 'Tailwind CSS', group: 'Frontend', level: 'demonstrated', color: '#3fb6c8', seenIn: ['tripzy', 'btr-bites'] },
  { name: 'Flask', group: 'Backend', level: 'demonstrated', color: '#c9ced6', seenIn: ['fraudlens', 'edupilot-ai'] },
  { name: 'FastAPI', group: 'Backend', level: 'demonstrated', color: '#3fb69a', seenIn: ['certificate-generator', 'tripzy'] },
  { name: 'Spring Boot', group: 'Backend', level: 'demonstrated', color: '#6fae46', seenIn: ['ems'] },
  { name: 'Node.js, Express', group: 'Backend', level: 'demonstrated', color: '#7dba50', seenIn: ['tripzy', 'btr-bites'] },
  { name: 'REST APIs', group: 'Backend', level: 'demonstrated', color: '#e8792f', seenIn: ['fraudlens', 'edupilot-ai', 'ems', 'tripzy', 'btr-bites', 'certificate-generator'] },
  { name: 'Authentication', group: 'Backend', level: 'demonstrated', color: '#f7c544', seenIn: ['fraudlens', 'tripzy', 'btr-bites'], note: 'API keys, JWT and session cookies' },
  { name: 'SQLite', group: 'Databases', level: 'demonstrated', color: '#58a9cc', seenIn: ['fraudlens', 'btr-bites', 'certificate-generator'] },
  { name: 'MySQL', group: 'Databases', level: 'demonstrated', color: '#e8952f', seenIn: ['ems'] },
  { name: 'MongoDB', group: 'Databases', level: 'demonstrated', color: '#5fae4c', seenIn: ['edupilot-ai', 'tripzy'] },
  { name: 'Vector search', group: 'Databases', level: 'demonstrated', color: '#57d0c0', seenIn: ['edupilot-ai'], note: 'MongoDB Atlas Vector Search' },
  { name: 'pandas', group: 'Data and analytics', level: 'demonstrated', color: '#8c7bd0', seenIn: ['fraudlens', 'tripzy'] },
  { name: 'NumPy', group: 'Data and analytics', level: 'demonstrated', color: '#4b8bbe', seenIn: ['fraudlens', 'tripzy'] },
  { name: 'Data cleaning', group: 'Data and analytics', level: 'demonstrated', color: '#c9ced6', seenIn: ['fraudlens'] },
  { name: 'scikit-learn', group: 'Machine learning and AI', level: 'demonstrated', color: '#f0913c', seenIn: ['fraudlens', 'tripzy'] },
  { name: 'Model evaluation', group: 'Machine learning and AI', level: 'demonstrated', color: '#f7c544', seenIn: ['fraudlens'], note: 'Time-based splits, precision and recall, model comparison' },
  { name: 'RAG', group: 'Machine learning and AI', level: 'demonstrated', color: '#57d0c0', seenIn: ['edupilot-ai'], note: 'Retrieval-augmented generation' },
  { name: 'LLM integration', group: 'Machine learning and AI', level: 'demonstrated', color: '#e06a5a', seenIn: ['edupilot-ai'], note: 'Mistral, and Groq in the live demo' },
  { name: 'Embeddings', group: 'Machine learning and AI', level: 'demonstrated', color: '#8c7bd0', seenIn: ['edupilot-ai'] },
  { name: 'Git and GitHub', group: 'Tools and cloud', level: 'demonstrated', color: '#e8622f', seenIn: ['fraudlens', 'edupilot-ai', 'ems', 'tripzy', 'btr-bites', 'certificate-generator'] },
  { name: 'Deploying on Render', group: 'Tools and cloud', level: 'demonstrated', color: '#57d0c0', seenIn: ['fraudlens', 'edupilot-ai'] },
  { name: 'pytest', group: 'Testing', level: 'demonstrated', color: '#58a9cc', seenIn: ['fraudlens', 'edupilot-ai', 'certificate-generator'] },
  { name: 'JUnit and Mockito', group: 'Testing', level: 'demonstrated', color: '#c8503a', seenIn: ['ems'] },

  { name: 'Docker Compose', group: 'Tools and cloud', level: 'working', color: '#3f8fd0', seenIn: ['tripzy'] },
  { name: 'Vitest', group: 'Testing', level: 'working', color: '#6fae46', seenIn: ['btr-bites', 'tripzy'] },
  { name: 'Framer Motion', group: 'Frontend', level: 'working', color: '#c86fc0', seenIn: ['btr-bites'] },
  { name: 'SQLAlchemy', group: 'Databases', level: 'working', color: '#c8503a', seenIn: ['certificate-generator'] },
  { name: 'Hibernate caching', group: 'Backend', level: 'working', color: '#b0986a', seenIn: ['ems'] },

  { name: 'Tableau', group: 'Data and analytics', level: 'working', color: '#e8622f', note: 'Completed a 59-hour Tableau Data Analyst course' },

  // Currently working on: AI engineering. Keep this list short.
  { name: 'LangChain', group: 'Machine learning and AI', level: 'learning', color: '#6fae46' },
  { name: 'AI agents', group: 'Machine learning and AI', level: 'learning', color: '#f7c544' },
  { name: 'LangGraph', group: 'Machine learning and AI', level: 'learning', color: '#57d0c0' },
  { name: 'Advanced RAG', group: 'Machine learning and AI', level: 'learning', color: '#8c7bd0' },
  { name: 'AI deployment', group: 'Tools and cloud', level: 'learning', color: '#58a9cc' },
]

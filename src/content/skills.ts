import type { SkillSet } from './types'

/**
 * Four sets of four, strongest first. Keep it that way: to add a skill, replace a weaker one.
 * Only list skills that a project proves and that you can explain in an interview.
 * Tools that are taken for granted (Git, HTML, deployment) stay out. Each project lists its full stack.
 */
export const skillSets: SkillSet[] = [
  {
    name: 'AI and machine learning', icon: 'crystal', color: '#57d0c0',
    skills: [
      { name: 'RAG systems', note: 'Answers built only from retrieved passages, each cited with its file and page.', seenIn: ['edupilot-ai'] },
      { name: 'LLM integration', note: 'Grounded prompts with Mistral and Groq, and no model call when nothing is retrieved.', seenIn: ['edupilot-ai'] },
      { name: 'Vector search', note: 'Sentence embeddings searched by cosine similarity in MongoDB Atlas.', seenIn: ['edupilot-ai'] },
      { name: 'scikit-learn', note: 'Models for heavily imbalanced data, compared on time-based splits.', seenIn: ['fraudlens', 'tripzy'] },
    ],
  },
  {
    name: 'Backend engineering', icon: 'gear', color: '#f0913c',
    skills: [
      { name: 'Spring Boot', note: 'Layered REST API with validation, JPA, second-level caching and async reads.', seenIn: ['ems'] },
      { name: 'FastAPI', note: 'Bulk jobs that run in the background and report a result for each record.', seenIn: ['certificate-generator', 'tripzy'] },
      { name: 'Flask', note: 'REST services with API keys, login and a machine learning model behind them.', seenIn: ['fraudlens', 'edupilot-ai'] },
      { name: 'Node.js', note: 'Express APIs with JWT and session authentication.', seenIn: ['tripzy', 'btr-bites'] },
    ],
  },
  {
    name: 'Languages', icon: 'book', color: '#6aa5e8',
    skills: [
      { name: 'Python', note: 'Main language for APIs, data and machine learning.', seenIn: ['fraudlens', 'edupilot-ai', 'certificate-generator', 'tripzy'] },
      { name: 'Java', note: 'Java 17 with Spring Boot, tested with JUnit 5 and Mockito.', seenIn: ['ems'] },
      { name: 'TypeScript', note: 'A quiz app with a React interface and an Express API.', seenIn: ['btr-bites'] },
      { name: 'SQL', note: 'Relational storage and queries behind transactions, quizzes and leaderboards.', seenIn: ['fraudlens', 'btr-bites'] },
    ],
  },
  {
    name: 'Web and data', icon: 'database', color: '#b79cf0',
    skills: [
      { name: 'React', note: 'Complete interfaces, from trip planning with maps to gamified quizzes.', seenIn: ['tripzy', 'btr-bites'] },
      { name: 'MongoDB', note: 'Application data and vector embeddings.', seenIn: ['tripzy', 'edupilot-ai'] },
      { name: 'MySQL', note: 'Relational storage through Spring Data JPA and Hibernate.', seenIn: ['ems'] },
      { name: 'pandas', note: 'Preparing 6.3 million transactions for model training.', seenIn: ['fraudlens', 'tripzy'] },
    ],
  },
]

/** Being studied now. Shown as one line of text, never as a proven skill. */
export const learning = ['LangChain', 'LangGraph', 'AI agents']

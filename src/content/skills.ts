import type { SkillSet } from './types'

/**
 * Shown in this order. Each skill has one line on how it was used and, where there is one, the projects that show it.
 * Only list skills you can explain in an interview.
 */
export const skillSets: SkillSet[] = [
  {
    name: 'Frontend', icon: 'wand', color: '#57c8e8',
    skills: [
      { name: 'React.js', note: 'Complete interfaces, from trip planning with maps to gamified quizzes.', seenIn: ['tripzy', 'btr-bites'] },
      { name: 'JavaScript', note: 'Dashboards, browser interfaces and server code.', seenIn: ['tripzy', 'fraudlens', 'edupilot-ai'] },
      { name: 'HTML', note: 'Page structure for dashboards and web apps.', seenIn: ['fraudlens', 'edupilot-ai'] },
      { name: 'CSS', note: 'Layout and styling for dashboards and web apps.', seenIn: ['fraudlens', 'edupilot-ai'] },
      { name: 'Tailwind CSS', note: 'Styling for the React projects.', seenIn: ['tripzy', 'btr-bites'] },
    ],
  },
  {
    name: 'Backend', icon: 'gear', color: '#f0913c',
    skills: [
      { name: 'Python', note: 'Main language for APIs, data and machine learning.', seenIn: ['fraudlens', 'edupilot-ai', 'certificate-generator', 'tripzy'] },
      { name: 'Java', note: 'Java 17 with Spring Boot, tested with JUnit 5 and Mockito.', seenIn: ['ems'] },
      { name: 'Flask', note: 'REST services with API keys, login and a machine learning model behind them.', seenIn: ['fraudlens', 'edupilot-ai'] },
      { name: 'FastAPI', note: 'Bulk jobs that run in the background and report a result for each record.', seenIn: ['certificate-generator', 'tripzy'] },
      { name: 'Spring Boot', note: 'Layered REST API with validation, JPA, second-level caching and async reads.', seenIn: ['ems'] },
      { name: 'Node.js', note: 'The server side of two full-stack apps.', seenIn: ['tripzy', 'btr-bites'] },
      { name: 'Express.js', note: 'REST APIs with JWT and session authentication.', seenIn: ['tripzy', 'btr-bites'] },
    ],
  },
  {
    name: 'Databases', icon: 'database', color: '#b79cf0',
    skills: [
      { name: 'MySQL', note: 'Relational storage through Spring Data JPA and Hibernate.', seenIn: ['ems'] },
      { name: 'MongoDB', note: 'Application data, and vector search in Atlas.', seenIn: ['tripzy', 'edupilot-ai'] },
      { name: 'SQLite', note: 'Storage for transactions, quizzes and certificate jobs.', seenIn: ['fraudlens', 'btr-bites', 'certificate-generator'] },
    ],
  },
  {
    name: 'AI & ML', icon: 'crystal', color: '#57d0a0',
    skills: [
      { name: 'Scikit-learn', note: 'Models for heavily imbalanced data, compared on time-based splits.', seenIn: ['fraudlens', 'tripzy'] },
      { name: 'Pandas', note: 'Preparing transaction and trip data for model training.', seenIn: ['fraudlens', 'tripzy'] },
      { name: 'NumPy', note: 'Numerical work behind the machine learning models.', seenIn: ['fraudlens', 'tripzy'] },
      { name: 'Generative AI', note: 'A research assistant that writes answers from your own documents.', seenIn: ['edupilot-ai'] },
      { name: 'LLMs', note: 'Grounded prompts with Mistral and Groq.', seenIn: ['edupilot-ai'] },
      { name: 'RAG', note: 'Answers built only from retrieved passages, each cited with its file and page.', seenIn: ['edupilot-ai'] },
    ],
  },
  {
    name: 'Tools', icon: 'chest', color: '#c98f52',
    skills: [
      { name: 'Git & GitHub', note: 'Version control for every project on this site.', seenIn: [] },
      { name: 'VS Code', note: 'Code editor.', seenIn: [] },
      { name: 'Postman', note: 'API testing.', seenIn: [] },
      { name: 'Docker', note: 'Docker Compose setup that runs the app’s services together.', seenIn: ['tripzy'] },
      { name: 'Tableau', note: 'Completed a 59-hour Tableau Data Analyst course.', seenIn: [] },
    ],
  },
]

/** Every technology shown with a logo, and its file in public/images/skills. */
const files = {
  Python: 'python', Java: 'java', Flask: 'flask', FastAPI: 'fastapi', 'Spring Boot': 'spring', 'Node.js': 'nodejs', 'Express.js': 'express',
  'scikit-learn': 'scikitlearn', pandas: 'pandas', NumPy: 'numpy', 'Generative AI': 'generative-ai', LLMs: 'llm', RAG: 'rag',
  MySQL: 'mysql', MongoDB: 'mongodb', SQLite: 'sqlite', PostgreSQL: 'postgresql',
  'React.js': 'react', JavaScript: 'javascript', TypeScript: 'typescript', HTML: 'html5', CSS: 'css3', 'Tailwind CSS': 'tailwindcss', 'Framer Motion': 'framer', 'Three.js': 'threejs', WebGL: 'webgl', Vite: 'vite', 'TanStack Query': 'reactquery', Zod: 'zod',
  Git: 'git', GitHub: 'github', 'VS Code': 'vscode', Postman: 'postman', Docker: 'docker', Kubernetes: 'kubernetes', 'GitHub Actions': 'githubactions', Tableau: 'tableau', Render: 'render',
  NetworkX: 'networkx', Leaflet: 'leaflet', 'Chart.js': 'chartjs', JWT: 'jwt', Pydantic: 'pydantic', SQLAlchemy: 'sqlalchemy',
  'Mistral AI': 'mistral', Groq: 'llm', 'Sentence Transformers': 'huggingface',
  Hibernate: 'hibernate', Maven: 'maven', JUnit: 'junit', pytest: 'pytest', Vitest: 'vitest',
} as const

export type Tech = keyof typeof files
export const techIcon = (t: Tech) => `images/skills/${files[t]}.svg`

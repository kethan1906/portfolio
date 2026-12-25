import { About } from './components/About'
import { Achievements } from './components/Achievements'
import { Contact, Experience } from './components/ExperienceContact'
import { Hero } from './components/Hero'
import { Hotbar } from './components/Hotbar'
import { ProjectDialog } from './components/ProjectDialog'
import { Projects } from './components/Projects'
import { Skills } from './components/Skills'
import { useProjectHash } from './lib'

export function App() {
  const [slug, close] = useProjectHash()
  return (
    <>
      <Hero />
      <main>
        <About />
        <Projects />
        <Achievements />
        <Skills />
        <Experience />
      </main>
      <Contact />
      <Hotbar />
      {slug && <ProjectDialog slug={slug} onClose={close} />}
    </>
  )
}

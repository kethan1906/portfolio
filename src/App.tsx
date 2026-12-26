import { About } from './components/About'
import { Contact } from './components/Contact'
import { Header } from './components/Header'
import { ProjectPage } from './components/ProjectPage'
import { Work } from './components/Work'
import { useProjectHash } from './lib'

export function App() {
  const [slug, close] = useProjectHash()
  return (
    <>
      <Header />
      <main>
        <Work />
        <About />
      </main>
      <Contact />
      {slug && <ProjectPage slug={slug} onClose={close} />}
    </>
  )
}

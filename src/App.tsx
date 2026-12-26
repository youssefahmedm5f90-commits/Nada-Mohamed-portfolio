import { useEffect } from 'react'
import { BookScene } from './components/book/BookScene'
import { NotebookScene } from './components/book/NotebookScene'
import { LaptopScene } from './components/laptop/LaptopScene'
import { HomeScene } from './components/home/HomeScene'
import { ContactPage } from './components/contact/ContactPage'
import { MistLayer } from './components/contact/MistLayer'
import { ProjectsPage } from './components/projects/ProjectsPage'
import { PROJECTS } from './config/projects'
import { LAPTOP_SCENE } from './config/laptopScene'
import { NOTEBOOK_SCENE } from './config/notebookScene'
import { ITEMS } from './config/aboutBook'
import { useViewDirector } from './hooks/useViewDirector'
import { useViewport } from './hooks/useViewport'
import { layerRef } from './lib/viewLayers'

/** The meadow (Home), the close-ups (laptop, notebook, phone) and the pages inside them. */
export default function App() {
  const viewport = useViewport()
  useViewDirector(viewport)

  // Warm the cache so the next place never pops in.
  useEffect(() => {
    const urls = [LAPTOP_SCENE.src, NOTEBOOK_SCENE.src, '/assets/about/portrait.webp', ...PROJECTS.map((p) => p.image), ...ITEMS.flatMap((i) => (i.src ? [i.src] : []))]
    const timer = window.setTimeout(() => urls.forEach((url) => (new Image().src = url)), 1500)
    return () => window.clearTimeout(timer)
  }, [])

  return (
    <>
      <div ref={layerRef('home')} className="view-layer">
        <HomeScene />
      </div>
      <LaptopScene />
      <ProjectsPage />
      <NotebookScene />
      <BookScene />
      <ContactPage />
      <MistLayer />
    </>
  )
}

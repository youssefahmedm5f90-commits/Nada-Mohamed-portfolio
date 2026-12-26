import { lazy, Suspense, useEffect, useState } from 'react'
import { ErrorBoundary } from './components/ErrorBoundary'
import { HomeScene } from './components/home/HomeScene'
import { ITEMS } from './config/aboutBook'
import { LAPTOP_SCENE } from './config/laptopScene'
import { NOTEBOOK_SCENE } from './config/notebookScene'
import { PROJECTS } from './config/projects'
import { useViewDirector } from './hooks/useViewDirector'
import { useViewport } from './hooks/useViewport'
import { layerRef } from './lib/viewLayers'

// Everything past the meadow is loaded in the background, after the first scene is up.
const LaptopScene = lazy(() => import('./components/laptop/LaptopScene').then((m) => ({ default: m.LaptopScene })))
const ProjectsPage = lazy(() => import('./components/projects/ProjectsPage').then((m) => ({ default: m.ProjectsPage })))
const NotebookScene = lazy(() => import('./components/book/NotebookScene').then((m) => ({ default: m.NotebookScene })))
const BookScene = lazy(() => import('./components/book/BookScene').then((m) => ({ default: m.BookScene })))
const ContactPage = lazy(() => import('./components/contact/ContactPage').then((m) => ({ default: m.ContactPage })))
const MistLayer = lazy(() => import('./components/contact/MistLayer').then((m) => ({ default: m.MistLayer })))

/** The meadow (Home), the close-ups (laptop, notebook) and the pages inside them. */
export default function App() {
  const viewport = useViewport()
  useViewDirector(viewport)
  const [rest, setRest] = useState(false)

  // Once the meadow is on screen, mount the other places and warm their pictures (one at a time, so nothing stutters).
  useEffect(() => {
    const timer = window.setTimeout(() => setRest(true), 1200)
    return () => window.clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (!rest) return
    const urls = [LAPTOP_SCENE.src, NOTEBOOK_SCENE.src, ...PROJECTS.map((p) => p.image), '/assets/about/portrait.webp', ...ITEMS.flatMap((i) => (i.src ? [i.src] : []))]
    let index = 0
    let timer = 0
    const next = () => {
      if (index >= urls.length) return
      const img = new Image()
      img.decoding = 'async'
      img.src = urls[index++]
      timer = window.setTimeout(next, 250)
    }
    timer = window.setTimeout(next, 600)
    return () => window.clearTimeout(timer)
  }, [rest])

  return (
    <ErrorBoundary>
      <div ref={layerRef('home')} className="view-layer">
        <HomeScene />
      </div>
      {rest && (
        <Suspense fallback={null}>
          <LaptopScene />
          <ProjectsPage />
          <NotebookScene />
          <BookScene />
          <ContactPage />
          <MistLayer />
        </Suspense>
      )}
    </ErrorBoundary>
  )
}

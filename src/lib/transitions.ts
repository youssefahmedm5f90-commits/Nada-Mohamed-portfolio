import { LAPTOP_SCENE as L } from '../config/laptopScene'
import { NOTEBOOK_SCENE as N } from '../config/notebookScene'
import { prefersReducedMotion } from './env'
import { gsap } from './gsap'
import { restingCamera, screenCamera } from './laptopCamera'
import { getLayer } from './viewLayers'
import type { LayerKey } from './viewLayers'

/**
 * The camera moves between places. Each function returns a GSAP timeline
 * and leaves every layer in its final state, so the next transition can start cleanly.
 */
const speed = () => (prefersReducedMotion() ? 0.01 : 1)

/** Animated blur is the costliest thing here on phones, so it is lighter on small screens. */
const blurPx = (px: number) => (window.innerWidth < 700 ? Math.max(2, Math.round(px * 0.45)) : px)

function need(...keys: LayerKey[]) {
  return keys.map((key) => {
    const el = getLayer(key)
    if (!el) throw new Error(`Missing layer: ${key}`)
    return el
  })
}

const setCamera = (stage: HTMLElement, cam: { x: number; y: number; scale: number }) =>
  gsap.set(stage, { ...cam, transformOrigin: '0 0' })

type Closeup = 'laptop' | 'notebook'
const CFG = { laptop: L, notebook: N }
const KEYS: Record<Closeup, LayerKey[]> = {
  laptop: ['home', 'laptop', 'laptopCamera', 'laptopStage'],
  notebook: ['home', 'notebook', 'notebookCamera', 'notebookStage'],
}
const keysOf = (kind: Closeup): LayerKey[] => KEYS[kind]

/** Centre of the object on screen, in pixels. Read with the Home layer at rest. */
function objectCentre(home: HTMLElement, kind: Closeup | 'phone') {
  gsap.set(home, { clearProps: 'transform' })
  const img = home.querySelector(`[data-object="${kind}"] img`) ?? home
  const r = img.getBoundingClientRect()
  return { x: r.left + r.width / 2, y: r.top + r.height / 2 }
}

/** Meadow → close-up: the world rushes toward the object, then the camera swings round and settles above it. */
function homeToCloseup(kind: Closeup, width: number, height: number) {
  const [home, layer, cam, stage] = need(...keysOf(kind))
  const preview = kind === 'laptop' ? getLayer('laptopPreview') : undefined
  const k = speed()
  const c = objectCentre(home, kind)
  setCamera(stage, restingCamera(width, height, CFG[kind]))
  if (preview) gsap.set(preview, { opacity: 0, filter: 'blur(0px)' })
  gsap.set(layer, { autoAlpha: 0 })
  gsap.set(cam, { scale: 1.55, rotate: 6, xPercent: -5, filter: `blur(${blurPx(14)}px)`, transformOrigin: '50% 50%' })
  gsap.set(home, { transformOrigin: `${c.x}px ${c.y}px` })

  return gsap
    .timeline()
    .to(home, { scale: 3.6, rotate: -5, duration: 1.1 * k, ease: 'power3.in' }, 0)
    .to(layer, { autoAlpha: 1, duration: 0.5 * k, ease: 'none' }, 0.7 * k)
    .to(cam, { scale: 1, rotate: 0, xPercent: 0, filter: 'blur(0px)', duration: CFG[kind].arrive * k, ease: 'power3.out' }, 0.7 * k)
    .set(home, { autoAlpha: 0 })
}

/** Close-up → meadow: the reverse swing. */
function closeupToHome(kind: Closeup) {
  const [home, layer, cam] = need(...keysOf(kind))
  const k = speed()
  const c = objectCentre(home, kind)
  gsap.set(home, { autoAlpha: 1, scale: 3.6, rotate: -5, transformOrigin: `${c.x}px ${c.y}px` })

  return gsap
    .timeline()
    .to(cam, { scale: 1.55, rotate: 6, xPercent: -5, filter: `blur(${blurPx(14)}px)`, duration: 0.9 * k, ease: 'power2.in' }, 0)
    .to(layer, { autoAlpha: 0, duration: 0.45 * k, ease: 'none' }, 0.45 * k)
    .to(home, { scale: 1, rotate: 0, duration: 1.3 * k, ease: 'power3.out' }, 0.35 * k)
    .set(home, { clearProps: 'transform' })
    .set(cam, { clearProps: 'all' })
}

/** Laptop → inside the screen: the camera dives in, the real Projects page takes over. */
function laptopToProjects(width: number, height: number) {
  const [laptop, stage, preview, projects] = need('laptop', 'laptopStage', 'laptopPreview', 'projects')
  const k = speed()
  gsap.set(projects, { autoAlpha: 0, scale: 0.97, filter: `blur(${blurPx(10)}px)` })
  return gsap
    .timeline()
    .to(preview, { opacity: 1, filter: 'blur(0px)', duration: 0.6 * k, ease: 'power1.out' }, 0)
    .to(stage, { ...screenCamera(width, height), duration: L.zoom * k, ease: 'power3.inOut' }, 0)
    .to(projects, { autoAlpha: 1, scale: 1, filter: 'blur(0px)', duration: 0.8 * k, ease: 'power2.out' }, 0.8 * k)
    .set(laptop, { autoAlpha: 0 })
    .set(projects, { clearProps: 'filter,transform' })
}

/** Inside the screen → laptop: pull back out. */
function projectsToLaptop(width: number, height: number) {
  const [laptop, stage, preview, projects] = need('laptop', 'laptopStage', 'laptopPreview', 'projects')
  const k = speed()
  gsap.set(laptop, { autoAlpha: 1 })
  setCamera(stage, screenCamera(width, height))
  return gsap
    .timeline()
    .to(projects, { autoAlpha: 0, scale: 1.04, filter: `blur(${blurPx(8)}px)`, duration: 0.6 * k, ease: 'power2.in' }, 0)
    .to(stage, { ...restingCamera(width, height), duration: L.zoom * k, ease: 'power3.inOut' }, 0.2 * k)
    .to(preview, { opacity: 0, duration: 0.5 * k }, 0.9 * k)
    .set(projects, { clearProps: 'filter,transform' })
}

/** Where the painted open book sits on screen. The 3D book starts here. */
function paintedSpread(width: number, height: number) {
  const cam = restingCamera(width, height, N)
  const s = N.spread
  return {
    x: cam.x + (s.x + s.w / 2) * cam.scale - width / 2,
    y: cam.y + (s.y + s.h / 2) * cam.scale - height / 2,
    w: s.w * cam.scale,
  }
}

/** Notebook on the ground → the real book rises toward you and floats in front of the scene. */
function notebookToBook(width: number, height: number) {
  const [cam, book, wrap] = need('notebookCamera', 'book', 'bookWrap')
  const k = speed()
  const p = paintedSpread(width, height)
  gsap.set(book, { autoAlpha: 0 })
  gsap.set(wrap, { xPercent: -50, yPercent: -50, x: p.x, y: p.y, scale: p.w / wrap.offsetWidth, rotate: -0.5, '--lift': 0 })
  return gsap
    .timeline()
    .to(book, { autoAlpha: 1, duration: 0.25 * k, ease: 'none' }, 0)
    .to(cam, { filter: `blur(${blurPx(9)}px) brightness(0.55)`, duration: 1.2 * k, ease: 'power2.inOut' }, 0)
    .to(wrap, { x: 0, y: 0, scale: 1, rotate: 0, '--lift': 1, duration: 1.4 * k, ease: 'power3.inOut' }, 0)
}

/** The book settles back onto the ground. */
function bookToNotebook(width: number, height: number) {
  const [cam, book, wrap] = need('notebookCamera', 'book', 'bookWrap')
  const k = speed()
  const p = paintedSpread(width, height)
  return gsap
    .timeline()
    .to(wrap, { x: p.x, y: p.y, scale: p.w / wrap.offsetWidth, rotate: -0.5, '--lift': 0, duration: 1.2 * k, ease: 'power3.inOut' }, 0)
    .to(cam, { filter: 'blur(0px) brightness(1)', duration: 1.1 * k, ease: 'power2.inOut' }, 0.1 * k)
    .to(book, { autoAlpha: 0, duration: 0.25 * k, ease: 'none' }, 1 * k)
    .set(cam, { clearProps: 'filter' })
}

/** Meadow → Contact: the camera leans toward the phone, a soft cloud swallows the view, and the page is there. */
function homeToContact() {
  const [home, contact, mist] = need('home', 'contact', 'mist')
  const k = speed()
  const c = objectCentre(home, 'phone')
  const blobs = mist.querySelectorAll('.mist-blob')
  gsap.set(contact, { autoAlpha: 0, scale: 1.04 })
  gsap.set(mist, { autoAlpha: 0 })
  gsap.set(blobs, { scale: 0.5, opacity: 0 })
  gsap.set(home, { transformOrigin: `${c.x}px ${c.y}px` })
  return gsap
    .timeline()
    .to(home, { scale: 3.4, rotate: -5, duration: 1.3 * k, ease: 'power2.in' }, 0)
    .to(mist, { autoAlpha: 1, duration: 0.5 * k, ease: 'none' }, 0.65 * k)
    .to(blobs, { scale: 1.25, opacity: 1, duration: 0.7 * k, stagger: 0.06, ease: 'power2.out' }, 0.6 * k)
    .set(contact, { autoAlpha: 1 }, 1.3 * k)
    .set(home, { autoAlpha: 0 }, 1.3 * k)
    .to(contact, { scale: 1, duration: 1 * k, ease: 'power3.out' }, 1.3 * k)
    .to(blobs, { scale: 2.1, opacity: 0, duration: 1 * k, stagger: 0.05, ease: 'power2.in' }, 1.3 * k)
    .to(mist, { autoAlpha: 0, duration: 0.4 * k, ease: 'none' }, 1.9 * k)
    .set(contact, { clearProps: 'transform' })
}

/** Contact → meadow: the cloud rolls in, then the camera pulls back from the phone. */
function contactToHome() {
  const [home, contact, mist] = need('home', 'contact', 'mist')
  const k = speed()
  const c = objectCentre(home, 'phone')
  const blobs = mist.querySelectorAll('.mist-blob')
  gsap.set(blobs, { scale: 2.1, opacity: 0 })
  gsap.set(mist, { autoAlpha: 0 })
  return gsap
    .timeline()
    .to(mist, { autoAlpha: 1, duration: 0.3 * k, ease: 'none' }, 0)
    .to(blobs, { scale: 1.25, opacity: 1, duration: 0.5 * k, stagger: 0.04, ease: 'power2.out' }, 0)
    .to(contact, { autoAlpha: 0, scale: 1.04, duration: 0.4 * k, ease: 'power2.in' }, 0.35 * k)
    .set(home, { autoAlpha: 1, scale: 3.4, rotate: -5, transformOrigin: `${c.x}px ${c.y}px` }, 0.5 * k)
    .to(home, { scale: 1, rotate: 0, duration: 1.4 * k, ease: 'power3.out' }, 0.55 * k)
    .to(blobs, { scale: 2.1, opacity: 0, duration: 0.9 * k, stagger: 0.04, ease: 'power2.in' }, 0.7 * k)
    .to(mist, { autoAlpha: 0, duration: 0.3 * k, ease: 'none' }, 1.5 * k)
    .set(home, { clearProps: 'transform' })
    .set(contact, { clearProps: 'transform' })
}

export function runTransition(from: string, to: string, width: number, height: number) {
  if (from === 'home' && to === 'contact') return homeToContact()
  if (from === 'contact' && to === 'home') return contactToHome()
  if (from === 'home' && (to === 'laptop' || to === 'notebook')) return homeToCloseup(to, width, height)
  if (to === 'home' && (from === 'laptop' || from === 'notebook')) return closeupToHome(from)
  if (from === 'laptop' && to === 'projects') return laptopToProjects(width, height)
  if (from === 'projects' && to === 'laptop') return projectsToLaptop(width, height)
  if (from === 'notebook' && to === 'book') return notebookToBook(width, height)
  if (from === 'book' && to === 'notebook') return bookToNotebook(width, height)
  return null
}

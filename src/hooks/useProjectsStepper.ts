import { useCallback, useEffect, useRef, useState } from 'react'
import type { RefObject } from 'react'
import { PROJECTS } from '../config/projects'
import { prefersReducedMotion } from '../lib/env'
import { gsap, Observer, useGSAP } from '../lib/gsap'
import { slotVars } from '../lib/phoneSlots'
import { useUiStore } from '../store/useUiStore'

const LAST = PROJECTS.length - 1
const COOLDOWN_MS = 900

/**
 * The Projects page engine. One step = one app.
 * A wheel flick, swipe, key press or dot click plays a single timeline: the phones swap places in 3D,
 * the old text slides away, the new text rises in, and the background tint changes.
 */
export function useProjectsStepper(active: boolean, scope: RefObject<HTMLElement | null>, narrow: boolean) {
  const [index, setIndex] = useState(0)
  const indexRef = useRef(0)
  const busyRef = useRef(false)
  const enteredAt = useRef(0)
  const navigate = useUiStore((state) => state.navigate)

  const parts = useCallback(() => {
    const q = gsap.utils.selector(scope)
    return {
      slots: q('.pj-slot') as HTMLElement[],
      copies: q('.pj-copy') as HTMLElement[],
      bgs: q('.pj-bg') as HTMLElement[],
      q,
    }
  }, [scope])

  /** Puts everything in place for project i, with no animation. */
  const layout = useCallback(
    (i: number) => {
      const { slots, copies, bgs } = parts()
      slots.forEach((el, n) => gsap.set(el, slotVars(n - i, narrow)))
      bgs.forEach((el, n) => gsap.set(el, { opacity: n === i ? 1 : 0 }))
      copies.forEach((el, n) => {
        gsap.set(el, { autoAlpha: n === i ? 1 : 0 })
        gsap.set(el.querySelectorAll('.pj-char'), { yPercent: 0 })
        gsap.set(el.querySelectorAll('.pj-line, .pj-chip'), { y: 0, autoAlpha: 1, scale: 1 })
      })
    },
    [parts, narrow],
  )

  const { contextSafe } = useGSAP(
    () => {
      layout(indexRef.current)
      if (prefersReducedMotion()) return
      const { q } = parts()
      gsap.to(q('.pj-float'), { y: -12, duration: 2.8, ease: 'sine.inOut', yoyo: true, repeat: -1, stagger: 0.35 })
      // Phones lean toward the mouse a little.
      const tilts = q('.pj-tilt') as HTMLElement[]
      const setY = tilts.map((el) => gsap.quickTo(el, 'rotateY', { duration: 0.9, ease: 'power3' }))
      const setX = tilts.map((el) => gsap.quickTo(el, 'rotateX', { duration: 0.9, ease: 'power3' }))
      const onMove = (event: PointerEvent) => {
        if (event.pointerType === 'touch') return
        const nx = event.clientX / window.innerWidth - 0.5
        const ny = event.clientY / window.innerHeight - 0.5
        setY.forEach((fn) => fn(nx * 14))
        setX.forEach((fn) => fn(-ny * 10))
      }
      window.addEventListener('pointermove', onMove)
      return () => window.removeEventListener('pointermove', onMove)
    },
    { scope, dependencies: [narrow] },
  )

  const goTo = contextSafe((next: number) => {
    const from = indexRef.current
    if (busyRef.current || next === from || next < 0 || next > LAST) return
    busyRef.current = true
    indexRef.current = next
    setIndex(next)

    const { slots, copies, bgs } = parts()
    const dir = next > from ? 1 : -1
    const k = prefersReducedMotion() ? 0.01 : 1
    const out = copies[from]
    const inn = copies[next]
    const tl = gsap.timeline({ onComplete: () => (busyRef.current = false) })

    slots.forEach((el, n) => tl.to(el, { ...slotVars(n - next, narrow), duration: 1.15 * k, ease: 'power3.inOut' }, 0))
    tl.fromTo(
      slots[next].querySelectorAll('.phone-sheen'),
      { xPercent: -170 },
      { xPercent: 170, duration: 1.1 * k, ease: 'power2.inOut' },
      0.3 * k,
    )
    bgs.forEach((el, n) => tl.to(el, { opacity: n === next ? 1 : 0, duration: 0.9 * k, ease: 'power1.inOut' }, 0))

    tl.to(out.querySelectorAll('.pj-char'), { yPercent: -110 * dir, duration: 0.45 * k, stagger: 0.015, ease: 'power3.in' }, 0)
    tl.to(out.querySelectorAll('.pj-line, .pj-chip'), { y: -26 * dir, autoAlpha: 0, duration: 0.4 * k, stagger: 0.03, ease: 'power2.in' }, 0)
    tl.set(out, { autoAlpha: 0 }, 0.5 * k)
    tl.set(inn, { autoAlpha: 1 }, 0.45 * k)
    tl.fromTo(inn.querySelectorAll('.pj-char'), { yPercent: 110 * dir }, { yPercent: 0, duration: 0.85 * k, stagger: 0.03, ease: 'power4.out' }, 0.5 * k)
    tl.fromTo(inn.querySelectorAll('.pj-line'), { y: 34 * dir, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.7 * k, stagger: 0.07, ease: 'power3.out' }, 0.6 * k)
    tl.fromTo(inn.querySelectorAll('.pj-chip'), { y: 16 * dir, autoAlpha: 0, scale: 0.85 }, { y: 0, autoAlpha: 1, scale: 1, duration: 0.5 * k, stagger: 0.05, ease: 'back.out(2)' }, 0.85 * k)
  })

  const next = useCallback(() => goTo(indexRef.current + 1), [goTo])
  const prev = useCallback(() => goTo(indexRef.current - 1), [goTo])

  // Reset to the first app each time the page is entered.
  useEffect(() => {
    if (active) {
      enteredAt.current = performance.now()
      return
    }
    indexRef.current = 0
    busyRef.current = false
    setIndex(0)
    layout(0)
  }, [active, layout])

  // Wheel, swipe and keys.
  useEffect(() => {
    if (!active) return
    const ready = () => performance.now() - enteredAt.current > COOLDOWN_MS
    const forward = () => ready() && next()
    const back = () => {
      if (!ready()) return
      if (indexRef.current === 0) navigate('laptop')
      else prev()
    }
    const observer = Observer.create({
      target: window,
      type: 'wheel,touch',
      wheelSpeed: -1, // scroll down / swipe up = forward
      tolerance: 10,
      preventDefault: true,
      onUp: forward,
      onDown: back,
    })
    const onKey = (event: KeyboardEvent) => {
      if (['ArrowDown', 'ArrowRight', 'PageDown', ' '].includes(event.key)) {
        event.preventDefault()
        forward()
      } else if (['ArrowUp', 'ArrowLeft', 'PageUp'].includes(event.key)) {
        event.preventDefault()
        back()
      } else if (event.key === 'Escape') {
        navigate('laptop')
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      observer.kill()
      window.removeEventListener('keydown', onKey)
    }
  }, [active, next, prev, navigate])

  return { index, goTo, next, last: LAST }
}

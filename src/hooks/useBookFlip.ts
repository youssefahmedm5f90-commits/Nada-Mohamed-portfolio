import { useCallback, useLayoutEffect, useMemo, useRef, useState } from 'react'
import type { PointerEvent as ReactPointerEvent } from 'react'
import { prefersReducedMotion } from '../lib/env'
import { gsap } from '../lib/gsap'

export type BookMode = 'spread' | 'single'

/**
 * Page turning. A leaf is one sheet: its front is a right-hand page, its back the next left-hand page.
 * It swings around the spine (rotateY 0 → -180). Turned by a button, a key, the wheel, or by dragging the page itself.
 */
export function useBookFlip(count: number, mode: BookMode) {
  const leaves = useRef<(HTMLElement | null)[]>([])
  const cursorRef = useRef(0)
  const busy = useRef(false)
  const drag = useRef<{ dir: 1 | -1; i: number } | null>(null)
  const [cursor, setCursor] = useState(0)
  const last = count - 1
  const refs = useMemo(() => Array.from({ length: count }, (_, i) => (el: HTMLElement | null) => void (leaves.current[i] = el)), [count])
  const k = () => (prefersReducedMotion() ? 0.01 : 1)

  const shade = (el: HTMLElement) => {
    const p = Math.abs(Number(gsap.getProperty(el, 'rotateY'))) / 180
    el.style.setProperty('--s', Math.sin(p * Math.PI).toFixed(3))
  }
  /** Leaf i sitting still, flipped or not, in the right stacking order. */
  const rest = useCallback(
    (i: number, flipped: boolean) => {
      const el = leaves.current[i]
      if (!el) return
      gsap.set(el, {
        rotateY: flipped ? -180 : 0,
        zIndex: flipped ? i + 1 : count - i,
        visibility: mode === 'single' && flipped ? 'hidden' : 'inherit',
      })
      el.style.setProperty('--s', '0')
    },
    [count, mode],
  )
  const lift = (el: HTMLElement) => gsap.set(el, { zIndex: count + 5, visibility: 'inherit' })

  const reset = useCallback(() => {
    gsap.killTweensOf(leaves.current.filter(Boolean))
    for (let i = 0; i < count; i++) rest(i, false)
    cursorRef.current = 0
    busy.current = false
    drag.current = null
    setCursor(0)
  }, [count, rest])

  useLayoutEffect(() => {
    reset()
  }, [reset])

  const turn = useCallback(
    (dir: 1 | -1) => {
      const c = cursorRef.current
      if (busy.current || (dir === 1 && c >= last) || (dir === -1 && c <= 0)) return false
      const i = dir === 1 ? c : c - 1
      const el = leaves.current[i]
      if (!el) return false
      busy.current = true
      lift(el)
      gsap.to(el, {
        rotateY: dir === 1 ? -180 : 0,
        duration: 1.15 * k(),
        ease: 'power2.inOut',
        onUpdate: () => shade(el),
        onComplete: () => {
          rest(i, dir === 1)
          cursorRef.current = c + dir
          setCursor(c + dir)
          busy.current = false
        },
      })
      return true
    },
    [last, rest],
  )
  const next = useCallback(() => turn(1), [turn])
  const prev = useCallback(() => turn(-1), [turn])

  /** Dragging a page with the pointer. */
  const pointer = useRef<{ x: number; y: number; t: number; vx: number; moved: boolean; width: number; left: number; id: number } | null>(null)

  const onPointerDown = useCallback((event: ReactPointerEvent<HTMLElement>) => {
    if (event.button > 0) return
    const rect = event.currentTarget.getBoundingClientRect()
    pointer.current = { x: event.clientX, y: event.clientY, t: performance.now(), vx: 0, moved: false, width: rect.width, left: rect.left, id: event.pointerId }
  }, [])

  const onPointerMove = useCallback(
    (event: ReactPointerEvent<HTMLElement>) => {
      const p = pointer.current
      if (!p) return
      const dx = event.clientX - p.x
      const now = performance.now()
      p.vx = (event.clientX - (p.x + (drag.current ? dx : 0))) / Math.max(1, now - p.t) // rough
      if (!drag.current) {
        if (Math.abs(dx) < 8 || Math.abs(dx) < Math.abs(event.clientY - p.y)) return
        const dir: 1 | -1 = dx < 0 ? 1 : -1
        const c = cursorRef.current
        if (busy.current || (dir === 1 && c >= last) || (dir === -1 && c <= 0)) return
        const i = dir === 1 ? c : c - 1
        const el = leaves.current[i]
        if (!el) return
        busy.current = true
        drag.current = { dir, i }
        p.moved = true
        lift(el)
        event.currentTarget.setPointerCapture(p.id)
        p.x = event.clientX
        p.t = now
        return
      }
      const { dir, i } = drag.current
      const el = leaves.current[i]!
      const amount = Math.min(1, Math.max(0, (dir === 1 ? p.x - event.clientX : event.clientX - p.x) / (p.width * (mode === 'single' ? 0.9 : 0.55))))
      gsap.set(el, { rotateY: dir === 1 ? -180 * amount : -180 * (1 - amount) })
      shade(el)
      p.vx = (event.clientX - p.x) / Math.max(1, now - p.t)
    },
    [last, mode],
  )

  const onPointerUp = useCallback(
    (event: ReactPointerEvent<HTMLElement>) => {
      const p = pointer.current
      pointer.current = null
      if (!p) return
      const d = drag.current
      if (!d) {
        // A tap on the outer edge of the book turns the page.
        if (Math.hypot(event.clientX - p.x, event.clientY - p.y) > 8) return
        const rel = (event.clientX - p.left) / p.width
        const zone = mode === 'single' ? 0.3 : 0.18
        if (rel > 1 - zone) next()
        else if (rel < zone) prev()
        return
      }
      drag.current = null
      const el = leaves.current[d.i]!
      const angle = Math.abs(Number(gsap.getProperty(el, 'rotateY')))
      const amount = d.dir === 1 ? angle / 180 : 1 - angle / 180
      const flick = d.dir === 1 ? p.vx < -0.5 : p.vx > 0.5
      const commit = amount > 0.35 || flick
      const flipped = d.dir === 1 ? commit : !commit
      gsap.to(el, {
        rotateY: flipped ? -180 : 0,
        duration: (0.35 + 0.6 * (commit ? 1 - amount : amount)) * k(),
        ease: 'power2.out',
        onUpdate: () => shade(el),
        onComplete: () => {
          rest(d.i, flipped)
          if (commit) {
            cursorRef.current += d.dir
            setCursor(cursorRef.current)
          }
          busy.current = false
        },
      })
    },
    [mode, next, prev, rest],
  )

  return { leafRef: (i: number) => refs[i], cursor, next, prev, reset, onPointerDown, onPointerMove, onPointerUp, last }
}

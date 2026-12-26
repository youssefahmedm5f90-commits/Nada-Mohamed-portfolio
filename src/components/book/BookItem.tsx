import { useEffect, useRef } from 'react'
import type { CSSProperties, PointerEvent } from 'react'
import { savedPosition, savePosition } from '../../lib/itemPositions'
import { useUiStore } from '../../store/useUiStore'
import type { BookItem as Item } from '../../types/book'

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v))
let topZ = 20

/** Light colours get dark text, dark colours get white text. */
const inkFor = (hex: string) => {
  const n = parseInt(hex.slice(1), 16)
  const lum = (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255
  return lum > 0.62 ? '#2b1a1e' : '#fff'
}

/** One thing stuck on a page. Drag it anywhere on the page; click (without dragging) to open its details. */
export function BookItem({ item }: { item: Item }) {
  const ref = useRef<HTMLDivElement>(null)
  const openDetail = useUiStore((state) => state.openDetail)
  const start = savedPosition(item.id) ?? { x: item.x, y: item.y }

  useEffect(() => {
    const home = () => {
      const el = ref.current
      if (!el) return
      el.style.transition = 'left .6s cubic-bezier(.3,1.3,.5,1), top .6s cubic-bezier(.3,1.3,.5,1), transform .2s ease, filter .2s ease'
      el.style.left = `${item.x}%`
      el.style.top = `${item.y}%`
      window.setTimeout(() => (el.style.transition = ''), 700)
    }
    window.addEventListener('book-reset', home)
    return () => window.removeEventListener('book-reset', home)
  }, [item.x, item.y])

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.button > 0) return
    event.stopPropagation()
    const el = ref.current!
    const page = el.parentElement!.getBoundingClientRect()
    const from = { x: event.clientX, y: event.clientY, px: parseFloat(el.style.left), py: parseFloat(el.style.top) }
    let moved = 0
    el.setPointerCapture(event.pointerId)
    el.style.zIndex = String(++topZ)
    el.dataset.drag = 'true'

    const onMove = (e: globalThis.PointerEvent) => {
      const dx = e.clientX - from.x
      const dy = e.clientY - from.y
      moved = Math.max(moved, Math.hypot(dx, dy))
      el.style.left = `${clamp(from.px + (dx / page.width) * 100, 6, 94)}%`
      el.style.top = `${clamp(from.py + (dy / page.height) * 100, 5, 95)}%`
    }
    const onUp = () => {
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerup', onUp)
      el.removeEventListener('pointercancel', onUp)
      delete el.dataset.drag
      if (moved > 6) savePosition(item.id, { x: parseFloat(el.style.left), y: parseFloat(el.style.top) })
      else if (item.detail) openDetail(item.detail)
    }
    el.addEventListener('pointermove', onMove)
    el.addEventListener('pointerup', onUp)
    el.addEventListener('pointercancel', onUp)
  }

  const tone = item.tone ?? '#7d1c30'
  const style = {
    left: `${start.x}%`,
    top: `${start.y}%`,
    width: `${item.w}%`,
    '--rot': `${item.rot}deg`,
    '--tone': tone,
    '--ink': inkFor(tone),
  } as CSSProperties

  return (
    <div
      ref={ref}
      className="bk-item"
      data-kind={item.kind}
      data-frame={item.frame}
      data-shape={item.shape}
      data-dashed={item.dashed}
      data-open={Boolean(item.detail)}
      style={style}
      onPointerDown={onPointerDown}
    >
      {item.kind === 'sticker' ? (
        <div className="it-sticker">
          <b>{item.label}</b>
          {item.sub && <small>{item.sub}</small>}
        </div>
      ) : (
        <figure className="it-media">
          <img src={item.src} alt={item.alt ?? ''} draggable={false} decoding="async" />
          {(item.kind === 'photo' || item.kind === 'cert') && item.frame !== 'round' && <i className="it-tape" />}
        </figure>
      )}
    </div>
  )
}

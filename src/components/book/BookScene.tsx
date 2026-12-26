import { useEffect, useMemo, useRef } from 'react'
import { CONTACT } from '../../config/contact'
import { BOOK_COPY } from '../../config/notebookScene'
import { useBookFlip } from '../../hooks/useBookFlip'
import type { BookMode } from '../../hooks/useBookFlip'
import { useBookInput } from '../../hooks/useBookInput'
import { useViewport } from '../../hooks/useViewport'
import { prefersReducedMotion } from '../../lib/env'
import { gsap } from '../../lib/gsap'
import { resetPositions } from '../../lib/itemPositions'
import { layerRef } from '../../lib/viewLayers'
import { useUiStore } from '../../store/useUiStore'
import { Book } from './Book'
import { DetailOverlay } from './DetailOverlay'
import { pageContent } from './pageContent'

function BookStage({ mode }: { mode: BookMode }) {
  const view = useUiStore((state) => state.view)
  const pending = useUiStore((state) => state.pending)
  const detail = useUiStore((state) => state.detail)
  const navigate = useUiStore((state) => state.navigate)
  const floatRef = useRef<HTMLDivElement>(null)
  const pages = useMemo(() => pageContent(() => window.open(CONTACT.whatsapp, '_blank', 'noopener')), [])
  const count = mode === 'single' ? pages.length : pages.length / 2
  const flip = useBookFlip(count, mode)
  const resting = view === 'book' && !pending

  useBookInput({ enabled: resting && !detail, next: flip.next, prev: flip.prev, atStart: flip.cursor === 0 })

  // Back on the ground: close any open card and turn back to the first page.
  useEffect(() => {
    if (view !== 'book' && !pending) flip.reset()
  }, [view, pending, flip.reset]) // eslint-disable-line react-hooks/exhaustive-deps

  // A slow float, only while the book is in your hands.
  useEffect(() => {
    if (!resting || prefersReducedMotion() || !floatRef.current) return
    const tween = gsap.to(floatRef.current, { y: -7, rotate: 0.35, duration: 3.2, ease: 'sine.inOut', yoyo: true, repeat: -1 })
    return () => {
      tween.kill()
      gsap.set(floatRef.current, { y: 0, rotate: 0 })
    }
  }, [resting])

  const handlers = { onPointerDown: flip.onPointerDown, onPointerMove: flip.onPointerMove, onPointerUp: flip.onPointerUp, onPointerCancel: flip.onPointerUp }
  const shown = mode === 'single' ? `${flip.cursor + 1}` : `${2 * flip.cursor + 1}–${2 * flip.cursor + 2}`

  return (
    <>
      <div ref={layerRef('bookWrap')} className="bk-wrap" data-mode={mode}>
        <div ref={floatRef} className="bk-float">
          <Book mode={mode} pages={pages} leafRef={flip.leafRef} cursor={flip.cursor} handlers={handlers} />
        </div>
      </div>
      <button type="button" className="view-back" data-show={resting} onClick={() => navigate('notebook')}>
        {BOOK_COPY.back}
      </button>
      <button type="button" className="view-back bk-reset" data-show={resting} onClick={resetPositions}>
        ↺ <span>Reset stickers &amp; photos</span>
      </button>
      <div className="bk-nav" data-show={resting}>
        <button type="button" aria-label={BOOK_COPY.prev} onClick={flip.prev} disabled={flip.cursor === 0}>
          ‹
        </button>
        <span>
          <b>{shown}</b> / {pages.length}
        </span>
        <button type="button" aria-label={BOOK_COPY.next} onClick={flip.next} disabled={flip.cursor >= flip.last}>
          ›
        </button>
      </div>
      <p className="bk-tip" data-show={resting && flip.cursor === 0}>
        {BOOK_COPY.tip}
      </p>
    </>
  )
}

/** The notebook, lifted off the ground and floating in front of you. */
export function BookScene() {
  const { width, height } = useViewport()
  const mode: BookMode = width / height < 0.95 ? 'single' : 'spread'
  return (
    <div ref={layerRef('book')} className="book-layer">
      <div className="book-vignette" />
      <BookStage key={mode} mode={mode} />
      <DetailOverlay />
    </div>
  )
}

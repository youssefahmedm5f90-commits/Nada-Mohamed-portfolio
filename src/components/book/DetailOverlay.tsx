import { useEffect } from 'react'
import { BOOK_COPY } from '../../config/notebookScene'
import { DETAILS } from '../../config/aboutBook'
import { useUiStore } from '../../store/useUiStore'

/** The card that opens when a certificate or an event photo is clicked. */
export function DetailOverlay() {
  const id = useUiStore((state) => state.detail)
  const close = useUiStore((state) => state.closeDetail)
  const detail = id ? DETAILS[id] : null

  useEffect(() => {
    if (!id) return
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && (event.stopPropagation(), close())
    window.addEventListener('keydown', onKey, true)
    return () => window.removeEventListener('keydown', onKey, true)
  }, [id, close])

  return (
    <div className="bk-overlay" data-open={Boolean(detail)} onClick={close} role="dialog" aria-modal="true" aria-hidden={!detail}>
      {detail && (
        <div className="bk-card" onClick={(event) => event.stopPropagation()}>
          {detail.image && <img src={detail.image} alt={detail.title} />}
          <div className="bk-card-text">
            {detail.kicker && <span className="bk-kicker">{detail.kicker}</span>}
            <h3>{detail.title}</h3>
            {detail.meta.map((line) => (
              <p className="bk-meta" key={line}>
                {line}
              </p>
            ))}
            <p>{detail.text}</p>
          </div>
          <button type="button" className="bk-close" onClick={close} aria-label={BOOK_COPY.close}>
            ×
          </button>
        </div>
      )}
    </div>
  )
}

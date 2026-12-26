import type { ReactNode } from 'react'
import { ITEMS } from '../../config/aboutBook'
import type { BookMode } from '../../hooks/useBookFlip'
import { BookItem } from './BookItem'

interface Props {
  mode: BookMode
  pages: ReactNode[]
  leafRef: (i: number) => (el: HTMLElement | null) => void
  cursor: number
  handlers: Record<string, unknown>
}

function Page({ index, side, live, children }: { index: number | null; side: 'l' | 'r'; live: boolean; children?: ReactNode }) {
  return (
    <div className="bk-page" data-side={side} data-live={live}>
      <div className="bk-sheet">
        {index !== null && (
          <>
            <div className="bk-text">{children}</div>
            {ITEMS.filter((item) => item.page === index).map((item) => (
              <BookItem key={item.id} item={item} />
            ))}
          </>
        )}
      </div>
    </div>
  )
}

/**
 * The 3D book. Spread mode: two pages side by side, each leaf = front (right page) + back (next left page).
 * Single mode (tall screens): one page at a time, each leaf = a page and a blank back.
 */
export function Book({ mode, pages, leafRef, cursor, handlers }: Props) {
  const single = mode === 'single'
  const leafCount = single ? pages.length : pages.length / 2
  const flipped = cursor
  return (
    <div className="bk" data-mode={mode} style={{ '--fl': flipped, '--ur': leafCount - flipped } as React.CSSProperties}>
      <div className="bk-cover" />
      <div className="bk-spread" {...handlers}>
        {!single && (
          <div className="bk-base">
            <Page index={0} side="l" live={cursor === 0}>
              {pages[0]}
            </Page>
          </div>
        )}
        {Array.from({ length: leafCount }, (_, i) => (
          <div className="bk-leaf" key={i} ref={leafRef(i)}>
            <div className="bk-face">
              <Page index={single ? i : 2 * i + 1} side="r" live={single ? cursor === i : cursor === i}>
                {single ? pages[i] : pages[2 * i + 1]}
              </Page>
            </div>
            <div className="bk-face bk-back">
              <Page index={single ? null : 2 * i + 2 < pages.length ? 2 * i + 2 : null} side="l" live={cursor === i + 1}>
                {single ? null : pages[2 * i + 2]}
              </Page>
            </div>
          </div>
        ))}
        {!single && <i className="bk-spine" />}
      </div>
    </div>
  )
}

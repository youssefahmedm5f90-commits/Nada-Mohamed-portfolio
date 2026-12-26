/** Remembers where each sticker / photo was left. Stored in the visitor's browser only. */
const KEY = 'about-book-positions-v1'

type Positions = Record<string, { x: number; y: number }>

let cache: Positions | null = null

function read(): Positions {
  if (cache) return cache
  try {
    cache = JSON.parse(localStorage.getItem(KEY) ?? '{}') as Positions
  } catch {
    cache = {}
  }
  return cache
}

export const savedPosition = (id: string) => read()[id]

export function savePosition(id: string, pos: { x: number; y: number }) {
  read()[id] = pos
  try {
    localStorage.setItem(KEY, JSON.stringify(cache))
  } catch {
    /* private mode: positions simply won't be remembered */
  }
}

/** Forget every saved spot and tell the items on screen to glide back to where they started. */
export function resetPositions() {
  cache = {}
  try {
    localStorage.removeItem(KEY)
  } catch {
    /* ignore */
  }
  window.dispatchEvent(new Event('book-reset'))
}

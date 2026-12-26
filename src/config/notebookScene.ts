/** Numbers for the notebook close-up. All in the 2000x1125 space of public/assets/notebook-closeup.webp. */
export const NOTEBOOK_SCENE = {
  src: '/assets/notebook-closeup.webp',
  width: 2000,
  height: 1125,
  /** Where the two open pages are painted. The real 3D book starts exactly here, then rises toward you. */
  spread: { x: 415, y: 165, w: 1225, h: 815 },
  focus: { x: 1000, y: 575 },
  objectWidth: 1400,
  /** Clickable outline of the notebook. */
  hit: [
    [345, 290], [560, 215], [950, 140], [1500, 160], [1650, 200], [1700, 330], [1690, 620], [1860, 760],
    [1800, 800], [1700, 830], [1690, 960], [1440, 1010], [1130, 1000], [1010, 960], [560, 990], [420, 1010], [345, 930],
  ],
  arrive: 1.5,
} as const

export const NOTEBOOK_COPY = {
  hint: 'Scroll down to open my notebook, or click it',
  hintTouch: 'Swipe up to open my notebook, or tap it',
  back: '← Back to the meadow',
} as const

export const BOOK_COPY = {
  back: '← Back to the notebook',
  tip: 'scroll or drag a page to turn it · move my stickers around!',
  prev: 'Previous page',
  next: 'Next page',
  close: 'Close',
} as const

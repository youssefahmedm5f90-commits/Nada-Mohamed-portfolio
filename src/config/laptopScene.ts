/** Numbers for the laptop close-up. All in the 2000x1125 space of public/assets/laptop-closeup.webp. */
export const LAPTOP_SCENE = {
  src: '/assets/laptop-closeup.webp',
  width: 2000,
  height: 1125,
  /** The glass part of the screen. A black layer covers the code that is painted in the picture. */
  screen: { x: 674, y: 264, w: 654, h: 410 },
  /** Point of the picture that stays centred on screen. */
  focus: { x: 1000, y: 585 },
  /** Width of the object in the picture. Tall screens scale to fit this. */
  objectWidth: 940,
  /** Clickable outline of the laptop (lid + base). */
  hit: [
    [648, 228], [1352, 228], [1352, 705], [1470, 950], [1465, 975],
    [1400, 987], [600, 987], [535, 975], [530, 950], [648, 705],
  ],
  /** Seconds. */
  arrive: 1.5,
  zoom: 1.5,
} as const

export const LAPTOP_COPY = {
  hint: 'Scroll down to see my projects, or click the laptop',
  hintTouch: 'Swipe up to see my projects, or tap the laptop',
  back: '← Back to the meadow',
} as const

export const PROJECTS_COPY = {
  back: '← Back to the laptop',
  next: 'scroll for the next app',
  last: "that's all for now",
  eyebrow: 'My apps',
} as const

export const clamp = (value: number, min: number, max: number) =>
  Math.max(min, Math.min(max, value))

export const lerp = (from: number, to: number, amount: number) => from + (to - from) * amount

/** 0..1 -> 0..1 with soft start and end. */
export const smoothstep = (x: number) => x * x * (3 - 2 * x)

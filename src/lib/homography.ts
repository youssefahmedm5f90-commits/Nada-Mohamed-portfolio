type Pair = readonly [number, number]
type Quad = readonly [Pair, Pair, Pair, Pair]

/** Solve A·h = b with Gaussian elimination (8 equations, 8 unknowns). */
function solveLinear(A: number[][], b: number[]): number[] {
  const n = b.length
  for (let col = 0; col < n; col++) {
    let pivot = col
    for (let row = col + 1; row < n; row++) {
      if (Math.abs(A[row][col]) > Math.abs(A[pivot][col])) pivot = row
    }
    ;[A[col], A[pivot]] = [A[pivot], A[col]]
    ;[b[col], b[pivot]] = [b[pivot], b[col]]
    for (let row = col + 1; row < n; row++) {
      const factor = A[row][col] / A[col][col]
      for (let k = col; k < n; k++) A[row][k] -= factor * A[col][k]
      b[row] -= factor * b[col]
    }
  }
  const x = new Array<number>(n).fill(0)
  for (let row = n - 1; row >= 0; row--) {
    let sum = b[row]
    for (let k = row + 1; k < n; k++) sum -= A[row][k] * x[k]
    x[row] = sum / A[row][row]
  }
  return x
}

/** Homography that maps 4 source points onto 4 destination points. */
export function solveHomography(src: Quad, dst: Quad): number[] {
  const A: number[][] = []
  const b: number[] = []
  for (let i = 0; i < 4; i++) {
    const [x, y] = src[i]
    const [u, v] = dst[i]
    A.push([x, y, 1, 0, 0, 0, -u * x, -u * y])
    b.push(u)
    A.push([0, 0, 0, x, y, 1, -v * x, -v * y])
    b.push(v)
  }
  return solveLinear(A, b)
}

/**
 * CSS matrix3d() that maps a width x height rectangle onto a quad
 * (top-left, top-right, bottom-right, bottom-left). Use with transform-origin: 0 0.
 */
export function rectToQuadMatrix3d(width: number, height: number, quad: Quad): string {
  const h = solveHomography(
    [
      [0, 0],
      [width, 0],
      [width, height],
      [0, height],
    ],
    quad,
  )
  const m = [h[0], h[3], 0, h[6], h[1], h[4], 0, h[7], 0, 0, 1, 0, h[2], h[5], 0, 1]
  return `matrix3d(${m.join(',')})`
}

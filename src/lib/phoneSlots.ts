/**
 * Where each phone sits, relative to the one in front.
 * offset 0 = the phone being shown, +1 = next (peeking behind), -1 = the one just left.
 */
export function slotVars(offset: number, narrow: boolean) {
  if (offset === 0) {
    return {
      xPercent: -50, yPercent: -50, x: 0, z: 0, scale: 1,
      rotateY: narrow ? -6 : -14, rotateX: 4, rotateZ: narrow ? 0 : 2,
      autoAlpha: 1, filter: 'blur(0px)', zIndex: 10,
    }
  }
  if (offset > 0) {
    const k = Math.min(offset, 3)
    return {
      xPercent: -50 + (narrow ? 62 : 70) * k, yPercent: -50, x: 0, z: -240 * k, scale: 1 - 0.17 * k,
      rotateY: -24, rotateX: 4, rotateZ: 2,
      autoAlpha: k === 1 ? 0.5 : 0, filter: `blur(${2 * k}px)`, zIndex: 10 - k,
    }
  }
  const k = Math.min(-offset, 2)
  return {
    xPercent: -50 - 70 * k, yPercent: -56, x: 0, z: -300, scale: 0.78,
    rotateY: 26, rotateX: 4, rotateZ: -4,
    autoAlpha: 0, filter: 'blur(3px)', zIndex: 5,
  }
}

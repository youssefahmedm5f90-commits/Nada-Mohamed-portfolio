import { useCallback, useMemo, useRef } from 'react'
import { TWEEN } from '../config/scene'
import { gsap, useGSAP } from '../lib/gsap'
import { clamp } from '../lib/math'
import { prefersReducedMotion } from '../lib/env'

/**
 * The one number that drives the intro: 0 = close-up, 1 = full scene.
 * It lives in a ref (not React state) so animating it never re-renders React.
 */
export function useSceneProgress() {
  const progressRef = useRef(0)
  const animatingRef = useRef(false)
  const tweenRef = useRef<gsap.core.Tween | null>(null)
  /** Stays locked until the art has loaded, so an early scroll can't skip the intro. */
  const lockedRef = useRef(true)
  const { contextSafe } = useGSAP()

  const stop = useCallback(() => {
    tweenRef.current?.kill()
    tweenRef.current = null
    animatingRef.current = false
  }, [])

  /** Animate to 0 or 1. Time scales with the distance left to travel. */
  const goToUnstable = contextSafe((target: number, seconds: number = TWEEN.seconds) => {
    if (lockedRef.current) return
    stop()
    const distance = Math.abs(target - progressRef.current)
    if (distance < 0.001) {
      progressRef.current = target
      return
    }
    if (prefersReducedMotion()) {
      progressRef.current = target
      return
    }
    animatingRef.current = true
    tweenRef.current = gsap.to(progressRef, {
      current: target,
      duration: seconds * Math.max(TWEEN.minFraction, distance),
      ease: TWEEN.ease,
      onComplete: () => {
        animatingRef.current = false
      },
    })
  })

  /** Same function every render, so listeners that use it are not torn down mid-gesture. */
  const goToRef = useRef(goToUnstable)
  goToRef.current = goToUnstable
  const goTo = useCallback(
    (target: number, seconds?: number) => goToRef.current(target, seconds),
    [],
  )

  /** Jump (or follow a finger) without animating. */
  const setProgress = useCallback(
    (value: number) => {
      if (lockedRef.current) return
      stop()
      progressRef.current = clamp(value, 0, 1)
    },
    [stop],
  )

  const unlock = useCallback(() => {
    lockedRef.current = false
  }, [])

  return useMemo(
    () => ({ progressRef, animatingRef, goTo, setProgress, unlock }),
    [goTo, setProgress, unlock],
  )
}

export type SceneProgress = ReturnType<typeof useSceneProgress>

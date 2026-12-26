import { useEffect } from 'react'
import type { RefObject } from 'react'
import { CLOUDS, CLOUD_WRAP_MARGIN, STAGE } from '../config/scene'
import { prefersReducedMotion } from '../lib/env'
import { gsap } from '../lib/gsap'

/**
 * Slowly moves each cloud sideways and wraps it round when it leaves the stage.
 * The container's children must be the cloud images in the same order as CLOUDS.
 */
export function useCloudDrift(containerRef: RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const reduced = prefersReducedMotion()
    const span = STAGE.width + CLOUD_WRAP_MARGIN * 2

    const move = () => {
      const container = containerRef.current
      if (!container) return
      const seconds = gsap.ticker.time
      CLOUDS.forEach((cloud, index) => {
        const element = container.children[index] as HTMLElement | undefined
        if (!element) return
        const travelled = reduced ? 0 : seconds * cloud.speed
        const x = ((cloud.startX + travelled) % span) - CLOUD_WRAP_MARGIN - cloud.width / 2
        const bob = reduced ? 0 : Math.sin(seconds / 4 + index * 1.7) * 6
        element.style.transform = `translate(${x.toFixed(1)}px, ${(cloud.y + bob).toFixed(1)}px)`
      })
    }

    gsap.ticker.add(move)
    move()
    return () => gsap.ticker.remove(move)
  }, [containerRef])
}

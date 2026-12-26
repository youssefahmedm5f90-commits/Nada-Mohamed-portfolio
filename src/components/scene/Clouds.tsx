import { useRef } from 'react'
import { CLOUDS } from '../../config/scene'
import { useCloudDrift } from '../../hooks/useCloudDrift'

/** Drifting clouds. Positions are set every frame by useCloudDrift. */
export function Clouds() {
  const containerRef = useRef<HTMLDivElement>(null)
  useCloudDrift(containerRef)
  return (
    <div ref={containerRef}>
      {CLOUDS.map((cloud, index) => (
        <img
          key={index}
          className="cloud"
          src={cloud.src}
          alt=""
          decoding="async"
          style={{ width: cloud.width, opacity: cloud.opacity }}
        />
      ))}
    </div>
  )
}

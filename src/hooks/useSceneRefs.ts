import { useRef } from 'react'
import type { RefObject } from 'react'

/** DOM elements the renderer moves directly each frame (no React re-render). */
export interface SceneRefs {
  stage: RefObject<HTMLDivElement | null>
  /** Wrapper that gets the depth-of-field blur (sky, clouds, earth, tree). */
  blur: RefObject<HTMLDivElement | null>
  sky: RefObject<HTMLDivElement | null>
  background: RefObject<HTMLDivElement | null>
  foreground: RefObject<HTMLDivElement | null>
  warmGlow: RefObject<HTMLDivElement | null>
  vignette: RefObject<HTMLDivElement | null>
}

export function useSceneRefs(): SceneRefs {
  return {
    stage: useRef<HTMLDivElement>(null),
    blur: useRef<HTMLDivElement>(null),
    sky: useRef<HTMLDivElement>(null),
    background: useRef<HTMLDivElement>(null),
    foreground: useRef<HTMLDivElement>(null),
    warmGlow: useRef<HTMLDivElement>(null),
    vignette: useRef<HTMLDivElement>(null),
  }
}

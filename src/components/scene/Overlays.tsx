import type { SceneRefs } from '../../hooks/useSceneRefs'

/** Warm glow + dark edges (strong during the close-up) and a paper grain over everything. */
export function Overlays({ refs }: { refs: SceneRefs }) {
  return (
    <>
      <div ref={refs.warmGlow} className="overlay overlay-warm" />
      <div ref={refs.vignette} className="overlay overlay-vignette" />
    </>
  )
}

export function PaperGrain() {
  return <div className="overlay overlay-grain" />
}

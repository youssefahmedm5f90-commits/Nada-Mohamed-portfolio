/** Phones only: the meadow is wider than the screen, so tell people they can drag sideways. Fades by itself. */
export function PanHint({ visible }: { visible: boolean }) {
  if (!visible) return null
  return (
    <p className="pan-hint" aria-hidden>
      <i>←</i> drag to explore <i>→</i>
    </p>
  )
}

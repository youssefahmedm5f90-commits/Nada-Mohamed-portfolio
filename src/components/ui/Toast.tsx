import { useEffect } from 'react'
import { TOAST_MS } from '../../config/scene'
import { useUiStore } from '../../store/useUiStore'

/** Short message at the bottom. Hides itself after a moment. */
export function Toast() {
  const message = useUiStore((state) => state.toast)
  const hideToast = useUiStore((state) => state.hideToast)

  useEffect(() => {
    if (!message) return
    const timer = window.setTimeout(hideToast, TOAST_MS)
    return () => window.clearTimeout(timer)
  }, [message, hideToast])

  return (
    <div
      role="status"
      className={`pointer-events-none fixed bottom-[calc(30px+env(safe-area-inset-bottom,0px))] left-1/2 z-30 max-w-[calc(100vw-32px)] -translate-x-1/2 rounded-full bg-accent px-5 py-3 text-center text-[15px] font-semibold text-accent-ink transition duration-300 ${
        message ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'
      }`}
    >
      {message}
    </div>
  )
}

import { create } from 'zustand'
import type { Phase } from '../types/scene'

/** The three "places" of the site. Home is the meadow, laptop is the close-up, projects is inside the screen. */
export type View = 'home' | 'laptop' | 'projects' | 'notebook' | 'book' | 'contact'

interface UiState {
  /** Where the intro camera is. Changes only a few times per run, so React re-rendering is fine. */
  phase: Phase
  setPhase: (phase: Phase) => void
  /** The place we are in (or just left, while a transition runs). */
  view: View
  /** The place we are travelling to. null when nothing is moving. */
  pending: View | null
  navigate: (to: View) => void
  arrive: (to: View) => void
  /** Which photo / certificate detail card is open on the About book. */
  detail: string | null
  openDetail: (id: string) => void
  closeDetail: () => void
  /** Short message at the bottom of the screen. */
  toast: string | null
  showToast: (message: string) => void
  hideToast: () => void
}

export const useUiStore = create<UiState>((set, get) => ({
  phase: 'intro',
  setPhase: (phase) => set({ phase }),
  view: 'home',
  pending: null,
  navigate: (to) => {
    if (get().pending || get().view === to) return
    set({ pending: to })
  },
  arrive: (to) => set({ view: to, pending: null }),
  detail: null,
  openDetail: (id) => set({ detail: id }),
  closeDetail: () => set({ detail: null }),
  toast: null,
  showToast: (message) => set({ toast: message }),
  hideToast: () => set({ toast: null }),
}))

/** True when the Home scene should react to the wheel, keys, touch and pointer. */
export const homeIsInteractive = () => {
  const { view, pending } = useUiStore.getState()
  return view === 'home' && pending === null
}

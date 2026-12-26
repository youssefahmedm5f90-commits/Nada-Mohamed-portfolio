import { useCallback } from 'react'
import { comingSoonMessage } from '../config/site'
import { useUiStore } from '../store/useUiStore'
import type { SectionKey } from '../types/scene'

/**
 * What happens when someone picks a section (nav button, CTA, or a hotspot).
 * For now it shows a message. This is the one place to add real navigation later.
 */
export function useOpenSection() {
  const showToast = useUiStore((state) => state.showToast)
  const navigate = useUiStore((state) => state.navigate)
  return useCallback(
    (section: SectionKey) => {
      if (section === 'work') return navigate('laptop')
      if (section === 'about') return navigate('notebook')
      if (section === 'contact') return navigate('contact')
      showToast(comingSoonMessage(section))
    },
    [showToast, navigate],
  )
}

import type { HotspotKey, SectionKey } from '../types/scene'

/** All the words on the Home screen. Edit here. */
export const SITE = {
  name: 'Nada Mohamed',
  role: 'Junior Flutter engineer',
  eyebrow: "Hi, I'm Nada Mohamed",
  headline: 'Where apps bloom.',
  subline:
    'Junior Flutter engineer building smooth, delightful mobile apps with clean code and an eye for detail.',
  primaryCta: 'See my apps →',
  secondaryCta: "Let's talk",
  scrollCue: 'scroll to zoom out',
  loading: 'growing the meadow…',
} as const

export const SECTION_LABELS: Record<SectionKey, string> = {
  work: 'Work',
  about: 'About me',
  contact: 'Contact',
}

export const NAV_ITEMS: readonly SectionKey[] = ['work', 'about', 'contact']

/** Small typed label shown when hovering each object. */
export const HOTSPOT_LABELS: Record<HotspotKey, string> = {
  laptop: 'my apps',
  notebook: 'about me',
  phone: 'say hello',
  tree: 'this is my favorite fruit',
}

export const comingSoonMessage = (section: SectionKey) =>
  `Opening “${SECTION_LABELS[section]}”… this section is coming next`

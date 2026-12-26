import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { DETAILS, ITEMS } from '../config/aboutBook'
import { CONTACT } from '../config/contact'
import { PROJECTS } from '../config/projects'
import { ASSETS, HOTSPOTS } from '../config/scene'

const pub = (url: string) => join(process.cwd(), 'public', url)

describe('content', () => {
  it('every image the site mentions exists in public/', () => {
    const urls = [
      ...Object.values(ASSETS),
      ...Object.values(HOTSPOTS).map((h) => h.src),
      ...PROJECTS.map((p) => p.image),
      ...ITEMS.flatMap((i) => (i.src ? [i.src] : [])),
      ...Object.values(DETAILS).flatMap((d) => ('image' in d && d.image ? [d.image] : [])),
      '/assets/about/portrait.webp',
      '/assets/laptop-closeup.webp',
      '/assets/notebook-closeup.webp',
      '/favicon.png',
      '/apple-touch-icon.png',
    ]
    expect(urls.filter((u) => !existsSync(pub(u)))).toEqual([])
  })

  it('book items have unique ids and stay inside their page', () => {
    const ids = ITEMS.map((i) => i.id)
    expect(new Set(ids).size).toBe(ids.length)
    for (const i of ITEMS) {
      expect(i.x).toBeGreaterThanOrEqual(0)
      expect(i.x).toBeLessThanOrEqual(100)
      expect(i.y).toBeGreaterThanOrEqual(0)
      expect(i.y).toBeLessThanOrEqual(100)
      expect(i.page).toBeGreaterThanOrEqual(0)
      expect(i.page).toBeLessThan(12)
    }
  })

  it('every clickable item points at a real detail card', () => {
    for (const i of ITEMS) if (i.detail) expect(Object.keys(DETAILS)).toContain(i.detail)
  })

  it('projects have the fields the page needs', () => {
    expect(PROJECTS.length).toBeGreaterThan(0)
    for (const p of PROJECTS) {
      expect(p.name.length).toBeGreaterThan(0)
      expect(p.stack.length).toBeGreaterThan(0)
    }
  })

  it('contact links are valid', () => {
    expect(new URL(CONTACT.whatsapp).hostname).toBe('wa.me')
    expect(CONTACT.whatsapp).toContain('/201277973886')
    expect(CONTACT.mailto.startsWith('mailto:nada.abdelhamed2007@gmail.com')).toBe(true)
    expect(new URL(CONTACT.linkedin).protocol).toBe('https:')
  })
})

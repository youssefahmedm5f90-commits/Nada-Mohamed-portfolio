import { beforeEach, describe, expect, it, vi } from 'vitest'

function fakeStorage(initial: Record<string, string> = {}) {
  const data = { ...initial }
  return {
    getItem: (k: string) => data[k] ?? null,
    setItem: (k: string, v: string) => void (data[k] = v),
    removeItem: (k: string) => void delete data[k],
  }
}

describe('sticker positions', () => {
  beforeEach(() => {
    vi.resetModules()
    vi.stubGlobal('window', { dispatchEvent: vi.fn() })
  })

  it('remembers a spot and forgets it on reset', async () => {
    vi.stubGlobal('localStorage', fakeStorage())
    const m = await import('../lib/itemPositions')
    m.savePosition('a', { x: 10, y: 20 })
    expect(m.savedPosition('a')).toEqual({ x: 10, y: 20 })
    m.resetPositions()
    expect(m.savedPosition('a')).toBeUndefined()
  })

  it('survives broken saved data', async () => {
    vi.stubGlobal('localStorage', fakeStorage({ 'about-book-positions-v1': '{not json' }))
    const m = await import('../lib/itemPositions')
    expect(m.savedPosition('a')).toBeUndefined()
  })

  it('survives storage being blocked (private mode)', async () => {
    vi.stubGlobal('localStorage', {
      getItem: () => { throw new Error('blocked') },
      setItem: () => { throw new Error('blocked') },
      removeItem: () => { throw new Error('blocked') },
    })
    const m = await import('../lib/itemPositions')
    expect(() => m.savePosition('a', { x: 1, y: 1 })).not.toThrow()
    expect(() => m.resetPositions()).not.toThrow()
  })
})

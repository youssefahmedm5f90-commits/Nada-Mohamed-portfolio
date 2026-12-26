import { beforeEach, describe, expect, it } from 'vitest'
import { runTransition } from '../lib/transitions'
import { useUiStore } from '../store/useUiStore'

describe('ui store', () => {
  beforeEach(() => useUiStore.setState({ view: 'home', pending: null, detail: null }))

  it('ignores a second request while travelling, and a request for where we already are', () => {
    useUiStore.getState().navigate('laptop')
    useUiStore.getState().navigate('contact')
    expect(useUiStore.getState().pending).toBe('laptop')
    useUiStore.getState().arrive('laptop')
    useUiStore.getState().navigate('laptop')
    expect(useUiStore.getState().pending).toBeNull()
  })
})

describe('transitions', () => {
  it('returns null for pairs it does not know (so the app never hangs)', () => {
    expect(runTransition('book', 'contact', 390, 844)).toBeNull()
    expect(runTransition('projects', 'notebook', 390, 844)).toBeNull()
  })
})

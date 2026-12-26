import { Component } from 'react'
import type { ErrorInfo, ReactNode } from 'react'

interface State {
  failed: boolean
}

/** If anything throws while drawing, show a calm message with a reload button instead of a white screen. */
export class ErrorBoundary extends Component<{ children: ReactNode }, State> {
  state: State = { failed: false }

  static getDerivedStateFromError(): State {
    return { failed: true }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('The page crashed:', error, info.componentStack)
  }

  render() {
    if (!this.state.failed) return this.props.children
    return (
      <div role="alert" style={{ position: 'fixed', inset: 0, display: 'grid', placeItems: 'center', padding: 24, background: '#f8eed9', color: '#2b1a1e', textAlign: 'center', fontFamily: 'Archivo, system-ui, sans-serif' }}>
        <div>
          <h1 style={{ margin: '0 0 8px', fontSize: 28 }}>Something got tangled in the flowers</h1>
          <p style={{ margin: '0 0 18px' }}>Please reload the page and try again.</p>
          <button type="button" onClick={() => location.reload()} style={{ padding: '10px 22px', border: 0, borderRadius: 99, background: '#7d1c30', color: '#fff', font: 'inherit', fontWeight: 700, cursor: 'pointer' }}>
            Reload
          </button>
        </div>
      </div>
    )
  }
}

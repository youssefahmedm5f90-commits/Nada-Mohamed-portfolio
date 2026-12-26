import { useEffect, useState } from 'react'

/** Returns `text` one letter at a time. Restarts whenever `text` changes. */
export function useTypewriter(text: string, msPerLetter = 34): string {
  const [shown, setShown] = useState('')

  useEffect(() => {
    let length = 0
    setShown('')
    const timer = window.setInterval(() => {
      length += 1
      setShown(text.slice(0, length))
      if (length >= text.length) window.clearInterval(timer)
    }, msPerLetter)
    return () => window.clearInterval(timer)
  }, [text, msPerLetter])

  return shown
}

import { useEffect, useState } from 'react'

/** Decode every image up front so the intro never starts on half-loaded art. */
export function useImagePreload(urls: readonly string[]) {
  const [loaded, setLoaded] = useState(0)

  useEffect(() => {
    let cancelled = false
    let count = 0
    urls.forEach((url) => {
      const image = new Image()
      image.src = url
      const done = () => {
        count += 1
        if (!cancelled) setLoaded(count)
      }
      image.decode().then(done, done)
    })
    return () => {
      cancelled = true
    }
  }, [urls])

  return { progress: urls.length ? loaded / urls.length : 1, ready: loaded >= urls.length }
}

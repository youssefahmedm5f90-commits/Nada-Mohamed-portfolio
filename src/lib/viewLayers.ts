/**
 * Tiny registry of the DOM layers the view transitions animate.
 * Components register themselves with ref={layerRef('name')}; transitions read them with getLayer().
 */
export type LayerKey =
  | 'home'
  | 'laptop'
  | 'laptopCamera'
  | 'laptopStage'
  | 'laptopPreview'
  | 'projects'
  | 'notebook'
  | 'notebookCamera'
  | 'notebookStage'
  | 'book'
  | 'bookWrap'
  | 'contact'
  | 'mist'

const layers: Partial<Record<LayerKey, HTMLElement>> = {}
const refs = new Map<LayerKey, (el: HTMLElement | null) => void>()

export function layerRef(key: LayerKey) {
  let ref = refs.get(key)
  if (!ref) {
    ref = (el) => {
      if (el) layers[key] = el
      else delete layers[key]
    }
    refs.set(key, ref)
  }
  return ref
}

export const getLayer = (key: LayerKey) => layers[key]

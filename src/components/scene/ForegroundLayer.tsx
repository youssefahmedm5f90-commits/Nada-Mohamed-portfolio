import type { RefObject } from 'react'
import type { HotspotVisual } from '../../hooks/useHomeScene'
import type { HotspotKey } from '../../types/scene'
import { Character } from './Character'
import { ContactShadows } from './ContactShadows'
import { ForegroundFlowers } from './ForegroundFlowers'
import { RootFlowers } from './RootFlowers'
import { PhoneObject } from './PhoneObject'
import { SceneObject } from './SceneObject'

interface Props {
  layerRef: RefObject<HTMLDivElement | null>
  visualFor: (key: HotspotKey) => HotspotVisual
}

/** Everything in front of the tree: shadows, her, the three objects, and the front flowers. */
export function ForegroundLayer({ layerRef, visualFor }: Props) {
  return (
    <div ref={layerRef} className="layer">
      <RootFlowers />
      <ContactShadows />
      <Character />
      <SceneObject objectKey="laptop" visual={visualFor('laptop')} />
      <SceneObject objectKey="notebook" visual={visualFor('notebook')} />
      <PhoneObject visual={visualFor('phone')} />
      <ForegroundFlowers />
    </div>
  )
}

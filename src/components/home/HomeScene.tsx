import { useUiStore } from '../../store/useUiStore'
import { useHomeScene } from '../../hooks/useHomeScene'
import { Overlays, PaperGrain } from '../scene/Overlays'
import { Petals } from '../scene/Petals'
import { Stage } from '../scene/Stage'
import { CtaCard } from '../ui/CtaCard'
import { Header } from '../ui/Header'
import { HotspotTooltip } from '../ui/HotspotTooltip'
import { Loader } from '../ui/Loader'
import { PanHint } from '../ui/PanHint'
import { ScrollCue } from '../ui/ScrollCue'
import { Toast } from '../ui/Toast'

/** The Home screen: the illustrated world, plus the UI floating on top of it. */
export function HomeScene() {
  const scene = useHomeScene()
  const away = useUiStore((state) => state.view !== 'home' || state.pending !== null)
  const atHome = scene.phase === 'home' && !away

  return (
    <>
      <div className="scene-view" aria-label="Illustrated meadow scene">
        <Stage refs={scene.refs} visualFor={scene.visualFor} />
        <Overlays refs={scene.refs} />
        <Petals progressRef={scene.progressRef} viewport={scene.viewport} />
        <PaperGrain />
      </div>

      <Header visible={atHome} onOpen={scene.openSection} />
      <CtaCard visible={atHome} onOpen={scene.openSection} />
      <PanHint visible={atHome} />
      <ScrollCue visible={scene.phase === 'intro'} onClick={scene.zoomOut} />
      <HotspotTooltip anchor={scene.tooltip} screenWidth={scene.viewport.width} />
      <Toast />
      <Loader progress={scene.preload.progress} done={scene.preload.ready} />
    </>
  )
}

# Meadow portfolio (React + TypeScript + Vite)

## Run it
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # typecheck + production build into dist/
npm run preview    # serve the production build
```
Needs Node 20+ (tested on 22).

## Stack
React 19 · TypeScript · Vite · GSAP (+ @gsap/react, Observer) · Tailwind CSS v4 · Zustand · Fontsource (Archivo, Archivo Black, Caveat)

## Where to change what
| I want to change... | Open |
|---|---|
| Name, headline, button text, hover labels | `src/config/site.ts` |
| Colours (light + dark) | `src/styles/tokens.css` |
| Position/size of her, laptop, notebook, phone, shadows | `src/config/scene.ts` (`CHARACTER`, `HOTSPOTS`, `SHADOWS`) |
| How tight the close-up is, how long the zoom takes, blur amount | `src/config/scene.ts` (`ZOOM`, `TWEEN`, `DEPTH_OF_FIELD`) |
| Clouds (count, size, speed) | `src/config/scene.ts` (`CLOUDS`) |
| Falling petals | `src/config/scene.ts` (`PETALS`) |
| What happens when you click a section | `src/hooks/useOpenSection.ts` |
| Header / headline card / buttons look | `src/components/ui/` |
| Phone numbers, email, LinkedIn, Contact text | `src/config/contact.ts` |
| About book content, photos, stickers | `src/config/aboutBook.ts` |
| Projects | `src/config/projects.ts` |
| The images | `public/assets/` (regenerate with `tools/process.py`) |

## Folder map
```
src/
  config/    site.ts (words) · scene.ts (numbers: placement, zoom, clouds)
  types/     shared TypeScript types
  lib/       pure functions, no React: math, camera, hit-test, homography, layout, alpha mask
  hooks/     one job per hook (see below)
  store/     useUiStore.ts  (phase + toast, Zustand)
  components/
    scene/   the illustration layers (Stage, Sky, Clouds, Character, objects, shadows, petals)
    ui/      Header, CtaCard, ScrollCue, HotspotTooltip, Toast, Loader
    home/    HomeScene.tsx  (puts it all together)
  styles/    index.css (Tailwind) · tokens.css (colours) · scene.css (layers)
```

### Hooks, one job each
- `useHomeScene` wires everything below together for `HomeScene`.
- `useSceneProgress` holds the 0→1 intro value and animates it (GSAP).
- `useSceneRenderer` each frame: camera → DOM (transform, blur, parallax).
- `useWheelFlick` / `useKeyFlick` / `useTouchNavigation`: inputs.
- `useHotspots` + `useAlphaMasks`: which object is under the pointer.
- `useIdleGlow`: objects take turns glowing.
- `useCloudDrift`, `usePetals`: ambient motion.
- `usePhaseSync`: tells the store intro / zoom / home.
- `useViewport`, `useFocus`, `usePointerParallax`, `useImagePreload`, `useTypewriter`, `useOpenSection`, `useSceneRefs`.

## Rules we follow
- The camera value lives in a ref, never React state, so animating never re-renders React.
- Import GSAP from `src/lib/gsap.ts`, not from `'gsap'` (plugins are registered there).
- Lenis is not used on the Home (it's a flick-driven intro). Use it on long pages later.

## Images
`tools/process.py <src_dir> <out_dir>` cleans edges, upscales and writes WebP. Put better upscaled sources in and re-run, then copy the output into `public/assets/`.

## Before you deploy
```bash
npm run check     # typecheck + 65 tests + production build
npm run preview   # click through it once on your phone (same Wi-Fi) before going live
```
Vercel: import the repo, framework "Vite", build `npm run build`, output `dist`. `vercel.json` already sets long caching for images and basic security headers.

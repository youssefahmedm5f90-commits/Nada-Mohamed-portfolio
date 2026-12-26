import { SITE } from '../../config/site'

interface Props {
  progress: number
  done: boolean
}

/** Full-screen loading screen with a thin progress bar. */
export function Loader({ progress, done }: Props) {
  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center gap-3.5 bg-sky font-hand text-[30px] text-[#fff7ea] transition-opacity duration-[800ms] [text-shadow:0_2px_10px_rgba(0,0,0,0.25)] ${
        done ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      <span>{SITE.loading}</span>
      <div className="h-1 w-[min(240px,60vw)] overflow-hidden rounded-sm bg-white/35">
        <i
          className="block h-full bg-[#fff7ea] transition-[width] duration-200"
          style={{ width: `${progress * 100}%` }}
        />
      </div>
    </div>
  )
}

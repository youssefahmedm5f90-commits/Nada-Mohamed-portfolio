import { SITE } from '../../config/site'

interface Props {
  visible: boolean
  onClick: () => void
}

/** "scroll to zoom out" hint on the close-up. Also works as a button. */
export function ScrollCue({ visible, onClick }: Props) {
  return (
    <button
      type="button"
      aria-label="Scroll to zoom out"
      onClick={onClick}
      className={`fixed bottom-[calc(26px+env(safe-area-inset-bottom,0px))] left-1/2 z-[5] flex -translate-x-1/2 cursor-pointer flex-col items-center gap-1.5 border-0 bg-transparent font-hand text-[26px] text-[#fff7ea] transition-opacity duration-500 [text-shadow:0_2px_12px_rgba(0,0,0,0.55)] ${
        visible ? 'opacity-100' : 'pointer-events-none opacity-0'
      }`}
    >
      <span>{SITE.scrollCue}</span>
      <span className="scroll-wheel relative h-[38px] w-6 rounded-[14px] border-2 border-[#fff7ea] drop-shadow-[0_2px_6px_rgba(0,0,0,0.5)]" />
    </button>
  )
}

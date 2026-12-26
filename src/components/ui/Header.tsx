import { NAV_ITEMS, SECTION_LABELS, SITE } from '../../config/site'
import type { SectionKey } from '../../types/scene'

interface Props {
  visible: boolean
  onOpen: (section: SectionKey) => void
}

/** Name on the left, section buttons on the right. Fades in once the scene is revealed. */
export function Header({ visible, onOpen }: Props) {
  return (
    <header
      className={`fixed inset-x-0 top-0 z-10 flex items-center justify-between gap-3 px-4 pt-[calc(14px+env(safe-area-inset-top,0px))] transition duration-700 ${
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none -translate-y-3.5 opacity-0'
      }`}
    >
      <div className="flex flex-col rounded-2xl border border-paper-line bg-pill px-3.5 py-2 leading-none backdrop-blur-md">
        <b className="font-display text-[15px] max-[380px]:text-[13px] font-normal tracking-[0.01em] text-accent">
          {SITE.name}
        </b>
        <span className="mt-0.5 font-hand text-[17px] text-ink-soft max-md:hidden">{SITE.role}</span>
      </div>
      <nav aria-label="Main" className="flex flex-wrap justify-end gap-2">
        {NAV_ITEMS.map((section) => (
          <button
            key={section}
            type="button"
            onClick={() => onOpen(section)}
            className="cursor-pointer rounded-full border border-paper-line bg-pill px-4 py-2 text-sm font-semibold text-ink backdrop-blur-md transition hover:-translate-y-px hover:bg-accent hover:text-accent-ink focus-visible:bg-accent focus-visible:text-accent-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent max-md:px-3 max-md:py-1.5 max-md:text-[13px] max-[380px]:px-2.5 max-[380px]:text-[12px]"
          >
            {SECTION_LABELS[section]}
          </button>
        ))}
      </nav>
    </header>
  )
}

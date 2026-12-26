import { SITE } from '../../config/site'
import type { SectionKey } from '../../types/scene'

interface Props {
  visible: boolean
  onOpen: (section: SectionKey) => void
}

/** The headline card on the right of the tree. */
export function CtaCard({ visible, onOpen }: Props) {
  return (
    <section
      aria-label="Introduction"
      className={`fixed top-[max(76px,11vh)] right-[max(16px,7vw)] z-[4] box-border w-[clamp(300px,28vw,440px)] rounded-[20px] border border-paper-line bg-paper px-7 py-[26px] shadow-[0_18px_50px_rgba(40,20,20,0.18)] backdrop-blur-[7px] transition delay-150 duration-[900ms] ease-[cubic-bezier(.2,.8,.2,1)] max-md:inset-x-3 max-md:top-auto max-md:bottom-[calc(12px+env(safe-area-inset-bottom,0px))] max-md:w-auto max-md:rounded-2xl max-md:bg-paper/80 max-md:px-4 max-md:py-3 max-md:shadow-[0_10px_30px_rgba(40,20,20,0.16)] portrait:inset-x-3 portrait:top-auto portrait:bottom-[calc(12px+env(safe-area-inset-bottom,0px))] portrait:w-auto [@media(max-height:520px)]:top-[64px] [@media(max-height:520px)]:w-[min(300px,40vw)] [@media(max-height:520px)]:px-4 [@media(max-height:520px)]:py-3 ${
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-[22px] opacity-0'
      }`}
    >
      <p className="mb-1.5 font-hand text-[clamp(19px,5vw,26px)] leading-none text-accent">{SITE.eyebrow}</p>
      <h1 className="mb-3 font-display text-[clamp(30px,min(3.9vw,7vh),58px)] leading-[0.98] font-normal tracking-[-0.01em] text-balance text-ink max-md:mb-2.5 max-md:text-[clamp(26px,7.4vw,38px)] portrait:text-[clamp(26px,7.4vw,38px)] [@media(max-height:520px)]:mb-2 [@media(max-height:520px)]:text-[clamp(22px,6vh,30px)]">
        {SITE.headline}
      </h1>
      <p className="mb-[18px] max-w-[34ch] max-[560px]:hidden [@media(max-height:520px)]:hidden text-[clamp(13px,min(1.15vw,2.1vh),17px)] leading-normal text-pretty text-ink-soft max-md:max-w-none max-md:mb-3.5 portrait:max-w-none">
        {SITE.subline}
      </p>
      <div className="flex flex-wrap gap-2.5">
        <button
          type="button"
          onClick={() => onOpen('work')}
          className="cursor-pointer rounded-full border-2 border-accent bg-accent px-5 py-3 text-[15px] font-bold text-accent-ink max-md:px-4 max-md:py-2 max-md:text-[14px] transition hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          {SITE.primaryCta}
        </button>
        <button
          type="button"
          onClick={() => onOpen('contact')}
          className="cursor-pointer rounded-full border-2 border-accent bg-transparent px-5 py-3 text-[15px] font-bold text-accent max-md:px-4 max-md:py-2 max-md:text-[14px] transition hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          {SITE.secondaryCta}
        </button>
      </div>
    </section>
  )
}

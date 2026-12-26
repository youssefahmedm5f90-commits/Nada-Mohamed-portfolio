import { useEffect, useRef } from 'react'
import type { ReactNode } from 'react'
import { CONTACT, CONTACT_COPY as C } from '../../config/contact'
import { prefersReducedMotion } from '../../lib/env'
import { gsap } from '../../lib/gsap'
import { layerRef } from '../../lib/viewLayers'
import { useUiStore } from '../../store/useUiStore'
import { PaperGrain } from '../scene/Overlays'

const stroke = { fill: 'none', stroke: 'currentColor', strokeWidth: 2.2, strokeLinecap: 'round', strokeLinejoin: 'round' } as const

const ICONS: Record<'chat' | 'mail' | 'people', ReactNode> = {
  chat: (
    <svg viewBox="0 0 24 24" {...stroke} aria-hidden>
      <path d="M4 5h16v11H9l-5 4z" />
      <path d="M8 9.5h8M8 12.5h5" />
    </svg>
  ),
  mail: (
    <svg viewBox="0 0 24 24" {...stroke} aria-hidden>
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  ),
  people: (
    <svg viewBox="0 0 24 24" {...stroke} aria-hidden>
      <circle cx="9" cy="8" r="3.2" />
      <path d="M3.5 19c.5-3.4 2.7-5 5.5-5s5 1.6 5.5 5" />
      <path d="M16 6.5a3 3 0 0 1 0 5.6M18.5 19c-.2-2-1-3.5-2.3-4.4" />
    </svg>
  ),
}

const LINKS = [
  { key: 'wa', icon: 'chat', title: 'WhatsApp', value: CONTACT.phoneText, href: CONTACT.whatsapp, hint: 'chat now', external: true },
  { key: 'mail', icon: 'mail', title: 'Email', value: CONTACT.email, href: CONTACT.mailto, hint: 'write me', external: false },
  { key: 'in', icon: 'people', title: 'LinkedIn', value: CONTACT.linkedinText, href: CONTACT.linkedin, hint: 'connect', external: true },
] as const

const PETALS = Array.from({ length: 12 }, (_, i) => ({ left: (i * 83) % 100, delay: -((i * 1.7) % 9), size: 10 + ((i * 7) % 14), dur: 11 + ((i * 5) % 8) }))

/** Inside the phone screen: the Contact page. */
export function ContactPage() {
  const view = useUiStore((state) => state.view)
  const pending = useUiStore((state) => state.pending)
  const navigate = useUiStore((state) => state.navigate)
  const rootRef = useRef<HTMLElement | null>(null)
  const phoneRef = useRef<HTMLDivElement>(null)
  const introRef = useRef<gsap.core.Timeline | null>(null)
  const active = view === 'contact' && !pending

  // Everything slides in just as the camera finishes diving into the screen.
  useEffect(() => {
    const root = rootRef.current
    if (pending !== 'contact' || !root) return
    introRef.current?.kill()
    const q = (sel: string) => root.querySelectorAll(sel)
    const quick = prefersReducedMotion()
    const bubbles = q('.ct-msg')
    gsap.set([q('.ct-reveal'), q('.ct-phone-wrap')], { opacity: 0 })
    gsap.set(bubbles, { opacity: 0, y: 14, scale: 0.7 })
    gsap.set(q('.ct-typing'), { opacity: 0 })
    if (quick) {
      gsap.set([q('.ct-reveal'), q('.ct-phone-wrap'), bubbles], { opacity: 1, y: 0, scale: 1 })
      return
    }
    // No cleanup on purpose: arriving clears `pending`, and the intro must keep playing after that.
    const tl = (introRef.current = gsap.timeline({ delay: 1.5 }))
    tl.fromTo(q('.ct-phone-wrap'), { y: 90, rotationY: -40, opacity: 0 }, { y: 0, rotationY: 0, opacity: 1, duration: 1.1, ease: 'power3.out' }, 0)
      .fromTo(q('.ct-reveal'), { y: 34, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, stagger: 0.09, ease: 'power3.out' }, 0.05)
      .to(bubbles[0], { opacity: 1, y: 0, scale: 1, duration: 0.5, ease: 'back.out(2)' }, 1.0)
      .to(q('.ct-typing'), { opacity: 1, duration: 0.25 }, 1.7)
      .to(q('.ct-typing'), { opacity: 0, duration: 0.2 }, 2.7)
      .to(bubbles[1], { opacity: 1, y: 0, scale: 1, duration: 0.5, ease: 'back.out(2)' }, 2.75)
      .to(bubbles[2], { opacity: 1, y: 0, scale: 1, duration: 0.5, ease: 'back.out(2)' }, 3.5)
  }, [pending])

  // The phone floats and leans toward the pointer.
  useEffect(() => {
    const root = rootRef.current
    const phone = phoneRef.current
    if (!active || !root || !phone || prefersReducedMotion()) return
    const bob = gsap.to(phone.parentElement, { y: -10, duration: 2.8, ease: 'sine.inOut', yoyo: true, repeat: -1 })
    const lean = (event: PointerEvent) => {
      const nx = (event.clientX / window.innerWidth - 0.5) * 2
      const ny = (event.clientY / window.innerHeight - 0.5) * 2
      gsap.to(phone, { rotationY: -12 + nx * 9, rotationX: 5 - ny * 7, duration: 0.7, ease: 'power2.out', overwrite: 'auto' })
    }
    root.addEventListener('pointermove', lean)
    return () => {
      bob.kill()
      gsap.set(phone.parentElement, { y: 0 })
      root.removeEventListener('pointermove', lean)
    }
  }, [active])

  useEffect(() => {
    if (!active) return
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && navigate('home')
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [active, navigate])

  return (
    <section ref={(el) => { rootRef.current = el; layerRef('contact')(el) }} className="ct-layer" aria-hidden={!active} aria-label="Contact">
      <div className="ct-bg" aria-hidden>
        {PETALS.map((p, i) => (
          <i key={i} style={{ left: `${p.left}%`, width: p.size, height: p.size * 1.35, animationDelay: `${p.delay}s`, animationDuration: `${p.dur}s` }} />
        ))}
      </div>
      <PaperGrain />
      <button type="button" className="view-back" data-show={active} onClick={() => navigate('home')}>
        {C.back}
      </button>

      <div className="ct-scroll">
        <div className="ct-grid">
          <div className="ct-copy">
            <span className="ct-eyebrow ct-reveal">{C.eyebrow}</span>
            <h1 className="ct-title ct-reveal">
              {C.title.map((line) => (
                <span key={line}>{line}</span>
              ))}
              <em>{C.titleAccent}</em>
            </h1>
            <p className="ct-lead ct-reveal">{C.lead}</p>
          </div>

          <div className="ct-stage">
            <a className="ct-phone-wrap" href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="Open a WhatsApp chat with Nada" tabIndex={active ? 0 : -1}>
              <div className="ct-float">
                <div ref={phoneRef} className="ct-phone">
                  <i className="ct-notch" />
                  <div className="ct-screen">
                    <header className="ct-chat-head">
                      <img src="/assets/about/portrait.webp" alt="" />
                      <div>
                        <b>Nada Mohamed</b>
                        <small>online · replies fast</small>
                      </div>
                    </header>
                    <div className="ct-chat">
                      <p className="ct-msg" data-from="me">Hi Nada! Loved your portfolio ✨</p>
                      <p className="ct-typing" aria-hidden>
                        <i />
                        <i />
                        <i />
                      </p>
                      <p className="ct-msg" data-from="her">Thank you so much! 🌸</p>
                      <p className="ct-msg" data-from="her">Got an idea or an opportunity? Tell me all about it.</p>
                    </div>
                    <div className="ct-input">
                      <span>Type a message</span>
                      <b aria-hidden>➤</b>
                    </div>
                  </div>
                </div>
              </div>
            </a>
            <p className="ct-tap ct-reveal">{C.tapHint}</p>
          </div>

          <ul className="ct-links">
            {LINKS.map((link) => (
              <li key={link.key} className="ct-reveal">
                <a
                  className="ct-link"
                  data-tone={link.key}
                  href={link.href}
                  {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  tabIndex={active ? 0 : -1}
                >
                  <span className="ct-ico">{ICONS[link.icon]}</span>
                  <span className="ct-txt">
                    <b>{link.title}</b>
                    <small>{link.value}</small>
                  </span>
                  <span className="ct-go">
                    {link.hint} <i aria-hidden>→</i>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <p className="ct-foot ct-reveal">{C.foot}</p>
      </div>
    </section>
  )
}

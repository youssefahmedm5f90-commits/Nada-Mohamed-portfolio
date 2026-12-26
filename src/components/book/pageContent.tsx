import type { CSSProperties, ReactNode } from 'react'
import { BIO, DEPI, EVENTS, GDG, PERSON } from '../../config/aboutBook'

const Title = ({ children }: { children: ReactNode }) => <h3 className="bk-title">{children}</h3>

/** The written part of each page (items are added on top). Index = page number, 0 is the first left page. */
export function pageContent(onTalk: () => void): ReactNode[] {
  return [
    <>
      <Title>About me</Title>
      <p className="bk-caption">
        <b>{PERSON.name}</b>
        <span>{PERSON.role}</span>
      </p>
    </>,
    <p className="bk-caption bk-hand">Computer Science student, semi-senior. Flutter &amp; Android are my favourite playground.</p>,
    <>
      <Title>{BIO.title}</Title>
      <p className="bk-p">{BIO.paragraphs[0]}</p>
      <p className="bk-p">{BIO.paragraphs[1]}</p>
    </>,
    <>
      <p className="bk-p bk-first">{BIO.paragraphs[2]}</p>
      <ul className="bk-chips">
        {BIO.chips.map((c) => (
          <li key={c}>{c}</li>
        ))}
      </ul>
    </>,
    <>
      <Title>{GDG.title}</Title>
      <p className="bk-p">{GDG.text}</p>
      <ol className="bk-steps">
        {GDG.steps.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ol>
    </>,
    <>
      <Title>Events</Title>
      <ul className="bk-events">
        {EVENTS.map((e) => (
          <li key={e.name} style={{ '--c': e.color } as CSSProperties}>
            <b>{e.name}</b>
            <span>
              {e.date} · {e.where}
              {e.role && <em>{e.role}</em>}
            </span>
          </li>
        ))}
      </ul>
    </>,
    <Title>Album: DevFest 2025</Title>,
    <Title>More GDG moments</Title>,
    <>
      <Title>{DEPI.title}</Title>
      {DEPI.lines.map((l) => (
        <p className="bk-p" key={l}>
          {l}
        </p>
      ))}
    </>,
    <>
      <Title>Certificates</Title>
      <p className="bk-hand bk-sub">tap one to read the details</p>
    </>,
    <Title>Tech toolbox</Title>,
    <>
      <Title>People &amp; creative</Title>
      <div className="bk-talk">
        <p className="bk-hand">Let&apos;s build something together!</p>
        <button type="button" onClick={onTalk} onPointerDown={(e) => e.stopPropagation()}>
          Let&apos;s talk →
        </button>
      </div>
    </>,
  ]
}

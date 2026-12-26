export interface Project {
  id: string
  /** Shown big. */
  name: string
  /** Small label next to the number: "Full app", "Single screen"... */
  kind: string
  /** One handwritten line under the title. */
  note: string
  description: string
  /** Chips. Flutter and Dart first. */
  stack: readonly string[]
  /** Optional small line, e.g. the team or programme. */
  context?: string
  image: string
  /** Colour taken from the app itself. Tints the background and the chips. */
  accent: string
  github?: string
  demo?: string
}

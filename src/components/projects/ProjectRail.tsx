import { PROJECTS } from '../../config/projects'

interface Props {
  index: number
  onPick: (i: number) => void
}

/** Dots on the right edge. Click one to jump to that app. */
export function ProjectRail({ index, onPick }: Props) {
  return (
    <nav className="pj-rail" aria-label="Projects">
      {PROJECTS.map((project, i) => (
        <button
          key={project.id}
          type="button"
          aria-label={project.name}
          aria-current={i === index}
          data-active={i === index}
          onClick={() => onPick(i)}
        />
      ))}
    </nav>
  )
}

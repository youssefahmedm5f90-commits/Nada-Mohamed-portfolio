import { ASSETS, EDGE_MIRRORS } from '../../config/scene'

/** The same flower image again, masked to its bottom edge, drawn in front of her. */
export function ForegroundFlowers() {
  return (
    <>
      <img className="layer-image foreground-flowers" src={ASSETS.earth} alt="" />
      {EDGE_MIRRORS.map((left) => (
        <img
          key={left}
          className="layer-image foreground-flowers mirrored"
          style={{ left }}
          src={ASSETS.earth}
          alt=""
        />
      ))}
    </>
  )
}

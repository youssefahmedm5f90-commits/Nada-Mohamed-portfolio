interface Props {
  src: string
  alt: string
}

/** A phone drawn in CSS. It fills the width of its parent and sizes everything from that width. */
export function PhoneFrame({ src, alt }: Props) {
  return (
    <div className="phone">
      <i className="phone-btn phone-btn-l1" />
      <i className="phone-btn phone-btn-l2" />
      <i className="phone-btn phone-btn-r" />
      <div className="phone-body">
        <div className="phone-screen">
          <img src={src} alt={alt} draggable={false} decoding="async" />
          <span className="phone-sheen" />
        </div>
        <i className="phone-hole" />
      </div>
    </div>
  )
}

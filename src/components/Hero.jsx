import { HERO_VIDEO_MP4, HERO_VIDEO_MOV } from '../data/rooms'

export default function Hero() {
  return (
    <section className="hero">
      <video autoPlay muted loop playsInline>
        <source src={HERO_VIDEO_MP4} type="video/mp4" />
        <source src={HERO_VIDEO_MOV} type="video/quicktime" />
      </video>
      <div className="hero-inner">
        <p className="eyebrow hero-anim hero-anim-1">Est. 1987 &nbsp;·&nbsp; Mountain Sanctuary, Jolikote</p>
        <h1 className="hero-anim hero-anim-2">
          Where Luxury
          <br />
          <em>Meets the Horizon</em>
        </h1>
        <p className="sub hero-anim hero-anim-3">A Private Retreat Beyond Time</p>
      </div>
      <div className="scroll-hint hero-anim hero-anim-4">Scroll</div>
    </section>
  )
}

import Reveal from './Reveal'

const AMENITIES = [
  {
    title: 'Premium Rooms',
    desc: 'Twelve handcrafted suites and rooms, each designed for absolute comfort and mountain views.',
    paths: [
      'M3 18v-6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6',
      'M3 18h18',
      'M3 13.5h18',
      'M6.5 10V7a2.5 2.5 0 0 1 2.5-2.5h6A2.5 2.5 0 0 1 17.5 7v3',
    ],
  },
  {
    title: 'Amazing Food',
    desc: 'Culinary journeys celebrating Himalayan flavours, local ingredients and regional traditions.',
    paths: [
      'M4 14h16a8 8 0 0 1-16 0z',
      'M12 6V4',
      'M12 14v4',
      'M9 19h6',
    ],
  },
  {
    title: 'Fine Dining',
    desc: 'Seven restaurants and a beach club helmed by award-winning chefs.',
    paths: [
      'M4 10h16v10H4z',
      'M8 10V7a4 4 0 0 1 8 0v3',
      'M8 14h8',
    ],
  },
  {
    title: 'Concierge',
    desc: 'A dedicated host for every desire, from treks to private chefs.',
    paths: [
      'M12 7v5l3.5 2',
      'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z',
    ],
  },
]

export default function Amenities() {
  return (
    <section className="section amenities" id="amenities">
      <div className="center">
        <Reveal><span className="eyebrow">Amenities</span></Reveal>
        <Reveal delay={0.1}><h2>Indulgence, Refined</h2></Reveal>
        <Reveal delay={0.2}>
          <p className="lead">
            A curated world of wellness, flavour and leisure — all within your
            private sanctuary.
          </p>
        </Reveal>
        <Reveal delay={0.25}><div className="rule" /></Reveal>
      </div>
      <div className="amenity-grid">
        {AMENITIES.map((a, i) => (
          <Reveal key={a.title} className="amenity" delay={i * 0.1}>
            <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
              {a.paths.map((d) => <path key={d} d={d} />)}
            </svg>
            <h3>{a.title}</h3>
            <p>{a.desc}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

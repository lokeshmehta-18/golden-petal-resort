import Reveal from './Reveal'

const AMENITIES = [
  {
    title: 'Restaurant',
    desc: 'Delicious multi-cuisine dining experience with local and international flavors.',
    paths: [
      'M4 10h16v10H4z',
      'M8 10V7a4 4 0 0 1 8 0v3',
      'M8 14h8',
      'M12 14v4',
    ],
  },
  {
    title: 'Deluxe Room',
    desc: 'Spacious and elegantly designed rooms with modern amenities for your comfort.',
    paths: [
      'M3 18v-6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6',
      'M3 18h18',
      'M3 13.5h18',
      'M6.5 10V7a2.5 2.5 0 0 1 2.5-2.5h6A2.5 2.5 0 0 1 17.5 7v3',
    ],
  },
  {
    title: 'Kids Play',
    desc: 'A dedicated play area for children with games and activities.',
    paths: [
      'M12 3a3 3 0 0 0-3 3v2H7a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V10a2 2 0 0 0-2-2h-2V6a3 3 0 0 0-3-3zm-1 5h2V6a1 1 0 0 0-2 0v2z',
    ],
  },
  {
    title: 'Lawn',
    desc: 'Beautiful manicured lawns perfect for relaxation and outdoor activities.',
    paths: [
      'M12 2C7 2 3 6 3 11s4 9 9 9 9-4 9-9-4-9-9-9zm0 2c2.2 0 4 1.8 4 4s-1.8 4-4 4-4-1.8-4-4 1.8-4 4-4z',
      'M6 13c0 1.5 1 2.5 2.5 2.5S11 14.5 11 13',
      'M13 13c0 1.5 1 2.5 2.5 2.5S18 14.5 18 13',
    ],
  },
  {
    title: 'Private Parking',
    desc: 'Secure and convenient private parking for all guests.',
    paths: [
      'M5 8v8h2v-8H5zm4 0v8h2v-8H9zm4 0v8h2v-8h-2zm4 0v8h2v-8h-2z',
      'M4 6h16v2H4V6zm2-2h12v2H6V4z',
    ],
  },
  {
    title: 'Bonfire Area',
    desc: 'Gather around our cozy bonfire area for memorable evenings.',
    paths: [
      'M12 2c-2 0-3.5 1.5-3.5 3.5 0 1.5 1 2.8 2.5 3.3V14h2V8.8c1.5-.5 2.5-1.8 2.5-3.3C15.5 3.5 14 2 12 2z',
      'M8 16h8v2H8v-2zm2 4h4v2h-4v-2z',
    ],
  },
  {
    title: 'Meditation',
    desc: 'Peaceful meditation spaces for mindfulness and inner peace.',
    paths: [
      'M12 3a5 5 0 0 0-5 5v7a5 5 0 0 0 10 0V8a5 5 0 0 0-5-5zm0 2a3 3 0 0 1 3 3v7a3 3 0 0 1-6 0V8a3 3 0 0 1 3-3z',
      'M12 10v6',
    ],
  },
  {
    title: 'Jungle Trail',
    desc: 'Explore nature through our scenic jungle trail routes.',
    paths: [
      'M3 12c0-5 4-9 9-9s9 4 9 9-4 9-9 9-9-4-9-9zm2 0c0 3.9 3.1 7 7 7s7-3.1 7-7-3.1-7-7-7-7 3.1-7 7z',
      'M12 7v5l3 3',
    ],
  },
  {
    title: 'Musical Night',
    desc: 'Enjoy live music performances and entertainment during your stay.',
    paths: [
      'M9 18V5l12-2v13',
      'M9 16a2 2 0 1 1-4 0 2 2 0 0 1 4 0zm12-11a2 2 0 1 1-4 0 2 2 0 0 1 4 0z',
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

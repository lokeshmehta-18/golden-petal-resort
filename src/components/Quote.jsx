import Reveal from './Reveal'

export default function Quote() {
  return (
    <section className="quote">
      <blockquote className="reveal-quote">
        <Reveal>
          <p>
            "The most beautiful place I have ever stayed. The staff anticipated
            every wish before I knew I had one — it felt less like a hotel, and
            more like home."
          </p>
        </Reveal>
        <Reveal delay={0.2}>
          <cite>— Condé Nast Traveller, Guest Review</cite>
        </Reveal>
      </blockquote>
    </section>
  )
}

import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import Reveal from '../components/Reveal'

const WHATSAPP_URL =
  'https://wa.me/918273889009?text=' +
  encodeURIComponent('Hi Golden Petal Resort, I would like to enquire about your rooms and suites.')

const CONTACTS = [
  {
    title: 'WhatsApp',
    lines: ['+91 82738 89009'],
    href: WHATSAPP_URL,
    external: true,
    icon: 'M12 2a10 10 0 0 0-8.6 15.1L2 22l5.1-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4 0-.5.1-.7l.4-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.2.3-.9.9-.9 2.2s.9 2.5 1.1 2.7c.1.2 1.9 2.9 4.6 4 1.7.7 2.3.8 3.1.7.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z',
  },
  {
    title: 'Phone',
    lines: ['+91 82738 89009'],
    href: 'tel:+918273889009',
    icon: 'M6.6 10.8c1.4 2.8 3.8 5.2 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.6.1.3 0 .7-.2 1l-2.3 2.2z',
  },
]

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main>
        <header className="page-header">
          <span className="eyebrow">Get In Touch</span>
          <h1>Contact Us</h1>
          <p>We would love to hear from you — for bookings, celebrations, or simply to share the magic of Golden Petal.</p>
          <div className="rule" />
        </header>

        <section className="section contact-body">
          <div className="contact-copy">
            <Reveal><span className="eyebrow">An Experience Beyond the Ordinary</span></Reveal>
            <Reveal delay={0.1}>
              <p className="lead">
                Set amidst the serene landscapes of Jolikote, Uttarakhand, Golden Petal
                is a destination shaped by the beauty of its surroundings and a
                commitment to thoughtful hospitality.
              </p>
              <p className="lead">
                Inspired by the tranquillity of the Kumaon hills, Golden Petal offers
                an inviting blend of contemporary comfort, understated elegance, and
                the timeless charm of mountain living.
              </p>
              <p className="lead">
                Every element of the resort is designed to create a sense of ease and
                belonging — from our thoughtfully appointed accommodations and scenic
                private balconies to our culinary experiences celebrating diverse
                flavours and regional traditions.
              </p>
              <p className="lead">
                Whether it is a leisurely escape, a family retreat, or a moment of
                quiet indulgence, Golden Petal offers a setting where guests can slow
                down, reconnect, and experience the destination at their own pace.
              </p>
              <p className="lead">
                Our philosophy is simple: to deliver hospitality that feels effortless,
                experiences that feel meaningful, and stays that leave a lasting
                impression.
              </p>
              <Reveal delay={0.2}>
                <p className="about-signoff">Golden Petal — A Distinctive Mountain Retreat.</p>
              </Reveal>
            </Reveal>
          </div>

          <div className="contact-cards">
            {CONTACTS.map((c, i) => {
              const inner = (
                <>
                  <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
                    <path d={c.icon} />
                    {c.title === 'Location' && <circle cx="12" cy="10" r="2.5" />}
                  </svg>
                  <h3>{c.title}</h3>
                  {c.lines.map((l) => <p key={l}>{l}</p>)}
                </>
              )
              return (
                <Reveal key={c.title} delay={i * 0.1} className="contact-card">
                  {c.href ? (
                    <a
                      href={c.href}
                      {...(c.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                    >
                      {inner}
                    </a>
                  ) : (
                    inner
                  )}
                </Reveal>
              )
            })}
          </div>
        </section>

        <section className="contact-cta">
          <Reveal>
            <p>Ready to experience Golden Petal?</p>
            <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="whatsapp-btn whatsapp-btn-lg">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5.1-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4 0-.5.1-.7l.4-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.2.3-.9.9-.9 2.2s.9 2.5 1.1 2.7c.1.2 1.9 2.9 4.6 4 1.7.7 2.3.8 3.1.7.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z"/>
              </svg>
              Chat With Us on WhatsApp
            </a>
          </Reveal>
        </section>
      </main>
      <Footer />
    </>
  )
}

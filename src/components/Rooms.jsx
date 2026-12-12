import { useEffect, useState } from 'react'
import { ROOMS } from '../data/rooms'
import Reveal from './Reveal'

const TIERS = ['All', 'Deluxe Room', 'Premium Room', 'Family Suite', 'Superior Suites']
const WHATSAPP_URL =
  'https://wa.me/918273889009?text=' +
  encodeURIComponent('Hi Golden Petal Resort, I would like to know more about your rooms and suites.')

function RoomModal({ room, onClose }) {
  const [photo, setPhoto] = useState(0)

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') setPhoto((p) => (p + 1) % room.photos.length)
      if (e.key === 'ArrowLeft') setPhoto((p) => (p - 1 + room.photos.length) % room.photos.length)
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [room, onClose])

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close">✕</button>

        <div className="modal-gallery">
          <img key={photo} src={room.photos[photo]} alt={`${room.name} — photo ${photo + 1}`} />
          {room.photos.length > 1 && (
            <>
              <button className="modal-arrow left" onClick={() => setPhoto((p) => (p - 1 + room.photos.length) % room.photos.length)} aria-label="Previous">‹</button>
              <button className="modal-arrow right" onClick={() => setPhoto((p) => (p + 1) % room.photos.length)} aria-label="Next">›</button>
              <div className="modal-counter">{photo + 1} / {room.photos.length}</div>
            </>
          )}
        </div>

        <div className="modal-info">
          <span className="room-tier">{room.tier} · Room {room.id}</span>
          <h3>{room.name}</h3>
          <p className="room-desc">{room.desc}</p>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noreferrer"
            className="whatsapp-btn"
            onClick={(e) => e.stopPropagation()}
          >
            <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
              <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5.1-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4 0-.5.1-.7l.4-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.2.3-.9.9-.9 2.2s.9 2.5 1.1 2.7c.1.2 1.9 2.9 4.6 4 1.7.7 2.3.8 3.1.7.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z"/>
            </svg>
            Enquire on WhatsApp
          </a>
        </div>
      </div>
    </div>
  )
}

function RoomCard({ room, index, onOpen }) {
  return (
    <Reveal className="room-card" delay={(index % 3) * 0.1}>
      <div className="room-photos" onClick={() => onOpen(room)}>
        <img src={room.photos[0]} alt={room.name} loading="lazy" />
        <span className="room-id">Room {room.id}</span>
        <span className="room-photos-count">{room.photos.length} photos</span>
        <div className="room-hover-hint">View Gallery</div>
      </div>
      <div className="room-body" onClick={() => onOpen(room)}>
        <span className="room-tier">{room.tier}</span>
        <h3>{room.name}</h3>
        <p className="room-desc">{room.desc}</p>
      </div>
    </Reveal>
  )
}

export default function Rooms({ showHeader = true }) {
  const [tier, setTier] = useState('All')
  const [selected, setSelected] = useState(null)
  const rooms = tier === 'All' ? ROOMS : ROOMS.filter((r) => r.tier === tier)

  return (
    <section className="section section-dark rooms" id="rooms">
      {showHeader && (
        <div className="center">
          <Reveal><span className="eyebrow">Stay With Us</span></Reveal>
          <Reveal delay={0.1}>
            <h2>Rooms &amp; Suites</h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="lead">
              Twelve sanctuaries above the sea — from intimate deluxe rooms to
              penthouse royal suites. Each one curated for absolute comfort.
            </p>
          </Reveal>
          <Reveal delay={0.25}><div className="rule" /></Reveal>
        </div>
      )}

      <Reveal delay={0.2} className="tier-filters">
        {TIERS.map((t) => (
          <button
            key={t}
            className={tier === t ? 'active' : ''}
            onClick={() => setTier(t)}
          >
            {t}
          </button>
        ))}
      </Reveal>

      <div className="rooms-grid">
        {rooms.map((room, i) => (
          <RoomCard key={room.id} room={room} index={i} onOpen={setSelected} />
        ))}
      </div>

      <Reveal className="rooms-cta">
        <p>Planning your stay? <em>Contact us for the best deal.</em></p>
        <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="whatsapp-btn">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
            <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5.1-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4 0-.5.1-.7l.4-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.2.3-.9.9-.9 2.2s.9 2.5 1.1 2.7c.1.2 1.9 2.9 4.6 4 1.7.7 2.3.8 3.1.7.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z"/>
          </svg>
          Chat on WhatsApp
        </a>
      </Reveal>

      {selected && <RoomModal room={selected} onClose={() => setSelected(null)} />}
    </section>
  )
}

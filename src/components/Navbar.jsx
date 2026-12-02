import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'

const SECTIONS = [
  { label: 'About', hash: '#welcome' },
  { label: 'Amenities', hash: '#amenities' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const goToSection = (hash) => {
    setOpen(false)
    if (location.pathname === '/') {
      document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' })
      navigate({ pathname: '/', hash }, { replace: true })
    } else {
      navigate({ pathname: '/', hash })
    }
  }

  return (
    <nav className={scrolled ? 'scrolled' : ''}>
      <Link to="/" className="logo" onClick={() => setOpen(false)}>
        Golden <span>Petal</span>
      </Link>
      <ul className={`nav-links ${open ? 'open' : ''}`}>
        {SECTIONS.map((s) => (
          <li key={s.hash}>
            <a
              href={`/${s.hash}`}
              onClick={(e) => {
                e.preventDefault()
                goToSection(s.hash)
              }}
            >
              {s.label}
            </a>
          </li>
        ))}
        <li>
          <Link
            to="/rooms"
            className={location.pathname === '/rooms' ? 'nav-active' : ''}
            onClick={() => setOpen(false)}
          >
            Rooms &amp; Suites
          </Link>
        </li>
        <li>
          <Link
            to="/contact"
            className={location.pathname === '/contact' ? 'nav-active' : ''}
            onClick={() => setOpen(false)}
          >
            Contact
          </Link>
        </li>
      </ul>
      <Link to="/contact" className="nav-cta" onClick={() => setOpen(false)}>
        Reserve
      </Link>
      <button
        className={`burger ${open ? 'open' : ''}`}
        aria-label="Menu"
        onClick={() => setOpen(!open)}
      >
        <span /><span /><span />
      </button>
    </nav>
  )
}

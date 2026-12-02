import Reveal from './Reveal'

export default function Footer() {
  return (
    <footer id="contact">
      <div className="footer-grid">
        <div>
          <Reveal><h4>Golden Petal Resort</h4></Reveal>
          <Reveal delay={0.1}>
            <p>
              A mountain sanctuary in the Kumaon hills of Jolikote, Uttarakhand —
              where emerald landscapes, golden light and timeless grace converge.
            </p>
          </Reveal>
        </div>
        <div>
          <Reveal><h4>Explore</h4></Reveal>
          <Reveal delay={0.1}>
            <ul>
              <li><a href="#welcome">About Us</a></li>
              <li><a href="#rooms">Rooms &amp; Suites</a></li>
              <li><a href="#amenities">Amenities</a></li>
              <li><a href="#contact">Reserve</a></li>
            </ul>
          </Reveal>
        </div>
        <div>
          <Reveal><h4>Contact</h4></Reveal>
          <Reveal delay={0.1}>
            <ul>
              <li><a href="mailto:stay@goldenpetal.com">stay@goldenpetal.com</a></li>
              <li><a href="tel:+918273889009">+91 82738 89009</a></li>
              <li><a href="#">Jolikote, Uttarakhand, India</a></li>
            </ul>
          </Reveal>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 Golden Petal Resort. All rights reserved.</span>
        <span>Crafted with reverence for the extraordinary</span>
      </div>
    </footer>
  )
}

import Navbar from '../components/Navbar'
import Rooms from '../components/Rooms'
import Footer from '../components/Footer'

export default function RoomsPage() {
  return (
    <>
      <Navbar />
      <main>
        <header className="page-header">
          <span className="eyebrow">Stay With Us</span>
          <h1>Rooms &amp; Suites</h1>
          <p>
            Twelve sanctuaries above the sea — from intimate deluxe rooms to
            penthouse royal suites. Each one curated for absolute comfort.
          </p>
        </header>
        <Rooms showHeader={false} />
      </main>
      <Footer />
    </>
  )
}

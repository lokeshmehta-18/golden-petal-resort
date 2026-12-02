import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Welcome from '../components/Welcome'
import Amenities from '../components/Amenities'
import Quote from '../components/Quote'
import Footer from '../components/Footer'

export default function HomePage() {
  const { hash } = useLocation()

  // Scroll to section anchor after navigation (e.g. /#welcome)
  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0)
      return
    }
    const el = document.querySelector(hash)
    if (el) {
      setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 80)
    }
  }, [hash])

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Welcome />
        <Amenities />
        <Quote />
      </main>
      <Footer />
    </>
  )
}

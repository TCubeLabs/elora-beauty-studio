import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, MotionConfig } from 'framer-motion'
import Preloader from './components/Preloader'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import About from './components/About'
import Services from './components/Services'
import Gallery from './components/Gallery'
import WhyUs from './components/WhyUs'
import Testimonials from './components/Testimonials'
import Booking from './components/Booking'
import Footer from './components/Footer'
import FloatingWhatsApp from './components/FloatingWhatsApp'
import { initSmoothScroll, scrollToId, useScrollLock } from './lib/smooth'

export default function App() {
  const [loading, setLoading] = useState(true)
  const [preselect, setPreselect] = useState(null)

  useEffect(() => initSmoothScroll(), [])
  useScrollLock(loading)

  // "Book Now" anywhere on the page fills in the service and glides to the form
  const handleBook = useCallback((serviceName) => {
    setPreselect({ name: serviceName, at: Date.now() })
    setTimeout(() => scrollToId('booking'), 50)
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>{loading && <Preloader key="preloader" onDone={() => setLoading(false)} />}</AnimatePresence>

      <Navbar />
      <main>
        <Hero ready={!loading} />
        <Marquee />
        <About />
        <Services onBook={handleBook} />
        <Gallery onBook={handleBook} />
        <WhyUs />
        <Testimonials />
        <Booking preselect={preselect} />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </MotionConfig>
  )
}

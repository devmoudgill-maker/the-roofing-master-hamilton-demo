import { useEffect } from 'react'
import { LazyMotion, domAnimation, m, useScroll, useSpring } from 'framer-motion'
import Nav from './components/Nav'
import Hero from './components/Hero'
import TrustBar from './components/TrustBar'
import About from './components/About'
import WhyChoose from './components/WhyChoose'
import Services from './components/Services'
import Gallery from './components/Gallery'
import Process from './components/Process'
import Numbers from './components/Numbers'
import Testimonials from './components/Testimonials'
import ServiceArea from './components/ServiceArea'
import CTA from './components/CTA'
import Footer from './components/Footer'
import MobileBar from './components/MobileBar'

export default function App() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 })

  // On mobile, every "get a quote" CTA (any link to #quote) sends people to
  // the hero form at the top — a stronger first impression than the bottom
  // form. Desktop (lg+) keeps its default jump to the bottom #quote section.
  useEffect(() => {
    const onClick = (e) => {
      const link = e.target.closest('a[href="#quote"]')
      if (!link || window.innerWidth >= 1024) return
      const form = document.getElementById('quote-top')
      if (!form) return
      e.preventDefault()
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      // Defer so any menu-close / overflow reset settles before scrolling.
      setTimeout(() => {
        const top = form.getBoundingClientRect().top + window.scrollY - 88
        window.scrollTo({ top, behavior: reduce ? 'auto' : 'smooth' })
      }, 60)
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  return (
    <LazyMotion features={domAnimation} strict>
      <m.div
        style={{ scaleX }}
        className="fixed inset-x-0 top-0 z-[70] h-0.5 origin-left bg-orange"
      />
      <Nav />
      <main>
        <Hero />
        <TrustBar />
        <About />
        <WhyChoose />
        <Services />
        <Gallery />
        <Process />
        <Numbers />
        <Testimonials />
        <ServiceArea />
        <CTA />
      </main>
      <Footer />
      <MobileBar />
    </LazyMotion>
  )
}

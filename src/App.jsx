import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import DocumentsGuide from './components/DocumentsGuide'
import Process from './components/Process'
import Contact from './components/Contact'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'
import ProgressBar from './components/ProgressBar'
import WhatsAppFloat from './components/WhatsAppFloat'

function App() {
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const windowHeight = window.innerHeight
      const documentHeight = document.documentElement.scrollHeight - windowHeight
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop
      const progress = (scrollTop / documentHeight) * 100
      setScrollProgress(progress)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-dark via-darkLight to-dark">
      <ProgressBar progress={scrollProgress} />
      <Hero />
      <About />
      <Services />
      <DocumentsGuide />
      <Process />
      <Contact />
      <Footer />
      <ScrollToTop />
      <WhatsAppFloat />
    </div>
  )
}

export default App

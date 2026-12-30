import GooeyNav from './components/GooeyNav.jsx'
import SwarmCursor from './components/SwarmCursor.jsx'
import HomeSection from './sections/Home.jsx'
import AboutMeSection from './sections/AboutMe.jsx'
import { useEffect, useState } from 'react'
import './App.css'

const items = [
  { label: 'Home', href: '#home' },
  { label: 'About Me', href: '#about-me' },
  { label: 'Skills', href: '#skills' },
  { label: 'Pengalaman Kerja', href: '#pengalaman-kerja' },
  { label: 'My Project', href: "my-project"},
  { label: 'Sertifikat', href: '#sertifikat' },
  { label: 'Hubungi Saya', href: '#hubungi-saya' },
]

function App() {
  const [activeSection, setActiveSection] = useState('home')
  const [timelineStep, setTimelineStep] = useState(0)

  useEffect(() => {
    const aboutSection = document.querySelector('#about-me')
    if (!aboutSection) return undefined

    const scrollContainer = document.querySelector('.portfolio-scroll')

    const updateTimeline = () => {
      if (!scrollContainer) return
      const rect = aboutSection.getBoundingClientRect()
      const containerRect = scrollContainer.getBoundingClientRect()
      const distance = Math.max(1, rect.height - containerRect.height)
      const progress = Math.min(1, Math.max(0, -rect.top / distance))
      const reveal = Math.min(1, Math.max(0, 1 - rect.top / containerRect.height))
      aboutSection.style.setProperty('--timeline-progress', `${progress * 100}%`)
      aboutSection.style.setProperty('--about-reveal', `${reveal * 100}%`)
      aboutSection.style.setProperty('--about-opacity', reveal.toFixed(3))
      document.querySelector('.portfolio-dashboard')?.style.setProperty('--home-blur', `${(reveal * 12).toFixed(1)}px`)
      document.querySelector('.portfolio-dashboard')?.style.setProperty('--home-opacity', (1 - reveal * 0.72).toFixed(3))
      setActiveSection(current =>
        current === 'home' && reveal > 0.18
          ? 'about-me'
          : current === 'about-me' && reveal < 0.05
            ? 'home'
            : current
      )

      if (progress < 0.20) setTimelineStep(0)
      else if (progress < 0.40) setTimelineStep(1)
      else if (progress < 0.60) setTimelineStep(2)
      else if (progress < 0.80) setTimelineStep(3)
      else setTimelineStep(4)
    }

    scrollContainer?.addEventListener('scroll', updateTimeline, { passive: true })
    updateTimeline()

    return () => {
      scrollContainer?.removeEventListener('scroll', updateTimeline)
    }
  }, [])

  return (
    <SwarmCursor
      count={360}
      size={2.2}
      color={activeSection === 'about-me' ? '#7c3aed' : '#c4b5fd'}
      accentColor={activeSection === 'about-me' ? '#18181b' : '#ffffff'}
      lightMode={activeSection === 'about-me'}
      spread={84}
      speed={0.9}
      swirl={0.65}
      tail={0.6}
      trail={0.65}
      wander={0.4}
      depth={0.65}
      className="portfolio-swarm-cursor"
    >
      <main className="portfolio-scroll">
        <HomeSection />
        <AboutMeSection timelineStep={timelineStep} />
        <div className="navbar-container">
          <GooeyNav
            items={items}
            activeIndex={activeSection === 'about-me' ? 1 : 0}
            theme={activeSection === 'about-me' ? 'light' : 'dark'}
            size="sm"
            particleCount={12}
            timeVariance={1000}
            spread={50}
            gooeyness={0.05}
            wobble={0.55}
            onChange={(_index, item) => {
              if (!item.href?.startsWith('#')) return
              const scrollContainer = document.querySelector('.portfolio-scroll')
              if (item.href === '#home') {
                setActiveSection('home')
                if (scrollContainer) {
                  scrollContainer.scrollTop = 0
                  scrollContainer.dispatchEvent(new Event('scroll'))
                }
                window.scrollTo(0, 0)
                return
              }
              document.querySelector(item.href)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
            }}
            className="portfolio-nav"
          />
        </div>
      </main>
    </SwarmCursor>
  )
}

export default App

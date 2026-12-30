import GooeyNav from './components/GooeyNav.jsx'
import SwarmCursor from './components/SwarmCursor.jsx'
import HomeSection from './sections/Home.jsx'
import AboutMeSection from './sections/AboutMe.jsx'
import { useEffect, useRef, useState } from 'react'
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
  const [isSectionTransitioning, setIsSectionTransitioning] = useState(false)
  const transitionTimerRef = useRef(null)
  const stageTimerRef = useRef(null)
  const timelineFrameRef = useRef(null)
  const smoothProgressRef = useRef(0)

  const startSectionTransition = () => {
    window.clearTimeout(transitionTimerRef.current)
    setIsSectionTransitioning(true)
    transitionTimerRef.current = window.setTimeout(() => {
      setIsSectionTransitioning(false)
    }, 650)
  }

  useEffect(() => {
    const aboutSection = document.querySelector('#about-me')
    if (!aboutSection) return undefined

    const scrollContainer = document.querySelector('.portfolio-scroll')
    let scrollFrame = 0

    const updateTimeline = () => {
      if (!scrollContainer) return
      if (scrollFrame) return

      scrollFrame = window.requestAnimationFrame(() => {
        scrollFrame = 0
        const rect = aboutSection.getBoundingClientRect()
        const containerRect = scrollContainer.getBoundingClientRect()
        const distance = Math.max(1, rect.height - containerRect.height)
        const progress = Math.min(1, Math.max(0, -rect.top / distance))
        const reveal = Math.min(1, Math.max(0, 1 - rect.top / containerRect.height))

        smoothProgressRef.current += (progress - smoothProgressRef.current) * 0.14
        aboutSection.style.setProperty('--timeline-progress', `${smoothProgressRef.current * 100}%`)

        const home = document.querySelector('.portfolio-dashboard')
        if (home && reveal > 0.02 && reveal < 0.98) {
          home.style.setProperty('--home-opacity', (1 - reveal * 0.72).toFixed(3))
        } else if (home) {
          home.style.setProperty('--home-opacity', reveal >= 0.98 ? '0.28' : '1')
          home.style.setProperty('--home-blur', '0px')
        }

        setActiveSection(current =>
          current === 'home' && reveal > 0.18
            ? 'about-me'
            : current === 'about-me' && reveal < 0.05
              ? 'home'
              : current
        )

        const nextStep = progress < 0.20
          ? 0
          : progress < 0.40
            ? 1
            : progress < 0.60
              ? 2
              : progress < 0.80
                ? 3
                : 4

        window.clearTimeout(stageTimerRef.current)
        stageTimerRef.current = window.setTimeout(() => {
          setTimelineStep(nextStep)
        }, 240)
      })
    }

    scrollContainer?.addEventListener('scroll', updateTimeline, { passive: true })
    updateTimeline()

    return () => {
      scrollContainer?.removeEventListener('scroll', updateTimeline)
      window.clearTimeout(transitionTimerRef.current)
      window.clearTimeout(stageTimerRef.current)
      window.cancelAnimationFrame(timelineFrameRef.current)
      window.cancelAnimationFrame(scrollFrame)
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
        {isSectionTransitioning && <div className="section-blur-transition" aria-hidden="true" />}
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
              startSectionTransition()
              if (item.href === '#home') {
                setActiveSection('home')
                if (scrollContainer) {
                  scrollContainer.scrollTop = 0
                  scrollContainer.dispatchEvent(new Event('scroll'))
                }
                window.scrollTo(0, 0)
                return
              }
              document.querySelector(item.href)?.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
              })
            }}
            className="portfolio-nav"
          />
        </div>
      </main>
    </SwarmCursor>
  )
}

export default App

import GooeyNav from './components/GooeyNav.jsx'
import GhostFibers from './components/GhostFibers.jsx'
import HalftoneReveal from './components/HalftoneReveal.jsx'
import TechText from './components/TechText.jsx'
import SplitText from './components/SplitText.jsx'
import SwarmCursor from './components/SwarmCursor.jsx'
import { useEffect, useState } from 'react'
import portrait from './assets/port-gemini.webp'
import aboutPortrait from './assets/Me-Port.jpeg'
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

    const observer = new IntersectionObserver(
      ([entry]) => {
        setActiveSection(entry.isIntersecting ? 'about-me' : 'home')
      },
      { root: document.querySelector('.portfolio-scroll'), threshold: 0.01 }
    )

    observer.observe(aboutSection)
    const scrollContainer = document.querySelector('.portfolio-scroll')
    let snapTimer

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

      if (progress < 0.18) setTimelineStep(0)
      else if (progress < 0.43) setTimelineStep(1)
      else if (progress < 0.68) setTimelineStep(2)
      else setTimelineStep(3)

      if (progress > 0.01 && progress < 0.99) {
        window.clearTimeout(snapTimer)
        snapTimer = window.setTimeout(() => {
          const stops = [0, 0.25, 0.55, 0.82, 1]
          const nearest = stops.reduce((best, stop) =>
            Math.abs(stop - progress) < Math.abs(best - progress) ? stop : best
          )
          const targetTop = scrollContainer.scrollTop + rect.top + nearest * distance
          scrollContainer.scrollTo({ top: targetTop, behavior: 'smooth' })
        }, 180)
      }
    }

    scrollContainer?.addEventListener('scroll', updateTimeline, { passive: true })
    updateTimeline()

    return () => {
      observer.disconnect()
      scrollContainer?.removeEventListener('scroll', updateTimeline)
      window.clearTimeout(snapTimer)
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
        <section className="portfolio-dashboard" id="home" aria-label="Beranda">
          <div className="visual-backdrop" aria-hidden="true">
            <GhostFibers
              className="ghost-fibers-effect"
              glowColor="#7c3aed"
              lineColor="#c4b5fd"
              secondaryColor="#ffffff"
            />
            <div className="backdrop-shade" />
          </div>
          <div className="portrait-stage">
            <div className="intro-content">
              <HalftoneReveal
                src={portrait}
                mode="mono"
                shape="dot"
                cellSize={6}
                inkColor="#21152f"
                paperColor="#d7d1df"
                revealRadius={155}
                className="portrait-reveal"
                role="img"
                aria-label="Foto portrait pribadi"
              />
              <div className="intro-copy">
                <SplitText
                  text="Hey, Im Firman Candra"
                  tag="h1"
                  textAlign="left"
                  hoverEffect="lift"
                  className="intro-heading"
                />
                <TechText
                  text="Software Developer"
                  fontFamily="'Poppins', sans-serif"
                  fontWeight={700}
                  fontSize={58}
                  color="#ffffff"
                  accentColor="#ffffff"
                  align="left"
                  reach={110}
                  labels
                  selection
                  draggable={false}
                  className="intro-tech-text"
                />
                <p className="intro-description">
                  I create reliable, user-friendly web experiences from idea to launch.
                </p>
                <div className="intro-actions">
                  <a className="intro-action intro-action--primary" href="#pengalaman-kerja">
                    Explore My Projects
                  </a>
                  <a className="intro-action" href="#hubungi-saya">
                    Let&apos;s Talk
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="about-section" id="about-me" aria-labelledby="about-title">
          <div className="about-timeline">
            <div className="timeline-line" aria-hidden="true">
              <div className="timeline-line-progress" />
            </div>

            <article className={`timeline-item timeline-item--left ${timelineStep === 0 ? 'is-active' : ''}`}>
              <div className="timeline-dot" />
              <div className="timeline-photo" aria-hidden="true">
                <img src={aboutPortrait} alt="" />
              </div>
              <p className="timeline-year">About Me</p>
              <h2 id="about-title">Firman Candra</h2>
              <p className="timeline-description">
                Software Developer yang berfokus pada aplikasi web modern yang rapi,
                cepat, dan mudah digunakan.
              </p>
            </article>

            <article className={`timeline-item timeline-item--right ${timelineStep === 1 ? 'is-active' : ''}`}>
              <div className="timeline-dot" />
              <div className="timeline-photo" aria-hidden="true">
                <img src={aboutPortrait} alt="" />
              </div>
              <p className="timeline-year">Pendidikan SMA</p>
              <h2>SMA ...</h2>
              <p className="timeline-description">
                Caption tentang masa SMA, jurusan, kegiatan, atau pencapaian yang ingin
                kamu tampilkan di sini.
              </p>
            </article>

            <article className={`timeline-item timeline-item--left ${timelineStep === 2 ? 'is-active' : ''}`}>
              <div className="timeline-dot" />
              <div className="timeline-photo" aria-hidden="true">
                <img src={aboutPortrait} alt="" />
              </div>
              <p className="timeline-year">Kuliah</p>
              <h2>Informatika</h2>
              <p className="timeline-description">
                Perjalanan belajar pengembangan perangkat lunak, pemrograman, dan
                membangun solusi digital.
              </p>
            </article>

            <article className={`timeline-item timeline-item--right ${timelineStep === 3 ? 'is-active' : ''}`}>
              <div className="timeline-dot" />
              <div className="timeline-photo" aria-hidden="true">
                <img src={aboutPortrait} alt="" />
              </div>
              <p className="timeline-year">Saat Ini</p>
              <h2>Building &amp; Growing</h2>
              <p className="timeline-description">
                Terus mengembangkan keterampilan, membangun proyek, dan menciptakan
                pengalaman digital yang bermanfaat.
              </p>
            </article>

          </div>
        </section>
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

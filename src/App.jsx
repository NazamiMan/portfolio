import GooeyNav from './components/GooeyNav.jsx'
import GhostFibers from './components/GhostFibers.jsx'
import HalftoneReveal from './components/HalftoneReveal.jsx'
import TechText from './components/TechText.jsx'
import SplitText from './components/SplitText.jsx'
import SwarmCursor from './components/SwarmCursor.jsx'
import portrait from './assets/port-gemini.webp'
import './App.css'

const items = [
  { label: 'Home', href: '#home' },
  { label: 'About Me', href: '#about-me' },
  { label: 'Pendidikan', href: '#pendidikan' },
  { label: 'Skills', href: '#skills' },
  { label: 'Pengalaman Kerja', href: '#pengalaman-kerja' },
  { label: 'Sertifikat', href: '#sertifikat' },
  { label: 'Hubungi Saya', href: '#hubungi-saya' },
]

function App() {
  return (
    <SwarmCursor
      count={360}
      size={2.2}
      color="#c4b5fd"
      accentColor="#ffffff"
      spread={84}
      speed={0.9}
      swirl={0.65}
      tail={0.6}
      trail={0.65}
      wander={0.4}
      depth={0.65}
      className="portfolio-swarm-cursor"
    >
      <div className="portfolio-dashboard">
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
        <div className="navbar-container">
          <GooeyNav
            items={items}
            initialActiveIndex={0}
            theme="dark"
            size="sm"
            particleCount={12}
            timeVariance={1000}
            spread={50}
            gooeyness={0.05}
            wobble={0.55}
            className="portfolio-nav"
          />
        </div>
      </div>
    </SwarmCursor>
  )
}

export default App

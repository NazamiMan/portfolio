import GooeyNav from './components/GooeyNav.jsx'
import GhostFibers from './components/GhostFibers.jsx'
import HalftoneReveal from './components/HalftoneReveal.jsx'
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
      </div>
      <div className="navbar-container">
        <GooeyNav
          items={items}
          initialActiveIndex={6}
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
  )
}

export default App

import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import Scene from '../components/scenes/Scene'
import ScrollReveal from '../components/ui/ScrollReveal'
import ParallaxStarfield from '../components/ui/ParallaxStarfield'
import HeroMiniGame from '../components/ui/HeroMiniGame'
import StudioStats from '../components/ui/StudioStats'

export default function Home() {
  useEffect(() => {
    document.title = 'PixelForge Studios | Anti-Gravity Arcade'
  }, [])

  return (
    <div className="home-page">
      <ParallaxStarfield />
      <div className="crt-overlay" />
      <main style={{ position: 'relative', zIndex: 2 }}>
        <section className="hero">
          <div className="hero-grid">
            <ScrollReveal>
              <div className="hero-content">
                <div className="hero-badge">
                  <span className="hero-badge-dot" />
                  STUDIO STATUS: FLOATING / INTERACTIVE / LIVE IN BROWSER
                </div>
                <h1 className="hero-tagline">
                  We build retro worlds that refuse to stay grounded.
                </h1>
                <p className="hero-description">
                  PixelForge is a browser-first game studio with a playful anti-gravity streak. The page begins as a formal home screen, then scrolls into a living studio with two rooms of interactive retro experiments.
                </p>
                <div className="hero-actions">
                  <Link to="/games" className="btn btn-primary">
                    ENTER THE ARCADE
                  </Link>
                  <Link to="/contact" className="btn btn-secondary">
                    OPEN CONTACT TERMINAL
                  </Link>
                </div>
                <div className="hero-features">
                  <div className="hero-feature">2 rooms to explore</div>
                  <div className="hero-feature">Web Audio synth toys</div>
                  <div className="hero-feature">Playable arcade cabinet</div>
                  <div className="hero-feature">Zero-dependency fun</div>
                </div>
              </div>
            </ScrollReveal>
            <ScrollReveal direction="right" delay={200}>
              <HeroMiniGame />
            </ScrollReveal>
          </div>
        </section>
        <ScrollReveal>
          <StudioStats />
        </ScrollReveal>
        <Scene />
      </main>
    </div>
  )
}

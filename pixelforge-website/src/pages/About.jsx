import { useEffect } from 'react'
import ScrollReveal from '../components/ui/ScrollReveal'

export default function About() {
  useEffect(() => {
    document.title = 'PixelForge Studios | About'
  }, [])

  return (
    <div className="about-page">
      <div className="about-container">
        <ScrollReveal>
          <section className="about-hero">
            <div className="about-kicker">ABOUT US</div>
            <h1 className="about-title">The studio that codes in pixel art.</h1>
            <p className="about-story">
              PixelForge is a browser-first game studio with a playful anti-gravity streak. We focus on retro aesthetics, building immersive web experiences that refuse to stay grounded.
            </p>
          </section>
        </ScrollReveal>

        <ScrollReveal>
          <section className="about-section">
            <h2 className="about-section-title">THE TEAM</h2>
            <div className="about-team-grid">
              <div className="about-team-card">
                <div className="about-team-name">Naol Mulisa</div>
                <div className="about-team-role">Founder & Lead Developer</div>
                <div className="about-team-bio">
                  Building the web, one pixel at a time. Loves pushing browser APIs to their limits.
                </div>
              </div>
              <div className="about-team-card">
                <div className="about-team-name">Kernel</div>
                <div className="about-team-role">Studio Cat & Morale Officer</div>
                <div className="about-team-bio">
                  Provides purrs, demands snacks, and sleeps on the keyboard when compilation is happening.
                </div>
              </div>
            </div>
          </section>
        </ScrollReveal>

        <ScrollReveal>
          <section className="about-section">
            <h2 className="about-section-title">TIMELINE</h2>
            <div className="about-timeline">
              {[
                { year: '2022', text: 'Studio founded' },
                { year: '2023', text: 'First two games shipped' },
                { year: '2024', text: 'Pixel Quest in development' },
                { year: '2025', text: 'Grid Wars announced, interactive website launched' }
              ].map((item, i) => (
                <div key={i} className="about-timeline-item">
                  <span className="about-timeline-year">{item.year}</span>
                  <span className="about-timeline-text">{item.text}</span>
                </div>
              ))}
            </div>
          </section>
        </ScrollReveal>

        <ScrollReveal>
          <section className="about-section">
            <h2 className="about-section-title">TECH STACK</h2>
            <div className="about-tech-grid">
              {['React', 'Vite', 'CSS3', 'Web Audio API', 'Canvas API', 'JavaScript', 'Node.js', 'Git'].map(tech => (
                <div key={tech} className="about-tech-item">{tech}</div>
              ))}
            </div>
          </section>
        </ScrollReveal>
      </div>
    </div>
  )
}

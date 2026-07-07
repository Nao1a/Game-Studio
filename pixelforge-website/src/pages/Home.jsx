import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import Scene from '../components/scenes/Scene'

export default function Home() {
  useEffect(() => {
    document.title = 'PixelForge Studios | Anti-Gravity Arcade'
  }, [])

  return (
    <div
      style={{
        minHeight: '100vh',
        background:
          'radial-gradient(circle at top left, rgba(233, 69, 96, 0.18), transparent 28%), radial-gradient(circle at 80% 10%, rgba(0, 245, 212, 0.14), transparent 18%), linear-gradient(180deg, #090913 0%, var(--color-bg) 30%, #07070f 100%)',
        position: 'relative',
      }}
    >
      <nav
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          height: '48px',
          backgroundColor: 'rgba(8, 8, 18, 0.84)',
          backdropFilter: 'blur(10px)',
          borderBottom: '2px solid rgba(233, 69, 96, 0.22)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 32px',
          zIndex: 50,
        }}
      >
        <span
          style={{
            fontSize: '9px',
            color: 'var(--color-green)',
            letterSpacing: '2px',
          }}
        >
          PIXELFORGE.EXE
        </span>

        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <span
            style={{
              fontSize: '6px',
              color: 'var(--color-muted)',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: '999px',
              padding: '6px 10px',
              letterSpacing: '1px',
            }}
          >
            ANTI-GRAVITY MODE ONLINE
          </span>

          <div style={{ display: 'flex', gap: '32px' }}>
            {[
              { label: '[ HOME ]', to: '/' },
              { label: '[ GAMES ]', to: '/games' },
              { label: '[ CONTACT ]', to: '/contact' },
            ].map(link => (
              <Link
                key={link.to}
                to={link.to}
                style={{
                  fontSize: '7px',
                  color: 'var(--color-muted)',
                  textDecoration: 'none',
                  transition: 'color 0.2s',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.color = 'var(--color-accent)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.color = 'var(--color-muted)'
                }}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </nav>

      <main style={{ position: 'relative', zIndex: 2 }}>
        <section
          style={{
            minHeight: '100vh',
            padding: '120px 32px 64px',
            display: 'grid',
            alignItems: 'center',
          }}
        >
          <div
            style={{
              maxWidth: '1180px',
              width: '100%',
              margin: '0 auto',
              display: 'grid',
              gridTemplateColumns: 'minmax(0, 1.15fr) minmax(280px, 0.85fr)',
              gap: '24px',
              alignItems: 'center',
            }}
          >
            <div style={{ maxWidth: '640px' }}>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '8px 12px',
                  border: '1px solid rgba(57, 255, 20, 0.35)',
                  backgroundColor: 'rgba(10, 10, 20, 0.72)',
                  color: 'var(--color-green)',
                  fontSize: '6px',
                  letterSpacing: '1px',
                  marginBottom: '22px',
                }}
              >
                <span
                  style={{
                    width: '6px',
                    height: '6px',
                    borderRadius: '50%',
                    backgroundColor: 'var(--color-green)',
                    boxShadow: '0 0 10px var(--color-green)',
                  }}
                />
                STUDIO STATUS: FLOATING / INTERACTIVE / LIVE IN BROWSER
              </div>

              <h1
                style={{
                  fontSize: 'clamp(30px, 5vw, 64px)',
                  lineHeight: 1.02,
                  color: '#fff',
                  maxWidth: '11ch',
                  textShadow: '0 0 18px rgba(233, 69, 96, 0.18)',
                }}
              >
                We build retro worlds that refuse to stay grounded.
              </h1>

              <p
                style={{
                  marginTop: '18px',
                  maxWidth: '52ch',
                  fontSize: '12px',
                  lineHeight: 1.9,
                  color: 'var(--color-text)',
                }}
              >
                PixelForge is a browser-first game studio with a playful anti-gravity streak. The page begins as a formal home screen, then scrolls into a living studio with two rooms of interactive retro experiments.
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '28px' }}>
                <Link
                  to='/games'
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '14px 18px',
                    border: '2px solid var(--color-green)',
                    backgroundColor: 'rgba(57, 255, 20, 0.08)',
                    color: '#fff',
                    textDecoration: 'none',
                    fontSize: '7px',
                    letterSpacing: '1px',
                  }}
                >
                  ENTER THE ARCADE
                </Link>
                <Link
                  to='/contact'
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '14px 18px',
                    border: '2px solid rgba(255,255,255,0.12)',
                    backgroundColor: 'rgba(255,255,255,0.03)',
                    color: 'var(--color-text)',
                    textDecoration: 'none',
                    fontSize: '7px',
                    letterSpacing: '1px',
                  }}
                >
                  OPEN CONTACT TERMINAL
                </Link>
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '12px',
                  marginTop: '28px',
                }}
              >
                {[
                  '2 rooms to explore',
                  'Web Audio synth toys',
                  'Playable arcade cabinet',
                  'Frontend-only for now',
                ].map(item => (
                  <div
                    key={item}
                    className='float-lift'
                    style={{
                      padding: '14px 16px',
                      backgroundColor: 'rgba(10, 10, 20, 0.8)',
                      border: '1px solid rgba(255,255,255,0.08)',
                      color: 'var(--color-text)',
                      fontSize: '7px',
                      lineHeight: 1.8,
                    }}
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div style={{ position: 'relative', minHeight: '420px' }}>
              <div
                className='float-orbit'
                style={{
                  position: 'absolute',
                  inset: '18px 0 0 auto',
                  width: '100%',
                  maxWidth: '420px',
                  backgroundColor: 'rgba(8, 8, 18, 0.72)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  boxShadow: '0 0 0 1px rgba(57, 255, 20, 0.08), 0 24px 60px rgba(0,0,0,0.35)',
                  overflow: 'hidden',
                }}
              >
                <div style={{ padding: '16px 16px 12px', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
                  <div style={{ fontSize: '7px', color: 'var(--color-green)', marginBottom: '10px' }}>ANTI-GRAVITY CONTROL FRAME</div>
                  <div style={{ fontSize: '12px', color: '#fff', lineHeight: 1.7 }}>
                    Objects float. Rooms pan. The whole site behaves like a playable diorama.
                  </div>
                </div>

                <div
                  style={{
                    position: 'relative',
                    height: '340px',
                    background:
                      'radial-gradient(circle at center, rgba(0,245,212,0.12), transparent 42%), linear-gradient(180deg, rgba(255,255,255,0.03), transparent)',
                  }}
                >
                  <div className='float-orb' style={{ top: '32px', left: '28px', backgroundColor: 'rgba(233, 69, 96, 0.18)', borderColor: 'rgba(233, 69, 96, 0.45)' }} />
                  <div className='float-orb' style={{ top: '72px', right: '34px', backgroundColor: 'rgba(0, 245, 212, 0.16)', borderColor: 'rgba(0, 245, 212, 0.45)' }} />
                  <div className='float-orb' style={{ bottom: '50px', left: '56px', backgroundColor: 'rgba(57, 255, 20, 0.14)', borderColor: 'rgba(57, 255, 20, 0.38)' }} />

                  <div className='float-card float-card-one' style={{ position: 'absolute', top: '52px', left: '108px' }}>
                    <div style={{ fontSize: '6px', color: 'var(--color-green)', marginBottom: '8px' }}>ROOM 1</div>
                    <div style={{ fontSize: '8px', lineHeight: 1.8, color: '#fff' }}>Desk chaos, sticky notes, and the original studio stack.</div>
                  </div>

                  <div className='float-card float-card-two' style={{ position: 'absolute', top: '150px', right: '40px' }}>
                    <div style={{ fontSize: '6px', color: 'var(--color-teal)', marginBottom: '8px' }}>ROOM 2</div>
                    <div style={{ fontSize: '8px', lineHeight: 1.8, color: '#fff' }}>Synths, cabinets, vending machines, and tiny experiments.</div>
                  </div>

                  <div className='float-card float-card-three' style={{ position: 'absolute', bottom: '34px', left: '108px' }}>
                    <div style={{ fontSize: '6px', color: 'var(--color-accent)', marginBottom: '8px' }}>CONTACT</div>
                    <div style={{ fontSize: '8px', lineHeight: 1.8, color: '#fff' }}>Terminal-style contact page, ready for later backend wiring.</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          style={{
            maxWidth: '1180px',
            margin: '0 auto',
            padding: '0 32px 96px',
            display: 'grid',
            gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
            gap: '12px',
          }}
        >
          {[
            { title: 'HOME', text: 'Formal landing, clear call to action, and a stronger first impression.' },
            { title: 'SCROLL', text: 'The studio reveals itself only when the user moves down the page.' },
            { title: 'ROOMS', text: 'Room 1 and Room 2 become the secondary act after the intro.' },
          ].map(card => (
            <div key={card.title} style={{ padding: '16px', border: '1px solid rgba(255,255,255,0.08)', backgroundColor: 'rgba(10, 10, 20, 0.62)' }}>
              <div style={{ fontSize: '6px', color: 'var(--color-muted)', marginBottom: '10px' }}>{card.title}</div>
              <div style={{ fontSize: '8px', lineHeight: 1.9, color: '#fff' }}>{card.text}</div>
            </div>
          ))}
        </section>

        <Scene />
      </main>

      <footer
        style={{
          textAlign: 'center',
          padding: '40px',
          fontSize: '7px',
          color: 'var(--color-muted)',
          borderTop: '1px solid rgba(255,255,255,0.05)',
          position: 'relative',
          zIndex: 1,
        }}
      >
        <p>© 2024 PIXELFORGE STUDIOS // ALL RIGHTS RESERVED</p>
        <p style={{ marginTop: '8px' }}>MADE WITH ☕ AND TOO MANY BUG FIXES</p>
      </footer>
    </div>
  )
}

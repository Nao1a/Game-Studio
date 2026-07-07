import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import Scene from '../components/scenes/Scene'

export default function Home() {
  useEffect(() => {
    document.title = 'PixelForge Studios'
  }, [])

  return (
    <div style={{ backgroundColor: 'var(--color-bg)', minHeight: '100vh' }}>
      <nav style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: '48px',
        backgroundColor: 'rgba(13, 13, 26, 0.9)',
        backdropFilter: 'blur(4px)',
        borderBottom: '2px solid rgba(233, 69, 96, 0.3)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 32px',
        zIndex: 50,
      }}>
        <span style={{
          fontSize: '9px',
          color: 'var(--color-green)',
          letterSpacing: '2px',
        }}>
          PIXELFORGE.EXE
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
              onMouseEnter={e => { e.target.style.color = 'var(--color-accent)' }}
              onMouseLeave={e => { e.target.style.color = 'var(--color-muted)' }}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </nav>

      <Scene />

      <div className='scroll-spacer' />

      <footer style={{
        textAlign: 'center',
        padding: '40px',
        fontSize: '7px',
        color: 'var(--color-muted)',
        borderTop: '1px solid rgba(255,255,255,0.05)',
        position: 'relative',
        zIndex: 1,
      }}>
        <p>© 2024 PIXELFORGE STUDIOS // ALL RIGHTS RESERVED</p>
        <p style={{ marginTop: '8px' }}>MADE WITH ☕ AND TOO MANY BUG FIXES</p>
      </footer>
    </div>
  )
}

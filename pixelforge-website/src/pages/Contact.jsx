import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', project: 'game', message: '' })
  const [copied, setCopied] = useState(false)
  const [queued, setQueued] = useState(false)

  useEffect(() => {
    document.title = 'PixelForge Studios | Contact'
  }, [])

  const previewLines = useMemo(() => {
    return [
      `NAME: ${form.name || '---'}`,
      `EMAIL: ${form.email || '---'}`,
      `PROJECT: ${form.project.toUpperCase()}`,
      'STATUS: QUEUED FOR FUTURE BACKEND WIRING',
    ]
  }, [form])

  function handleChange(field, value) {
    setForm(prev => ({ ...prev, [field]: value }))
    setQueued(false)
  }

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText('hello@pixelforge.studio')
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1400)
    } catch {
      setCopied(false)
    }
  }

  function handleSubmit(e) {
    e.preventDefault()
    setQueued(true)
  }

  return (
    <div
      style={{
        minHeight: '100vh',
        padding: '56px 24px 40px',
        background:
          'radial-gradient(circle at top right, rgba(0, 245, 212, 0.12), transparent 22%), radial-gradient(circle at 12% 18%, rgba(233, 69, 96, 0.18), transparent 18%), linear-gradient(180deg, #05050c 0%, #080814 40%, #04040a 100%)',
      }}
    >
      <div style={{ maxWidth: '1180px', margin: '0 auto' }}>
        <Link to='/' style={{ color: 'var(--color-accent)', fontSize: '8px', textDecoration: 'none' }}>
          ← BACK TO STUDIO
        </Link>

        <div style={{ marginTop: '28px', display: 'grid', gridTemplateColumns: 'minmax(0, 0.78fr) minmax(320px, 1fr)', gap: '24px' }}>
          <section
            className='float-lift'
            style={{
              padding: '28px',
              backgroundColor: 'rgba(10, 10, 20, 0.76)',
              border: '1px solid rgba(255,255,255,0.08)',
              boxShadow: '0 24px 60px rgba(0,0,0,0.32)',
            }}
          >
            <div style={{ fontSize: '7px', color: 'var(--color-green)', marginBottom: '18px', letterSpacing: '1px' }}>
              PIXELFORGE CONTACT TERMINAL v2.1.0
            </div>

            <h1 style={{ fontSize: 'clamp(28px, 4.8vw, 52px)', color: '#fff', lineHeight: 1.05, maxWidth: '11ch' }}>
              Send a signal into the studio.
            </h1>

            <p style={{ marginTop: '16px', fontSize: '12px', lineHeight: 1.9, color: 'var(--color-text)', maxWidth: '52ch' }}>
              This page is frontend-only for now. Use it to stage the message, inspect the contact channels, and get the visual shell ready before backend submission gets added later.
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '12px', marginTop: '24px' }}>
              {[
                { label: 'RESPONSE WINDOW', value: '24-48 HOURS' },
                { label: 'PREFERRED CHANNEL', value: 'EMAIL / DISCORD' },
                { label: 'STATUS', value: 'FRONTEND ONLY' },
                { label: 'AVAILABILITY', value: 'NEW PROJECTS OPEN' },
              ].map(item => (
                <div key={item.label} style={{ padding: '14px', border: '1px solid rgba(255,255,255,0.08)', backgroundColor: 'rgba(255,255,255,0.03)' }}>
                  <div style={{ fontSize: '6px', color: 'var(--color-muted)', marginBottom: '10px', letterSpacing: '1px' }}>{item.label}</div>
                  <div style={{ fontSize: '8px', color: '#fff', lineHeight: 1.8 }}>{item.value}</div>
                </div>
              ))}
            </div>

            <div style={{ marginTop: '24px', display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
              <button
                type='button'
                onClick={handleCopyEmail}
                style={{
                  border: '2px solid var(--color-green)',
                  backgroundColor: 'rgba(57, 255, 20, 0.08)',
                  color: '#fff',
                  padding: '12px 16px',
                  fontSize: '7px',
                  letterSpacing: '1px',
                }}
              >
                {copied ? 'EMAIL COPIED' : 'COPY EMAIL'}
              </button>

              <a
                href='mailto:hello@pixelforge.studio'
                style={{
                  border: '2px solid rgba(255,255,255,0.12)',
                  backgroundColor: 'rgba(255,255,255,0.03)',
                  color: 'var(--color-text)',
                  padding: '12px 16px',
                  fontSize: '7px',
                  letterSpacing: '1px',
                  textDecoration: 'none',
                }}
              >
                OPEN MAIL CLIENT
              </a>
            </div>
          </section>

          <section
            style={{
              padding: '28px',
              backgroundColor: 'rgba(8, 8, 18, 0.72)',
              border: '1px solid rgba(255,255,255,0.08)',
              boxShadow: '0 24px 60px rgba(0,0,0,0.32)',
            }}
          >
            <div style={{ fontSize: '7px', color: 'var(--color-accent)', marginBottom: '18px', letterSpacing: '1px' }}>
              MESSAGE CAPSULE // SUBMISSION WIRING COMING LATER
            </div>

            <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '18px' }}>
              <label style={{ display: 'grid', gap: '8px' }}>
                <span style={{ fontSize: '7px', color: 'var(--color-green)' }}>&gt; NAME</span>
                <input
                  value={form.name}
                  onChange={e => handleChange('name', e.target.value)}
                  placeholder='Your name'
                  style={{
                    backgroundColor: 'transparent',
                    border: '1px solid rgba(255,255,255,0.12)',
                    color: '#fff',
                    padding: '14px 12px',
                    fontSize: '8px',
                    fontFamily: 'var(--scene-font)',
                    outline: 'none',
                  }}
                />
              </label>

              <label style={{ display: 'grid', gap: '8px' }}>
                <span style={{ fontSize: '7px', color: 'var(--color-green)' }}>&gt; EMAIL</span>
                <input
                  value={form.email}
                  onChange={e => handleChange('email', e.target.value)}
                  placeholder='name@example.com'
                  type='email'
                  style={{
                    backgroundColor: 'transparent',
                    border: '1px solid rgba(255,255,255,0.12)',
                    color: '#fff',
                    padding: '14px 12px',
                    fontSize: '8px',
                    fontFamily: 'var(--scene-font)',
                    outline: 'none',
                  }}
                />
              </label>

              <label style={{ display: 'grid', gap: '8px' }}>
                <span style={{ fontSize: '7px', color: 'var(--color-green)' }}>&gt; PROJECT TYPE</span>
                <select
                  value={form.project}
                  onChange={e => handleChange('project', e.target.value)}
                  style={{
                    backgroundColor: 'transparent',
                    border: '1px solid rgba(255,255,255,0.12)',
                    color: '#fff',
                    padding: '14px 12px',
                    fontSize: '8px',
                    fontFamily: 'var(--scene-font)',
                    outline: 'none',
                  }}
                >
                  <option value='game'>Game / Interactive Toy</option>
                  <option value='site'>Website / Studio Site</option>
                  <option value='ui'>UI / Visual Experiment</option>
                  <option value='other'>Something strange</option>
                </select>
              </label>

              <label style={{ display: 'grid', gap: '8px' }}>
                <span style={{ fontSize: '7px', color: 'var(--color-green)' }}>&gt; MESSAGE</span>
                <textarea
                  value={form.message}
                  onChange={e => handleChange('message', e.target.value)}
                  placeholder='Tell me what you want to build.'
                  rows='7'
                  style={{
                    backgroundColor: 'transparent',
                    border: '1px solid rgba(255,255,255,0.12)',
                    color: '#fff',
                    padding: '14px 12px',
                    fontSize: '8px',
                    fontFamily: 'var(--scene-font)',
                    outline: 'none',
                    resize: 'vertical',
                  }}
                />
              </label>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center' }}>
                <button
                  type='submit'
                  style={{
                    border: '2px solid var(--color-accent)',
                    backgroundColor: 'rgba(233, 69, 96, 0.08)',
                    color: '#fff',
                    padding: '12px 16px',
                    fontSize: '7px',
                    letterSpacing: '1px',
                  }}
                >
                  STAGE MESSAGE
                </button>
                <div style={{ fontSize: '6px', color: 'var(--color-muted)', lineHeight: 1.8 }}>
                  Submission is not wired yet. This only stages the frontend state for later backend integration.
                </div>
              </div>
            </form>

            <div style={{ marginTop: '24px', padding: '16px', backgroundColor: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)' }}>
              <div style={{ fontSize: '7px', color: 'var(--color-teal)', marginBottom: '10px' }}>TRANSMISSION PREVIEW</div>
              <div style={{ fontSize: '7px', color: 'var(--color-text)', lineHeight: 2.1, whiteSpace: 'pre-line' }}>
                {previewLines.join('\n')}
              </div>
              {queued && (
                <div style={{ marginTop: '12px', fontSize: '7px', color: 'var(--color-green)' }}>
                  &gt; Draft staged locally. Backend endpoint can attach here later.
                </div>
              )}
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}

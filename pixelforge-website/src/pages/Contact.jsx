import { useEffect, useMemo, useState } from 'react'
import ScrollReveal from '../components/ui/ScrollReveal'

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
      'STATUS: READY FOR TRANSMISSION',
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
    <div className="contact-page">
      <div className="contact-container">
        <div className="contact-grid">
          <ScrollReveal>
            <section className="contact-info-panel">
              <div className="contact-terminal-label">
                PIXELFORGE CONTACT TERMINAL v2.1.0
              </div>

              <h1 className="contact-title">
                Send a signal into the studio.
              </h1>

              <p className="contact-description">
                Use this terminal to establish communications. Provide your coordinates and project parameters, and we will open a secure channel.
              </p>

              <div className="contact-info-grid">
                {[
                  { label: 'RESPONSE WINDOW', value: '24-48 HOURS' },
                  { label: 'PREFERRED CHANNEL', value: 'EMAIL / DISCORD' },
                  { label: 'STATUS', value: 'ACCEPTING PROJECTS' },
                  { label: 'AVAILABILITY', value: 'NEW PROJECTS OPEN' },
                ].map(item => (
                  <div key={item.label} className="info-card">
                    <div className="info-card-label">{item.label}</div>
                    <div className="info-card-value">{item.value}</div>
                  </div>
                ))}
              </div>

              <div className="contact-actions">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="btn btn-primary"
                >
                  {copied ? 'EMAIL COPIED' : 'COPY EMAIL'}
                </button>

                <a
                  href="mailto:hello@pixelforge.studio"
                  className="btn btn-secondary"
                >
                  OPEN MAIL CLIENT
                </a>
              </div>
            </section>
          </ScrollReveal>

          <ScrollReveal direction="right" delay={100}>
            <section className="contact-form-panel">
              <div className="contact-form-label">
                MESSAGE CAPSULE
              </div>

              <form onSubmit={handleSubmit} className="contact-form">
                <label className="contact-field">
                  <span className="contact-field-label">&gt; NAME</span>
                  <input
                    value={form.name}
                    onChange={e => handleChange('name', e.target.value)}
                    placeholder="Your name"
                    className="contact-input"
                  />
                </label>

                <label className="contact-field">
                  <span className="contact-field-label">&gt; EMAIL</span>
                  <input
                    value={form.email}
                    onChange={e => handleChange('email', e.target.value)}
                    placeholder="name@example.com"
                    type="email"
                    className="contact-input"
                  />
                </label>

                <label className="contact-field">
                  <span className="contact-field-label">&gt; PROJECT TYPE</span>
                  <select
                    value={form.project}
                    onChange={e => handleChange('project', e.target.value)}
                    className="contact-select"
                  >
                    <option value="game">Game / Interactive Toy</option>
                    <option value="site">Website / Studio Site</option>
                    <option value="ui">UI / Visual Experiment</option>
                    <option value="other">Something strange</option>
                  </select>
                </label>

                <label className="contact-field">
                  <span className="contact-field-label">&gt; MESSAGE</span>
                  <textarea
                    value={form.message}
                    onChange={e => handleChange('message', e.target.value)}
                    placeholder="Tell me what you want to build."
                    rows="7"
                    className="contact-textarea"
                  />
                </label>

                <div>
                  <button type="submit" className="btn btn-primary">
                    TRANSMIT MESSAGE
                  </button>
                </div>
              </form>

              <div className="contact-preview">
                <div className="contact-preview-title">TRANSMISSION PREVIEW</div>
                <div className="contact-preview-content">
                  {previewLines.join('\n')}
                </div>
                {queued && (
                  <div style={{ marginTop: '12px', fontSize: '7px', color: 'var(--color-green)' }}>
                    &gt; Message transmitted. We will respond within 48 hours.
                  </div>
                )}
              </div>
            </section>
          </ScrollReveal>
        </div>
      </div>
    </div>
  )
}

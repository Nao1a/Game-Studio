import { useState } from 'react'
import ModalShell from './ModalShell'

export function ContactForm({ compact = false }) {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const fields = ['name', 'email', 'message']

  function handleChange(field, value) {
    setForm(prev => ({ ...prev, [field]: value }))
  }

  function handleSubmit() {
    setSubmitted(true)
  }

  const inputStyle = {
    width: '100%',
    backgroundColor: 'transparent',
    border: 'none',
    borderBottom: '1px solid #39ff14',
    color: '#39ff14',
    fontSize: '8px',
    fontFamily: 'var(--pixel-font)',
    outline: 'none',
    padding: '4px 0',
  }

  if (submitted) {
    return (
      <div style={{ fontSize: '8px', color: '#39ff14', lineHeight: 2.5 }}>
        &gt; Message received. Transmission logged.
        <br />
        &gt; We will respond within 48 hours.
        <br />
        &gt; [CHANNEL CLOSED]
      </div>
    )
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: compact ? '16px' : '24px' }}>
      {!compact && (
        <div style={{ fontSize: '7px', color: 'var(--color-muted)', marginBottom: '8px', lineHeight: 2 }}>
          &gt; Initializing secure channel...
          <br />
          &gt; Connection established. Enter your details below.
        </div>
      )}

      {fields.map(field => (
        <div key={field}>
          <div style={{ fontSize: '7px', color: 'var(--color-green)', marginBottom: '8px' }}>
            &gt; ENTER {field.toUpperCase()}:
          </div>
          {field === 'message' ? (
            <textarea
              value={form[field]}
              onChange={e => handleChange(field, e.target.value)}
              rows={compact ? 3 : 4}
              style={{ ...inputStyle, resize: 'none' }}
            />
          ) : (
            <input
              type={field === 'email' ? 'email' : 'text'}
              value={form[field]}
              onChange={e => handleChange(field, e.target.value)}
              style={inputStyle}
            />
          )}
        </div>
      ))}

      <button
        onClick={handleSubmit}
        style={{
          backgroundColor: 'transparent',
          border: '2px solid var(--color-accent)',
          color: 'var(--color-accent)',
          padding: '10px 24px',
          fontSize: '8px',
          fontFamily: 'var(--pixel-font)',
          cursor: 'pointer',
          alignSelf: 'flex-start',
          transition: 'background-color 0.2s',
        }}
        onMouseEnter={e => { e.currentTarget.style.backgroundColor = 'rgba(233,69,96,0.15)' }}
        onMouseLeave={e => { e.currentTarget.style.backgroundColor = 'transparent' }}
      >
        &gt; TRANSMIT MESSAGE
      </button>
    </div>
  )
}

export function ContactModal({ onClose }) {
  return (
    <ModalShell title='CONTACT TERMINAL' onClose={onClose} width='520px'>
      <div style={{ fontSize: '7px', color: '#39ff14', marginBottom: '16px' }}>
        PIXELFORGE CONTACT TERMINAL v2.1.0
      </div>
      <ContactForm compact />
    </ModalShell>
  )
}

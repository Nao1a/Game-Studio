import { Link } from 'react-router-dom'
import { ContactForm } from '../components/overlays/ContactModal'

export default function Contact() {
  return (
    <div style={{ minHeight: '100vh', padding: '60px 40px', backgroundColor: '#000308' }}>
      <Link to='/' style={{ color: 'var(--color-accent)', fontSize: '8px', textDecoration: 'none' }}>
        ← BACK TO STUDIO
      </Link>

      <div style={{ marginTop: '40px', maxWidth: '600px' }}>
        <div style={{ fontSize: '8px', color: '#39ff14', marginBottom: '24px' }}>
          PIXELFORGE CONTACT TERMINAL v2.1.0
        </div>
        <ContactForm />
      </div>
    </div>
  )
}

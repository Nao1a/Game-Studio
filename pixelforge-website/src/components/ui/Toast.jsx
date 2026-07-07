import { useEffect } from 'react'
 
export default function Toast({ message, onDismiss, duration = 3000 }) {
  // Auto-dismiss after duration milliseconds
  useEffect(() => {
    const timer = setTimeout(onDismiss, duration)
    return () => clearTimeout(timer)   // cleanup if component unmounts early
  }, [duration, onDismiss])
 
  return (
    <div
      className='anim-slide-in'
      style={{
        position: 'fixed',
        bottom: '24px',
        right: '24px',
        backgroundColor: '#1a1a2e',
        border: '2px solid var(--color-orange)',
        padding: '12px 20px',
        fontSize: '8px',
        color: 'var(--color-orange)',
        zIndex: 200,
        maxWidth: '300px',
        lineHeight: 2,
      }}>
      {message}
    </div>
  )
}

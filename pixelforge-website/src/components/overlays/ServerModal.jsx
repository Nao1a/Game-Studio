import { useState, useEffect } from 'react'
import ModalShell from './ModalShell'

export default function ServerModal({ onClose }) {
  const [stats, setStats] = useState({
    uptime: 99.7,
    requests: 12847,
    cpu: 34,
    memory: 62,
  })

  useEffect(() => {
    const interval = setInterval(() => {
      setStats(prev => ({
        uptime: Math.min(99.99, prev.uptime + 0.01),
        requests: prev.requests + Math.floor(Math.random() * 50) + 10,
        cpu: Math.max(10, Math.min(90, prev.cpu + (Math.random() > 0.5 ? 1 : -1) * Math.floor(Math.random() * 5))),
        memory: Math.max(40, Math.min(85, prev.memory + (Math.random() > 0.5 ? 1 : -1))),
      }))
    }, 800)

    return () => clearInterval(interval)
  }, [])

  const rows = [
    { label: 'UPTIME', value: `${stats.uptime.toFixed(2)}%`, color: '#39ff14' },
    { label: 'REQUESTS/SEC', value: stats.requests.toLocaleString(), color: '#00f5d4' },
    { label: 'CPU LOAD', value: `${stats.cpu}%`, color: stats.cpu > 70 ? '#ff6b35' : '#39ff14' },
    { label: 'MEMORY', value: `${stats.memory}%`, color: stats.memory > 75 ? '#e94560' : '#39ff14' },
  ]

  return (
    <ModalShell title='SERVER STATUS' onClose={onClose} width='480px'>
      <div style={{ fontSize: '7px', color: 'var(--color-muted)', marginBottom: '20px' }}>
        &gt; LIVE FEED // KERNEL-SRV-01
      </div>
      {rows.map(row => (
        <div
          key={row.label}
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            padding: '12px 0',
            borderBottom: '1px solid rgba(255,255,255,0.08)',
            fontSize: '8px',
          }}
        >
          <span style={{ color: 'var(--color-muted)' }}>{row.label}</span>
          <span style={{ color: row.color, fontFamily: 'var(--scene-font)' }}>{row.value}</span>
        </div>
      ))}
      <div className='anim-blink' style={{ fontSize: '7px', color: '#39ff14', marginTop: '16px' }}>
        ● ALL SYSTEMS NOMINAL
      </div>
    </ModalShell>
  )
}

import { useEffect, useRef, useState } from 'react'
import ScrollReveal from '../components/ui/ScrollReveal'

function ParticleGravity() {
  const canvasRef = useRef(null)
  const particlesRef = useRef([])
  const requestRef = useRef()

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let width = canvas.width
    let height = canvas.height

    const render = () => {
      ctx.clearRect(0, 0, width, height)
      ctx.fillStyle = 'rgba(57, 255, 20, 0.8)'
      
      particlesRef.current.forEach((p, i) => {
        p.vy += 0.5 // gravity
        p.x += p.vx
        p.y += p.vy

        // bounce
        if (p.y > height) {
          p.y = height
          p.vy *= -0.6
          p.vx *= 0.9
        }
        if (p.x < 0 || p.x > width) {
          p.vx *= -1
        }

        ctx.fillRect(p.x, p.y, 4, 4)
      })
      
      particlesRef.current = particlesRef.current.filter(p => p.y < height || Math.abs(p.vy) > 0.1)

      requestRef.current = requestAnimationFrame(render)
    }

    requestRef.current = requestAnimationFrame(render)
    return () => cancelAnimationFrame(requestRef.current)
  }, [])

  const handleClick = (e) => {
    const rect = canvasRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    for(let i = 0; i < 5; i++) {
      particlesRef.current.push({
        x, y,
        vx: (Math.random() - 0.5) * 6,
        vy: (Math.random() - 0.5) * 6 - 2
      })
    }
  }

  return (
    <canvas 
      ref={canvasRef} 
      width={240} 
      height={140} 
      onClick={handleClick}
      style={{ width: '100%', height: '140px', background: '#05050a', cursor: 'pointer' }} 
    />
  )
}

function ColorMixer() {
  const [rgb, setRgb] = useState({ r: 57, g: 255, b: 20 })
  const colorStr = `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`

  return (
    <div style={{ height: '140px', display: 'flex', flexDirection: 'column', background: '#05050a', padding: '16px' }}>
      <div style={{ height: '40px', background: colorStr, marginBottom: '16px', borderRadius: '4px' }} />
      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
        {['r', 'g', 'b'].map(channel => (
          <input 
            key={channel}
            type="range" 
            min="0" 
            max="255" 
            value={rgb[channel]} 
            onChange={(e) => setRgb(prev => ({ ...prev, [channel]: e.target.value }))}
            style={{ width: '100%' }}
          />
        ))}
      </div>
    </div>
  )
}

function WaveGenerator() {
  const canvasRef = useRef(null)
  const requestRef = useRef()
  const offsetRef = useRef(0)
  
  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let width = canvas.width
    let height = canvas.height

    const render = () => {
      ctx.clearRect(0, 0, width, height)
      ctx.strokeStyle = '#e94560'
      ctx.lineWidth = 2
      ctx.beginPath()
      
      for(let x = 0; x < width; x++) {
        const y = height/2 + Math.sin(x * 0.05 + offsetRef.current) * (height/3)
        if (x === 0) ctx.moveTo(x, y)
        else ctx.lineTo(x, y)
      }
      ctx.stroke()
      
      offsetRef.current += 0.1
      requestRef.current = requestAnimationFrame(render)
    }

    requestRef.current = requestAnimationFrame(render)
    return () => cancelAnimationFrame(requestRef.current)
  }, [])

  return (
    <canvas 
      ref={canvasRef} 
      width={240} 
      height={140} 
      style={{ width: '100%', height: '140px', background: '#05050a' }} 
    />
  )
}

function PixelPainter() {
  const [grid, setGrid] = useState(Array(8*8).fill(false))
  
  const toggle = (i) => {
    const newGrid = [...grid]
    newGrid[i] = !newGrid[i]
    setGrid(newGrid)
  }

  return (
    <div style={{ height: '140px', background: '#05050a', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(8, 1fr)', gap: '1px', background: '#333', padding: '1px' }}>
        {grid.map((active, i) => (
          <div 
            key={i} 
            onClick={() => toggle(i)}
            style={{ width: '12px', height: '12px', background: active ? '#00f5d4' : '#000', cursor: 'pointer' }}
          />
        ))}
      </div>
    </div>
  )
}

export default function Lab() {
  useEffect(() => {
    document.title = 'PixelForge Studios | Lab'
  }, [])

  const experiments = [
    { id: 1, title: 'Particle Gravity', tag: 'PHYSICS', desc: 'Click to spawn particles that fall with simulated gravity.', Component: ParticleGravity },
    { id: 2, title: 'Color Mixer', tag: 'VISUAL', desc: 'Blend RGB channels with sliders.', Component: ColorMixer },
    { id: 3, title: 'Wave Generator', tag: 'AUDIO', desc: 'Visualize different oscillator waveforms.', Component: WaveGenerator },
    { id: 4, title: 'Pixel Painter', tag: 'CREATIVE', desc: 'A tiny 8x8 pixel art canvas.', Component: PixelPainter },
  ]

  return (
    <div className="lab-page">
      <div className="lab-container">
        <ScrollReveal>
          <div className="lab-header">
            <h1 className="lab-title">LAB.EXE</h1>
            <p className="lab-subtitle">// experimental interactive toys</p>
          </div>
        </ScrollReveal>

        <div className="lab-grid">
          {experiments.map((exp, index) => (
            <ScrollReveal key={exp.id} delay={index * 100}>
              <div className="lab-card">
                <div className="lab-card-preview">
                  <exp.Component />
                </div>
                <div className="lab-card-body">
                  <div className="lab-card-tag">{exp.tag}</div>
                  <div className="lab-card-title">{exp.title}</div>
                  <div className="lab-card-desc">{exp.desc}</div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </div>
  )
}

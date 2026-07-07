import { useState } from 'react'

const COLORS = [
  { name: 'magenta', glow: '#e94560' },
  { name: 'teal', glow: '#00f5d4' },
  { name: 'orange', glow: '#ff6b35' },
]

export default function LavaLamp({ top, left }) {
  const [colorIndex, setColorIndex] = useState(0)
  const activeColor = COLORS[colorIndex]

  function handleClick(e) {
    e.stopPropagation()
    setColorIndex(prev => (prev + 1) % COLORS.length)
  }

  return (
    <div
      className='scene-object'
      style={{
        position: 'absolute',
        top: `${top}px`,
        left: `${left}px`,
        cursor: 'pointer',
      }}
      onClick={handleClick}
      role='button'
      aria-label='Toggle lava lamp color'
    >
      <div className='lava-lamp-wrap'>
        <div className='lava-lamp-cap' />
        <div
          className='lava-lamp-glass'
          style={{
            color: activeColor.glow,
            boxShadow: `inset 0 0 12px ${activeColor.glow}`,
            backgroundColor: 'rgba(10, 10, 20, 0.65)',
          }}
        >
          <div className='lava-bubble lava-bubble-1' style={{ backgroundColor: 'currentColor' }} />
          <div className='lava-bubble lava-bubble-2' style={{ backgroundColor: 'currentColor' }} />
          <div className='lava-bubble lava-bubble-3' style={{ backgroundColor: 'currentColor' }} />
        </div>
        <div className='lava-lamp-base' />
      </div>
    </div>
  )
}

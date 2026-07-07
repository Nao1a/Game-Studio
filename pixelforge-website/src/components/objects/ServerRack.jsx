import KernelCat from './KernelCat'
import '../../styles/sprites.css'

export default function ServerRack({ top, left, onClick }) {
  const units = [0, 1, 2, 3, 4]

  return (
    <div
      className='server-rack-group'
      style={{
        position: 'absolute',
        top: `${top}px`,
        left: `${left}px`,
      }}
    >
      {/* Cat sits on top of the rack */}
      <div className='server-rack-cat'>
        <KernelCat />
      </div>

      <div
        className='scene-object server-rack'
        onClick={onClick}
        role='button'
        aria-label='View server status'
      >
        <div className='server-rack-cap' />

        <div className='server-rack-frame'>
          <div className='server-rack-label scene-text'>SRV-01</div>

          {units.map(i => (
            <div key={i} className='server-rack-unit'>
              <div
                className='anim-led server-rack-led'
                style={{
                  backgroundColor: i % 2 === 0 ? '#39ff14' : '#e94560',
                  color: i % 2 === 0 ? '#39ff14' : '#e94560',
                  animationDelay: `${i * 0.35}s`,
                }}
              />
              <div className='server-rack-vents'>
                {[0, 1, 2].map(v => (
                  <div key={v} className='server-rack-vent' />
                ))}
              </div>
              {i === 2 && <div className='anim-spin server-rack-fan' />}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

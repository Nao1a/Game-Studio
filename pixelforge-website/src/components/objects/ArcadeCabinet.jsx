export default function ArcadeCabinet({ top, left, onClick }) {
  return (
    <div
      className='scene-object'
      style={{
        position: 'absolute',
        top: `${top}px`,
        left: `${left}px`,
      }}
      onClick={onClick}
      role='button'
      aria-label='Play Arcade Machine'
    >
      <div className='arcade-wrap'>
        <div className='arcade-marquee marquee-glow scene-text'>FORGE ARCADE</div>
        
        <div className='arcade-screen-frame'>
          <div className='arcade-screen'>
            <div className='arcade-starfield' />
            <div className='arcade-sprite-demo scene-text'>
              PONG<br />
              .EXE<br />
              <span className='anim-blink' style={{ color: 'var(--color-green)' }}>START</span>
            </div>
          </div>
        </div>

        <div className='arcade-controls-panel'>
          <div className='arcade-joystick' />
          <div className='arcade-buttons'>
            <div className='arcade-btn' />
            <div className='arcade-btn' />
          </div>
        </div>

        <div className='arcade-bottom'>
          <div className='arcade-coin-door'>
            <div className='arcade-coin-entry'>
              <div className='arcade-coin-light' />
            </div>
            <div className='arcade-coin-entry'>
              <div className='arcade-coin-light' />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

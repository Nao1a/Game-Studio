export default function Monitor({ top, left, onClick, isSecondary = false }) {
  return (
    <div
      className='scene-object pixel-panel'
      style={{
        position: 'absolute',
        top: `${top}px`,
        left: `${left}px`,
        width: '180px',
        border: 'none',
      }}
      onClick={onClick}
      role='button'
      aria-label={isSecondary ? 'View work-in-progress game' : 'View portfolio'}
    >
      <div style={{
        width: '180px',
        height: '130px',
        backgroundColor: '#2a2a3e',
        border: 'none',
        borderRadius: '4px',
        padding: '8px',
      }}>
        <div
          className='anim-flicker'
          style={{
            width: '100%',
            height: '100%',
            backgroundColor: isSecondary ? '#0d1b2a' : '#0a0a1a',
            display: 'flex',
            flexDirection: 'column',
            padding: '8px',
            gap: '5px',
          }}
        >
          {isSecondary ? (
            <>
              <div className='scene-text' style={{ color: '#39ff14', fontSize: '10px' }}>
                GAME BUILD v0.3.1
              </div>
              <div style={{ width: '85%', height: '36px', backgroundColor: '#1a3a2a', marginTop: '4px' }} />
              <div className='scene-text' style={{ color: '#ff6b35', fontSize: '9px' }}>
                [=====&gt;    ] 60%
              </div>
            </>
          ) : (
            <>
              {['PIXELFORGE.exe', '> loading assets...', '> ready'].map((line, i) => (
                <div key={i} className='scene-text' style={{ color: '#39ff14', fontSize: '9px', lineHeight: 1.6 }}>
                  {line}
                </div>
              ))}
            </>
          )}
        </div>
      </div>

      <div style={{ width: '20px', height: '20px', backgroundColor: '#3a3a5e', margin: '0 auto' }} />
      <div style={{ width: '60px', height: '6px', backgroundColor: '#3a3a5e', margin: '0 auto' }} />
    </div>
  )
}

export default function GameController({ top, left, onClick }) {
  return (
    <div
      className='scene-object'
      style={{
        position: 'absolute',
        top: `${top}px`,
        left: `${left}px`,
        width: '70px',
        height: '40px',
        backgroundColor: '#2a2a3e',
        border: '3px solid #1a1a2e',
        borderRadius: '20px',
      }}
      onClick={onClick}
      role='button'
      aria-label='Pick up game controller'
    >
      <div style={{
        position: 'absolute',
        left: '10px',
        top: '12px',
        width: '16px',
        height: '16px',
        backgroundColor: '#3a3a5e',
        borderRadius: '50%',
      }} />
      <div style={{
        position: 'absolute',
        right: '10px',
        top: '8px',
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '3px',
      }}>
        {['#e94560', '#39ff14', '#00f5d4', '#ff6b35'].map((color, i) => (
          <div key={i} style={{
            width: '8px',
            height: '8px',
            backgroundColor: color,
            borderRadius: '50%',
          }} />
        ))}
      </div>
    </div>
  )
}

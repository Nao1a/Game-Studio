export default function StickyNote({ top, left, color, text, teamMember, onClick }) {
  return (
    <div
      className='scene-object'
      style={{
        position: 'absolute',
        top: `${top}px`,
        left: `${left}px`,
        width: '120px',
        minHeight: '90px',
        backgroundColor: color,
        border: '2px solid rgba(0,0,0,0.25)',
        padding: '10px',
        transform: 'rotate(-3deg)',
        boxShadow: '3px 3px 0 rgba(0,0,0,0.35)',
      }}
      onClick={onClick}
      role='button'
      aria-label={`Sticky note: ${text}`}
    >
      <div className='scene-text' style={{
        fontSize: '9px',
        color: '#1a1020',
        lineHeight: 1.7,
        fontWeight: 'bold',
      }}>
        {text}
      </div>
      <div className='scene-text' style={{
        fontSize: '8px',
        color: 'rgba(0,0,0,0.55)',
        marginTop: '10px',
      }}>
        — {teamMember}
      </div>
    </div>
  )
}

export default function Whiteboard({ top, left, onClick }) {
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
      aria-label='View whiteboard roadmap'
    >
      <div className='whiteboard-panel'>
        <div className='whiteboard-title scene-text'>ROADMAP // DEV_BOARD</div>
        <div className='whiteboard-content'>
          <div className='whiteboard-col'>
            <div className='whiteboard-postit' style={{ backgroundColor: '#ffe44d' }} />
            <div className='whiteboard-postit' style={{ backgroundColor: '#ff9de2' }} />
          </div>
          <div className='whiteboard-col'>
            <div className='whiteboard-postit' style={{ backgroundColor: '#00f5d4' }} />
          </div>
          <div className='whiteboard-col'>
            <div className='whiteboard-postit' style={{ backgroundColor: '#ff6b35' }} />
            <div className='whiteboard-postit' style={{ backgroundColor: '#39ff14' }} />
          </div>
        </div>
      </div>
    </div>
  )
}

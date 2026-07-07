export default function Synthesizer({ top, left, onClick }) {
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
      aria-label='Play synthesizer'
    >
      <div className='synth-cabinet'>
        <div className='synth-panel'>
          <div className='synth-dial' />
          <div className='synth-dial' style={{ backgroundColor: 'var(--color-teal)' }} />
          <div className='synth-screen' />
        </div>
        <div className='synth-keys'>
          <div className='synth-key' />
          <div className='synth-key' />
          <div className='synth-key' />
          <div className='synth-key' />
          <div className='synth-key' />
          <div className='synth-key' />
          <div className='synth-key' />
          <div className='synth-key' />
        </div>
      </div>
    </div>
  )
}

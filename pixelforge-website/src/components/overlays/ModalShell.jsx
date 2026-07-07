export default function ModalShell({ title, onClose, children, width = '600px' }) {
  return (
    <div className='modal-panel' style={{ width, maxWidth: '90vw' }}>
      <div className='modal-header'>
        <h2 style={{ fontSize: '12px', color: 'var(--color-green)' }}>{title}</h2>
        <button className='modal-close' onClick={onClose}>[X] CLOSE</button>
      </div>
      {children}
    </div>
  )
}

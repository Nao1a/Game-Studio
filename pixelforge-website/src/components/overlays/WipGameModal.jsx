import ModalShell from './ModalShell'

export default function WipGameModal({ onClose }) {
  return (
    <ModalShell title='WIP BUILD' onClose={onClose} width='480px'>
      <div style={{ fontFamily: 'var(--scene-font)', fontSize: '10px', color: 'var(--color-green)', marginBottom: '16px' }}>
        GAME BUILD v0.3.1
      </div>
      <div style={{
        width: '100%',
        height: '120px',
        backgroundColor: '#0a1a12',
        border: '2px solid #1a3a2a',
        marginBottom: '16px',
        padding: '12px',
      }}>
        <div style={{ fontSize: '7px', color: 'var(--color-muted)', marginBottom: '8px' }}>
          Compiling shaders...
        </div>
        <div style={{ width: '70%', height: '60px', backgroundColor: '#1a3a2a' }} />
      </div>
      <div style={{ fontSize: '8px', color: 'var(--color-orange)' }}>
        [=====&gt;    ] 60% COMPLETE
      </div>
      <div style={{ fontSize: '7px', color: 'var(--color-muted)', marginTop: '12px', lineHeight: 2 }}>
        &gt; 3 known bugs remaining
        <br />
        &gt; ETA: next sprint
      </div>
    </ModalShell>
  )
}

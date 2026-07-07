import ModalShell from './ModalShell'

const ROADMAP_DATA = [
  {
    title: 'BACKLOG',
    color: '#ff6b35',
    items: [
      { id: 1, text: 'Fix multiplayer desync', dev: 'Alex', desc: 'Clients keep running into walls. Defying local laws of physics.' },
      { id: 2, text: 'Coffee-to-Code Pipeline', dev: 'All', desc: 'Optimize direct ingestion of caffeine to automatically refactor JS code.' },
      { id: 3, text: 'VR mode for cat simulator', dev: 'Maya', desc: 'Let players see the world from Kernel\'s perspective. (Low priority but highly requested)' },
    ]
  },
  {
    title: 'IN PROGRESS',
    color: '#ffe44d',
    items: [
      { id: 4, text: 'Room 2 Visual Expansion', dev: 'AI Assistant', desc: 'Populating the empty dev room with nice retro pixel items.' },
      { id: 5, text: 'Arcade cabinet minigame', dev: 'Alex', desc: 'Write a quick Pong game for retro cabinet. Must have sound!' },
      { id: 6, text: 'Sound synthesizer board', dev: 'Maya', desc: 'Hook up basic oscillators. Make it pew pew.' },
    ]
  },
  {
    title: 'COMPLETED',
    color: '#39ff14',
    items: [
      { id: 7, text: 'Sip hot coffee animation', dev: 'Maya', desc: 'Coffee cup now correctly reduces level on click.' },
      { id: 8, text: 'Pet Kernel the cat', dev: 'All', desc: 'Kernel correctly drops bad jokes when petted.' },
      { id: 9, text: 'Setup server rack lights', dev: 'Alex', desc: 'Server room now looks like a sci-fi hacker zone.' },
    ]
  }
]

export default function WhiteboardModal({ onClose }) {
  return (
    <ModalShell title='DEV_BOARD.TXT' onClose={onClose} width='680px'>
      <div style={{ fontSize: '8px', color: 'var(--color-muted)', marginBottom: '20px' }}>
        PROJECT STATUS: PIXELFORGE STUDIO KANBAN BOARD // ACTIVE SPRINT
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
        {ROADMAP_DATA.map(col => (
          <div
            key={col.title}
            style={{
              backgroundColor: '#0c0c16',
              border: `2px solid ${col.color}`,
              borderRadius: '4px',
              padding: '12px',
            }}
          >
            <div
              className='scene-text'
              style={{
                fontSize: '9px',
                color: col.color,
                marginBottom: '16px',
                textAlign: 'center',
                fontWeight: 'bold',
                letterSpacing: '1px'
              }}
            >
              {col.title}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {col.items.map(item => (
                <div
                  key={item.id}
                  style={{
                    backgroundColor: '#16162a',
                    borderLeft: `4px solid ${col.color}`,
                    padding: '8px',
                    borderRadius: '2px',
                  }}
                >
                  <div style={{ fontSize: '8px', color: '#fff', marginBottom: '4px', lineHeight: 1.4 }}>
                    {item.text}
                  </div>
                  <div style={{ fontSize: '7px', color: 'var(--color-muted)', marginBottom: '6px', fontStyle: 'italic' }}>
                    Assignee: {item.dev}
                  </div>
                  <div
                    className='scene-text'
                    style={{
                      fontSize: '7px',
                      color: 'var(--color-text)',
                      lineHeight: 1.5,
                      borderTop: '1px solid #222238',
                      paddingTop: '6px'
                    }}
                  >
                    {item.desc}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </ModalShell>
  )
}

import GameController from '../objects/GameController'
import LavaLamp from '../objects/LavaLamp'
import Synthesizer from '../objects/Synthesizer'
import VendingMachine from '../objects/VendingMachine'
import Whiteboard from '../objects/Whiteboard'
import LoungeArea from '../objects/LoungeArea'
import ArcadeCabinet from '../objects/ArcadeCabinet'

export default function Room2({ onOpenModal, onShowToast }) {
  return (
    <div className='room-2' style={{ '--floor-ratio': '28%' }}>
      <div className='floor' />

      {/* Ceiling lights for Room 2 */}
      <div className='ceiling-light anim-flicker' style={{ left: '600px' }} />
      <div className='ceiling-light anim-flicker' style={{ left: '1000px' }} />

      {/* Retro CRT monitor on wall */}
      <div style={{
        position: 'absolute',
        top: '80px',
        left: '200px',
        width: '400px',
        height: '260px',
        backgroundColor: '#1a1a2e',
        border: '8px solid #2a2a3e',
        boxShadow: '0 8px 16px rgba(0,0,0,0.4)',
      }}>
        <div style={{ width: '100%', height: '100%', backgroundColor: '#0a0a1a', padding: '12px', position: 'relative' }}>
          <div className='scene-text' style={{ color: '#39ff14', fontSize: '10px', marginBottom: '8px' }}>
            DUNGEON.EXE v1.2
          </div>
          <div className='scene-text' style={{ color: 'var(--color-muted)', fontSize: '9px' }}>
            LEVEL 3 // FLOOR 7
          </div>
          <div style={{ marginTop: '12px', display: 'grid', gridTemplateColumns: 'repeat(20, 10px)', gap: '1px' }}>
            {Array.from({ length: 60 }).map((_, i) => (
              <div
                key={i}
                style={{
                  width: '10px',
                  height: '10px',
                  backgroundColor: i % 7 === 0 ? '#3a3a5e' : i % 11 === 0 ? '#e94560' : 'transparent',
                }}
              />
            ))}
          </div>
          {/* Scanning line overlay */}
          <div style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.25) 50%)',
            backgroundSize: '100% 4px',
            pointerEvents: 'none',
          }} />
        </div>
      </div>

      {/* Green Desk Shelf */}
      <div style={{
        position: 'absolute',
        bottom: 'var(--floor-ratio)',
        left: '100px',
        width: '300px',
        height: '80px',
        backgroundColor: '#2d4a3e',
        border: '3px solid #1d3a2e',
        boxShadow: 'inset 0 6px 0 rgba(255,255,255,0.05)',
      }} />

      {/* Objects on Shelf */}
      <LavaLamp top={328} left={120} />

      <GameController
        top={320} left={220}
        onClick={() => onOpenModal('controller')}
      />

      <Synthesizer
        top={356} left={320}
        onClick={() => onOpenModal('synth')}
      />

      {/* Soda Vending Machine */}
      <VendingMachine
        top={300}
        left={500}
        onShowToast={onShowToast}
      />

      {/* Kanban Board on Wall */}
      <Whiteboard
        top={100}
        left={700}
        onClick={() => onOpenModal('whiteboard')}
      />

      {/* Lounge Sofa & Coffee Table Area */}
      <LoungeArea
        top={376}
        left={790}
      />

      {/* Retro Arcade Machine */}
      <ArcadeCabinet
        top={288}
        left={1050}
        onClick={() => onOpenModal('arcade')}
      />

      {/* Floor Wood Planks */}
      {[0, 1].map(i => (
        <div
          key={i}
          style={{
            position: 'absolute',
            bottom: 'var(--floor-ratio)',
            right: `${20 + i * 40}px`,
            width: '50px',
            height: `${10 + i * 2}px`,
            backgroundColor: '#8B4513',
            border: '2px solid #5C2D0E',
            transform: `rotate(${i * 3}deg)`,
            zIndex: 1,
          }}
        />
      ))}
    </div>
  )
}

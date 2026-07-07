import ModalShell from './ModalShell'

const GAMES = [
  { title: 'DUNGEON.EXE', year: '2023', genre: 'Roguelike', color: '#e94560' },
  { title: 'VOID RACER', year: '2023', genre: 'Racing', color: '#00f5d4' },
  { title: 'PIXEL QUEST', year: '2022', genre: 'Platformer', color: '#39ff14' },
  { title: 'GRID WARS', year: '2022', genre: 'Strategy', color: '#ff6b35' },
]

export default function PortfolioModal({ onClose }) {
  return (
    <ModalShell title='GAMES.EXE' onClose={onClose}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
        {GAMES.map(game => (
          <div
            key={game.title}
            className='game-card'
            style={{ '--color-card-color': game.color }}
          >
            <div style={{ fontSize: '8px', color: game.color, marginBottom: '8px' }}>{game.title}</div>
            <div style={{ fontSize: '7px', color: 'var(--color-muted)' }}>{game.genre} // {game.year}</div>
          </div>
        ))}
      </div>
    </ModalShell>
  )
}

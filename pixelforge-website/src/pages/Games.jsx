import { Link } from 'react-router-dom'

const GAMES = [
  { id: 1, title: 'DUNGEON.EXE', year: '2023', genre: 'Roguelike', desc: 'Descend into the infinite dungeon.', color: '#e94560' },
  { id: 2, title: 'VOID RACER', year: '2023', genre: 'Racing', desc: 'Race through the void at light speed.', color: '#00f5d4' },
  { id: 3, title: 'PIXEL QUEST', year: '2022', genre: 'Platformer', desc: 'Classic platforming adventure.', color: '#39ff14' },
  { id: 4, title: 'GRID WARS', year: '2022', genre: 'Strategy', desc: 'Turn-based tactical combat.', color: '#ff6b35' },
]

export default function Games() {
  return (
    <div style={{ minHeight: '100vh', padding: '60px 40px', backgroundColor: 'var(--color-bg)' }}>
      <Link to='/' style={{ color: 'var(--color-accent)', fontSize: '8px', textDecoration: 'none' }}>
        ← BACK TO STUDIO
      </Link>

      <h1 style={{ fontSize: '18px', color: 'var(--color-green)', marginTop: '40px', marginBottom: '8px' }}>
        GAMES.EXE
      </h1>
      <p style={{ fontSize: '8px', color: 'var(--color-muted)', marginBottom: '48px' }}>
        // {GAMES.length} titles shipped
      </p>

      <div className='games-grid'>
        {GAMES.map(game => (
          <div
            key={game.id}
            className='game-card'
            style={{ '--color-card-color': game.color }}
          >
            <div style={{ fontSize: '10px', color: game.color, marginBottom: '12px' }}>{game.title}</div>
            <div style={{ fontSize: '7px', color: 'var(--color-muted)', marginBottom: '12px' }}>
              {game.genre} // {game.year}
            </div>
            <div style={{ fontSize: '7px', color: 'var(--color-text)', lineHeight: 2 }}>{game.desc}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

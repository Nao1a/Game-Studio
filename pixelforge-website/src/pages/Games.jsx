import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import ScrollReveal from '../components/ui/ScrollReveal'

const GAMES = [
  { id: 1, title: 'DUNGEON.EXE', year: '2023', genre: 'Roguelike', desc: 'Descend into the infinite dungeon. Procedurally generated floors, permadeath, and loot that actually matters. Every run tells a different story.', color: '#e94560', status: 'released', cover: '/covers/dungeon-exe.jpg' },
  { id: 2, title: 'VOID RACER', year: '2023', genre: 'Racing', desc: 'Race through the void at light speed. Neon-lit tracks twist through space as you dodge obstacles and chase impossible lap times.', color: '#00f5d4', status: 'released', cover: '/covers/void-racer.jpg' },
  { id: 3, title: 'PIXEL QUEST', year: '2024', genre: 'Platformer', desc: 'Classic platforming with modern mechanics. Wall-jumps, double-dashes, and hand-crafted levels that reward exploration and mastery.', color: '#39ff14', status: 'dev', cover: '/covers/pixel-quest.jpg' },
  { id: 4, title: 'GRID WARS', year: '2025', genre: 'Strategy', desc: 'Turn-based tactical combat on procedural battlefields. Command pixel armies, capture territory, and outsmart the AI general.', color: '#ff6b35', status: 'soon', cover: '/covers/grid-wars.jpg' },
]

export default function Games() {
  useEffect(() => {
    document.title = 'PixelForge Studios | Games'
  }, [])

  return (
    <div className="games-page">
      <div className="games-header">
        <h1 className="games-title">GAMES.EXE</h1>
        <p className="games-subtitle">// {GAMES.length} titles shipped</p>
      </div>

      <div className="games-grid-enhanced">
        {GAMES.map((game, index) => (
          <ScrollReveal key={game.id} delay={index * 100}>
            <div
              className="game-card-enhanced"
              style={{ '--game-color': game.color }}
            >
              <div className="game-card-cover">
                <img src={game.cover} alt={`${game.title} cover art`} />
                <span className={`game-status game-status--${game.status}`}>
                  {game.status === 'released' ? 'RELEASED' : game.status === 'dev' ? 'IN DEV' : 'COMING SOON'}
                </span>
              </div>
              <div className="game-card-body">
                <div className="game-card-title">{game.title}</div>
                <div className="game-card-meta">
                  {game.genre} // {game.year}
                </div>
                <div className="game-card-desc">{game.desc}</div>
                {(game.status === 'released') && (
                  <div className="game-card-actions">
                    <button className="btn btn-primary" style={{ padding: '8px 16px', fontSize: '10px' }}>PLAY DEMO</button>
                  </div>
                )}
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </div>
  )
}

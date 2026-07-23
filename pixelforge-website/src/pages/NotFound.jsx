import { useEffect, useState, useCallback } from 'react'
import { Link } from 'react-router-dom'

// 0 = path, 1 = wall
const MAZE = [
  [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
  [1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 1],
  [1, 0, 1, 0, 1, 0, 1, 1, 1, 1, 0, 1],
  [1, 0, 1, 0, 0, 0, 0, 0, 0, 1, 0, 1],
  [1, 0, 1, 1, 1, 1, 1, 1, 0, 1, 0, 1],
  [1, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1],
  [1, 1, 1, 1, 1, 1, 0, 1, 1, 1, 0, 1],
  [1, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 1],
  [1, 0, 1, 1, 0, 1, 1, 1, 0, 1, 0, 1],
  [1, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1],
  [1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 0, 1],
  [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
]

export default function NotFound() {
  const [pos, setPos] = useState({ x: 1, y: 1 })
  const [escaped, setEscaped] = useState(false)
  const exitPos = { x: 10, y: 10 }

  useEffect(() => {
    document.title = 'PixelForge Studios | 404'
  }, [])

  const handleKeyDown = useCallback((e) => {
    if (escaped) return
    
    setPos(prev => {
      let newX = prev.x
      let newY = prev.y

      switch(e.key) {
        case 'ArrowUp': newY -= 1; break;
        case 'ArrowDown': newY += 1; break;
        case 'ArrowLeft': newX -= 1; break;
        case 'ArrowRight': newX += 1; break;
        default: return prev;
      }

      if (MAZE[newY] && MAZE[newY][newX] === 0) {
        if (newX === exitPos.x && newY === exitPos.y) {
          setEscaped(true)
        }
        return { x: newX, y: newY }
      }
      return prev
    })
  }, [escaped, exitPos.x, exitPos.y])

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [handleKeyDown])

  return (
    <div className="not-found-page">
      <div style={{ textAlign: 'center' }}>
        <h1 className="not-found-title">ERROR 404</h1>
        <p className="not-found-subtitle">This room doesn't exist. Find the exit to escape.</p>
        
        <div className="not-found-game" style={{ display: 'inline-block', background: '#000', border: '2px solid #333', padding: '12px' }}>
          {escaped ? (
            <div style={{ width: 12 * 24, height: 12 * 24, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: '#111' }}>
              <div style={{ color: '#00f5d4', fontSize: '24px', marginBottom: '24px', textShadow: '0 0 10px #00f5d4' }}>ESCAPED!</div>
              <Link to="/" className="btn btn-primary">RETURN TO STUDIO</Link>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: `repeat(12, 24px)`, gridTemplateRows: `repeat(12, 24px)` }}>
              {MAZE.map((row, y) => 
                row.map((cell, x) => {
                  let isPlayer = x === pos.x && y === pos.y
                  let isExit = x === exitPos.x && y === exitPos.y
                  let bg = cell === 1 ? '#222' : '#0a0a0a'
                  
                  if (isPlayer) bg = '#39ff14'
                  if (isExit) bg = '#ff69b4'
                  
                  return (
                    <div 
                      key={`${x}-${y}`} 
                      style={{ 
                        width: '24px', 
                        height: '24px', 
                        backgroundColor: bg,
                        boxShadow: isPlayer ? '0 0 10px #39ff14' : isExit ? '0 0 15px #ff69b4' : 'none'
                      }} 
                    />
                  )
                })
              )}
            </div>
          )}
        </div>
        
        <div className="not-found-instructions">ARROW KEYS TO MOVE // FIND THE EXIT</div>
        <div style={{ marginTop: '24px' }}>
          <Link to="/" style={{ color: 'var(--color-muted)', fontSize: '12px' }}>or just go home →</Link>
        </div>
      </div>
    </div>
  )
}

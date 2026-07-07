import { useState, useEffect, useCallback } from 'react'
import ModalShell from './ModalShell'

const GRID = 16
const CELL = 14
const TICK = 140

const DIR = {
  ArrowUp: { x: 0, y: -1 },
  ArrowDown: { x: 0, y: 1 },
  ArrowLeft: { x: -1, y: 0 },
  ArrowRight: { x: 1, y: 0 },
}

function randomFood(snake) {
  let pos
  do {
    pos = { x: Math.floor(Math.random() * GRID), y: Math.floor(Math.random() * GRID) }
  } while (snake.some(s => s.x === pos.x && s.y === pos.y))
  return pos
}

export default function MiniGameModal({ onClose }) {
  const [snake, setSnake] = useState([{ x: 8, y: 8 }])
  const [dir, setDir] = useState({ x: 1, y: 0 })
  const [food, setFood] = useState({ x: 4, y: 4 })
  const [score, setScore] = useState(0)
  const [gameOver, setGameOver] = useState(false)

  const reset = useCallback(() => {
    const start = [{ x: 8, y: 8 }]
    setSnake(start)
    setDir({ x: 1, y: 0 })
    setFood(randomFood(start))
    setScore(0)
    setGameOver(false)
  }, [])

  useEffect(() => {
    function onKey(e) {
      if (!DIR[e.key]) return
      e.preventDefault()
      const next = DIR[e.key]
      setDir(prev => {
        if (prev.x + next.x === 0 && prev.y + next.y === 0) return prev
        return next
      })
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    if (gameOver) return

    const interval = setInterval(() => {
      setSnake(prev => {
        const head = { x: prev[0].x + dir.x, y: prev[0].y + dir.y }

        if (head.x < 0 || head.x >= GRID || head.y < 0 || head.y >= GRID) {
          setGameOver(true)
          return prev
        }
        if (prev.some(s => s.x === head.x && s.y === head.y)) {
          setGameOver(true)
          return prev
        }

        const next = [head, ...prev]
        if (head.x === food.x && head.y === food.y) {
          setScore(s => s + 1)
          setFood(randomFood(next))
          return next
        }
        next.pop()
        return next
      })
    }, TICK)

    return () => clearInterval(interval)
  }, [dir, food, gameOver])

  return (
    <ModalShell title='SNAKE.EXE' onClose={onClose} width='300px'>
      <div style={{ fontSize: '7px', color: 'var(--color-muted)', marginBottom: '12px' }}>
        ARROW KEYS TO PLAY // SCORE: {score}
      </div>

      <div style={{
        width: GRID * CELL,
        height: GRID * CELL,
        backgroundColor: '#0a0a1a',
        border: '2px solid var(--color-green)',
        position: 'relative',
        margin: '0 auto',
      }}>
        {snake.map((seg, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: seg.x * CELL,
              top: seg.y * CELL,
              width: CELL - 1,
              height: CELL - 1,
              backgroundColor: i === 0 ? '#39ff14' : '#1a6b12',
            }}
          />
        ))}
        <div style={{
          position: 'absolute',
          left: food.x * CELL,
          top: food.y * CELL,
          width: CELL - 1,
          height: CELL - 1,
          backgroundColor: '#e94560',
        }} />
      </div>

      {gameOver && (
        <div style={{ textAlign: 'center', marginTop: '16px' }}>
          <div style={{ fontSize: '8px', color: 'var(--color-accent)', marginBottom: '12px' }}>
            GAME OVER
          </div>
          <button className='modal-close' onClick={reset}>RETRY</button>
        </div>
      )}
    </ModalShell>
  )
}

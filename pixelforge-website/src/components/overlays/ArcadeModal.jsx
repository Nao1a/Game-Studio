import { useState, useEffect, useRef } from 'react'
import ModalShell from './ModalShell'

const WIDTH = 400
const HEIGHT = 260
const PADDLE_HEIGHT = 50
const PADDLE_WIDTH = 10
const BALL_SIZE = 10
const WIN_SCORE = 5

export default function ArcadeModal({ onClose }) {
  const [playerScore, setPlayerScore] = useState(0)
  const [aiScore, setAiScore] = useState(0)
  const [gameState, setGameState] = useState('start') // 'start', 'playing', 'gameover'
  const [winner, setWinner] = useState(null) // 'player' or 'ai'

  const playerY = useRef((HEIGHT - PADDLE_HEIGHT) / 2)
  const aiY = useRef((HEIGHT - PADDLE_HEIGHT) / 2)
  const ballPos = useRef({ x: WIDTH / 2, y: HEIGHT / 2 })
  const ballVel = useRef({ x: 3, y: 1.5 })

  const keysPressed = useRef({})
  const containerRef = useRef(null)
  const audioCtxRef = useRef(null)

  // Lazy AudioContext
  function playBeep(type) {
    try {
      if (!audioCtxRef.current) {
        audioCtxRef.current = new (window.AudioContext || window.webkitAudioContext)()
      }
      const ctx = audioCtxRef.current
      if (ctx.state === 'suspended') ctx.resume()

      const now = ctx.currentTime
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()

      if (type === 'bounce') {
        osc.type = 'sine'
        osc.frequency.setValueAtTime(330, now)
        gain.gain.setValueAtTime(0.08, now)
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08)
        osc.connect(gain)
        gain.connect(ctx.destination)
        osc.start(now)
        osc.stop(now + 0.09)
      } else if (type === 'paddle') {
        osc.type = 'square'
        osc.frequency.setValueAtTime(440, now)
        gain.gain.setValueAtTime(0.06, now)
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1)
        osc.connect(gain)
        gain.connect(ctx.destination)
        osc.start(now)
        osc.stop(now + 0.11)
      } else if (type === 'score') {
        osc.type = 'square'
        osc.frequency.setValueAtTime(600, now)
        osc.frequency.setValueAtTime(900, now + 0.08)
        gain.gain.setValueAtTime(0.1, now)
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22)
        osc.connect(gain)
        gain.connect(ctx.destination)
        osc.start(now)
        osc.stop(now + 0.24)
      } else if (type === 'fail') {
        osc.type = 'sawtooth'
        osc.frequency.setValueAtTime(220, now)
        osc.frequency.exponentialRampToValueAtTime(80, now + 0.3)
        gain.gain.setValueAtTime(0.12, now)
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3)
        osc.connect(gain)
        gain.connect(ctx.destination)
        osc.start(now)
        osc.stop(now + 0.31)
      }
    } catch (e) {
      console.warn('Audio bounce play failed', e)
    }
  }

  // Keyboard handlers
  useEffect(() => {
    function handleKeyDown(e) {
      keysPressed.current[e.key] = true
      if (['ArrowUp', 'ArrowDown', 'w', 's', ' '].includes(e.key)) {
        e.preventDefault()
      }
    }
    function handleKeyUp(e) {
      keysPressed.current[e.key] = false
    }

    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('keyup', handleKeyUp)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('keyup', handleKeyUp)
    }
  }, [])

  // Mouse/Touch tracking for paddle
  const handleMouseMove = (e) => {
    if (gameState !== 'playing' || !containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    const relativeY = e.clientY - rect.top
    playerY.current = Math.max(0, Math.min(HEIGHT - PADDLE_HEIGHT, relativeY - PADDLE_HEIGHT / 2))
  }

  const startGame = () => {
    setPlayerScore(0)
    setAiScore(0)
    setWinner(null)
    setGameState('playing')
    resetBall(1)
  }

  const resetBall = (direction) => {
    ballPos.current = { x: WIDTH / 2, y: HEIGHT / 2 }
    ballVel.current = {
      x: direction * (Math.random() * 1.5 + 2.5),
      y: (Math.random() * 2 - 1) * 2,
    }
  }

  // Game Loop
  useEffect(() => {
    if (gameState !== 'playing') return

    let animationId
    const step = () => {
      // 1. Move Player Paddle (Keyboard backup)
      const speed = 5
      if (keysPressed.current['ArrowUp'] || keysPressed.current['w']) {
        playerY.current = Math.max(0, playerY.current - speed)
      }
      if (keysPressed.current['ArrowDown'] || keysPressed.current['s']) {
        playerY.current = Math.min(HEIGHT - PADDLE_HEIGHT, playerY.current + speed)
      }

      // 2. Move AI Paddle (smarter tracking)
      const aiSpeed = 3.6
      const aiCenter = aiY.current + PADDLE_HEIGHT / 2
      const ballCenter = ballPos.current.y
      if (ballCenter < aiCenter - 10) {
        aiY.current = Math.max(0, aiY.current - aiSpeed)
      } else if (ballCenter > aiCenter + 10) {
        aiY.current = Math.min(HEIGHT - PADDLE_HEIGHT, aiY.current + aiSpeed)
      }

      // 3. Move Ball
      ballPos.current.x += ballVel.current.x
      ballPos.current.y += ballVel.current.y

      // 4. Wall Bounce (Top / Bottom)
      if (ballPos.current.y <= 0) {
        ballPos.current.y = 0
        ballVel.current.y *= -1
        playBeep('bounce')
      } else if (ballPos.current.y >= HEIGHT - BALL_SIZE) {
        ballPos.current.y = HEIGHT - BALL_SIZE
        ballVel.current.y *= -1
        playBeep('bounce')
      }

      // 5. Paddle Collisions
      // Player Paddle (Left side)
      if (
        ballPos.current.x <= PADDLE_WIDTH + 8 &&
        ballPos.current.x >= PADDLE_WIDTH &&
        ballPos.current.y + BALL_SIZE >= playerY.current &&
        ballPos.current.y <= playerY.current + PADDLE_HEIGHT
      ) {
        // Reverse direction & speed up slightly
        ballVel.current.x = Math.abs(ballVel.current.x) + 0.25
        // Add angles depending on hit spot
        const hitSpot = (ballPos.current.y + BALL_SIZE / 2 - (playerY.current + PADDLE_HEIGHT / 2)) / (PADDLE_HEIGHT / 2)
        ballVel.current.y = hitSpot * 3
        playBeep('paddle')
      }

      // AI Paddle (Right side)
      const aiPaddleX = WIDTH - PADDLE_WIDTH - BALL_SIZE
      if (
        ballPos.current.x >= aiPaddleX - 4 &&
        ballPos.current.x <= aiPaddleX &&
        ballPos.current.y + BALL_SIZE >= aiY.current &&
        ballPos.current.y <= aiY.current + PADDLE_HEIGHT
      ) {
        ballVel.current.x = -(Math.abs(ballVel.current.x) + 0.25)
        const hitSpot = (ballPos.current.y + BALL_SIZE / 2 - (aiY.current + PADDLE_HEIGHT / 2)) / (PADDLE_HEIGHT / 2)
        ballVel.current.y = hitSpot * 3
        playBeep('paddle')
      }

      // 6. Score checks
      if (ballPos.current.x < 0) {
        // AI scored
        playBeep('fail')
        setAiScore(prev => {
          const next = prev + 1
          if (next >= WIN_SCORE) {
            setGameState('gameover')
            setWinner('ai')
          } else {
            resetBall(1) // send to player
          }
          return next
        })
      } else if (ballPos.current.x > WIDTH) {
        // Player scored
        playBeep('score')
        setPlayerScore(prev => {
          const next = prev + 1
          if (next >= WIN_SCORE) {
            setGameState('gameover')
            setWinner('player')
          } else {
            resetBall(-1) // send to AI
          }
          return next
        })
      }

      // Force render update by referencing refs on DOM elements
      const ballEl = document.getElementById('pong-ball')
      const playerEl = document.getElementById('player-paddle')
      const aiEl = document.getElementById('ai-paddle')
      if (ballEl) {
        ballEl.style.left = `${ballPos.current.x}px`
        ballEl.style.top = `${ballPos.current.y}px`
      }
      if (playerEl) {
        playerEl.style.top = `${playerY.current}px`
      }
      if (aiEl) {
        aiEl.style.top = `${aiY.current}px`
      }

      if (gameState === 'playing') {
        animationId = requestAnimationFrame(step)
      }
    }

    animationId = requestAnimationFrame(step)
    return () => cancelAnimationFrame(animationId)
  }, [gameState])

  return (
    <ModalShell title='PONG.EXE // ARCADE_CABINET' onClose={onClose} width='440px'>
      <div style={{ fontSize: '7px', color: 'var(--color-muted)', marginBottom: '12px', display: 'flex', justifyContent: 'space-between' }}>
        <span>MOVE MOUSE OVER BOARD OR USE W/S / ARROW KEYS</span>
        <span>FIRST TO 5 WINS</span>
      </div>

      {/* Scores display */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '50px',
          fontFamily: 'var(--pixel-font)',
          fontSize: '16px',
          color: '#fff',
          marginBottom: '12px',
        }}
      >
        <span style={{ color: playerScore >= WIN_SCORE - 1 ? 'var(--color-green)' : '#fff' }}>
          {playerScore}
        </span>
        <span style={{ color: 'var(--color-muted)' }}>:</span>
        <span style={{ color: aiScore >= WIN_SCORE - 1 ? 'var(--color-accent)' : '#fff' }}>
          {aiScore}
        </span>
      </div>

      {/* Pong Board Area */}
      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        style={{
          width: `${WIDTH}px`,
          height: `${HEIGHT}px`,
          backgroundColor: '#050512',
          border: '3px solid var(--color-green)',
          position: 'relative',
          margin: '0 auto',
          overflow: 'hidden',
          cursor: 'none', // hide cursor in board area
        }}
      >
        {gameState === 'playing' ? (
          <>
            {/* Center Net */}
            <div
              style={{
                position: 'absolute',
                left: WIDTH / 2 - 1,
                top: 0,
                bottom: 0,
                borderLeft: '2px dashed rgba(255, 255, 255, 0.15)',
              }}
            />

            {/* Player Paddle */}
            <div
              id='player-paddle'
              style={{
                position: 'absolute',
                left: '6px',
                top: `${playerY.current}px`,
                width: `${PADDLE_WIDTH}px`,
                height: `${PADDLE_HEIGHT}px`,
                backgroundColor: 'var(--color-teal)',
                borderRadius: '2px',
                transition: 'top 0.05s linear',
              }}
            />

            {/* AI Paddle */}
            <div
              id='ai-paddle'
              style={{
                position: 'absolute',
                right: '6px',
                top: `${aiY.current}px`,
                width: `${PADDLE_WIDTH}px`,
                height: `${PADDLE_HEIGHT}px`,
                backgroundColor: 'var(--color-accent)',
                borderRadius: '2px',
                transition: 'top 0.08s linear',
              }}
            />

            {/* Ball */}
            <div
              id='pong-ball'
              style={{
                position: 'absolute',
                left: `${ballPos.current.x}px`,
                top: `${ballPos.current.y}px`,
                width: `${BALL_SIZE}px`,
                height: `${BALL_SIZE}px`,
                backgroundColor: '#fff',
                borderRadius: '50%',
                boxShadow: '0 0 6px #fff',
              }}
            />
          </>
        ) : (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              backgroundColor: 'rgba(5, 5, 18, 0.95)',
              gap: '16px',
            }}
          >
            {gameState === 'start' && (
              <>
                <div style={{ fontSize: '10px', color: 'var(--color-green)', textShadow: '0 0 4px var(--color-green)' }}>
                  PONG CABINET READY
                </div>
                <button className='game-card' onClick={startGame} style={{ fontSize: '8px', padding: '12px 24px', '--color-card-color': 'var(--color-green)' }}>
                  INSERT COIN [START]
                </button>
              </>
            )}

            {gameState === 'gameover' && (
              <>
                <div style={{ fontSize: '12px', color: winner === 'player' ? 'var(--color-green)' : 'var(--color-accent)' }}>
                  {winner === 'player' ? 'YOU WIN!' : 'GAME OVER'}
                </div>
                <div style={{ fontSize: '7px', color: 'var(--color-muted)' }}>
                  FINAL SCORE: {playerScore} - {aiScore}
                </div>
                <button className='game-card' onClick={startGame} style={{ fontSize: '8px', padding: '12px 24px', '--color-card-color': 'var(--color-green)' }}>
                  PLAY AGAIN
                </button>
              </>
            )}
          </div>
        )}
      </div>
    </ModalShell>
  )
}

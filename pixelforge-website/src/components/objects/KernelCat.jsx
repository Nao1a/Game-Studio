import { useState } from 'react'
import '../../styles/sprites.css'

const JOKES = [
  'Why do programmers prefer dark mode? Light attracts bugs.',
  'A SQL query walks into a bar, walks up to two tables and asks: can I join you?',
  'Why do Java developers wear glasses? Because they cannot C#.',
  '99 little bugs in the code... take one down, patch it around... 127 bugs in the code.',
]

export default function KernelCat() {
  const [isAwake, setIsAwake] = useState(false)
  const [joke, setJoke] = useState('')
  const [isStretching, setIsStretching] = useState(false)
  const [useGif, setUseGif] = useState(true)

  function handleClick(e) {
    e.stopPropagation()
    if (!isAwake) {
      setJoke(JOKES[Math.floor(Math.random() * JOKES.length)])
      setIsStretching(true)
      setIsAwake(true)
      setTimeout(() => setIsStretching(false), 650)
    } else {
      setIsAwake(false)
      setJoke('')
    }
  }

  return (
    <div
      className='scene-object kernel-cat'
      onClick={handleClick}
      role='button'
      aria-label='Pet Kernel the cat'
    >
      <div className={`cat-sprite-wrap${!isAwake ? ' sleeping' : ' awake'}${isStretching ? ' stretching' : ''}`}>
        {useGif ? (
          <img
            className='cat-sprite-img pixel-sprite'
            src='/sprites/kernel-cat.gif'
            alt='Kernel the cat'
            draggable={false}
            onError={() => setUseGif(false)}
          />
        ) : (
          <video
            className='cat-sprite-img pixel-sprite'
            src='/sprites/kernel-cat.mp4'
            autoPlay
            loop
            muted
            playsInline
          />
        )}
      </div>

      {joke && <div className='cat-bubble'>{joke}</div>}
    </div>
  )
}

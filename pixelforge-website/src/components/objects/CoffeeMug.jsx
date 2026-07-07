import { useState } from 'react'
import '../../styles/sprites.css'

/* 16×20 pixel mug, each unit = 3px */
const P = 3

function MugPixels({ coffeeLevel = 3 }) {
  const pixels = []

  // Mug outline & body — drawn row by row (y, x, color)
  const mugBody = [
    // handle (right side)
    [2, 11, '#6b2d22'], [3, 11, '#6b2d22'], [4, 11, '#8b3a2f'], [5, 11, '#8b3a2f'],
    [2, 12, '#6b2d22'], [3, 12, '#a04030'], [4, 12, '#a04030'], [5, 12, '#8b3a2f'],
    [3, 13, '#6b2d22'], [4, 13, '#8b3a2f'],
    // mug walls
    [6, 2, '#5c2018'], [6, 3, '#c0392b'], [6, 4, '#c0392b'], [6, 5, '#c0392b'],
    [6, 6, '#c0392b'], [6, 7, '#c0392b'], [6, 8, '#c0392b'], [6, 9, '#5c2018'],
    [7, 1, '#5c2018'], [7, 2, '#d44d3a'], [7, 3, '#d44d3a'], [7, 4, '#d44d3a'],
    [7, 5, '#d44d3a'], [7, 6, '#d44d3a'], [7, 7, '#d44d3a'], [7, 8, '#d44d3a'],
    [7, 9, '#d44d3a'], [7, 10, '#5c2018'],
    [8, 1, '#5c2018'], [8, 2, '#c0392b'], [8, 3, '#c0392b'], [8, 4, '#c0392b'],
    [8, 5, '#c0392b'], [8, 6, '#c0392b'], [8, 7, '#c0392b'], [8, 8, '#c0392b'],
    [8, 9, '#c0392b'], [8, 10, '#5c2018'],
    [9, 1, '#5c2018'], [9, 2, '#a83228'], [9, 3, '#a83228'], [9, 4, '#a83228'],
    [9, 5, '#a83228'], [9, 6, '#a83228'], [9, 7, '#a83228'], [9, 8, '#a83228'],
    [9, 9, '#a83228'], [9, 10, '#5c2018'],
    [10, 2, '#5c2018'], [10, 3, '#8b2820'], [10, 4, '#8b2820'], [10, 5, '#8b2820'],
    [10, 6, '#8b2820'], [10, 7, '#8b2820'], [10, 8, '#8b2820'], [10, 9, '#5c2018'],
    // base
    [11, 1, '#5c2018'], [11, 2, '#5c2018'], [11, 3, '#6b2d22'], [11, 4, '#6b2d22'],
    [11, 5, '#6b2d22'], [11, 6, '#6b2d22'], [11, 7, '#6b2d22'], [11, 8, '#6b2d22'],
    [11, 9, '#6b2d22'], [11, 10, '#5c2018'],
    // highlight
    [7, 2, '#e85a4f'], [8, 2, '#e85a4f'],
  ]

  // Coffee surface rows (inside mug)
  const coffeeRows = [
    [6, 3, '#3d1808'], [6, 4, '#4a1f0a'], [6, 5, '#4a1f0a'], [6, 6, '#4a1f0a'],
    [6, 7, '#4a1f0a'], [6, 8, '#3d1808'],
    [7, 3, '#5c2d0e'], [7, 4, '#6b3a12'], [7, 5, '#7a4518'], [7, 6, '#6b3a12'],
    [7, 7, '#5c2d0e'], [7, 8, '#4a1f0a'],
  ]

  const visibleCoffee = coffeeLevel >= 3
    ? coffeeRows
    : coffeeLevel >= 2
      ? coffeeRows.filter(([, x]) => x >= 4)
      : coffeeRows.filter(([, x]) => x >= 6)

  ;[...mugBody, ...visibleCoffee].forEach(([y, x, color], i) => {
    pixels.push(
      <rect key={`${x}-${y}-${i}`} x={x * P} y={y * P} width={P} height={P} fill={color} />
    )
  })

  return (
    <svg
      className='pixel-sprite'
      width={14 * P}
      height={13 * P}
      viewBox={`0 0 ${14 * P} ${13 * P}`}
      aria-hidden='true'
    >
      {pixels}
    </svg>
  )
}

export default function CoffeeMug({ top, left, onSip }) {
  const [sipped, setSipped] = useState(false)
  const [coffeeLevel, setCoffeeLevel] = useState(3)

  function handleClick() {
    setSipped(true)
    setCoffeeLevel(l => Math.max(1, l - 1))
    onSip?.()
    setTimeout(() => {
      setSipped(false)
      setCoffeeLevel(3)
    }, 2000)
  }

  return (
    <div
      className='scene-object'
      style={{ position: 'absolute', top: `${top}px`, left: `${left}px` }}
      onClick={handleClick}
      role='button'
      aria-label='Sip the coffee'
    >
      {!sipped && (
        <>
          <div className='coffee-steam coffee-steam-1' />
          <div className='coffee-steam coffee-steam-2' />
          <div className='coffee-steam coffee-steam-3' />
        </>
      )}

      <div className={`coffee-mug-wrap${sipped ? ' sipping' : ''}`}>
        <MugPixels coffeeLevel={coffeeLevel} />
      </div>
    </div>
  )
}

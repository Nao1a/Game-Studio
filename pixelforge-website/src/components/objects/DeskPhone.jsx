export default function DeskPhone({ top, left, onClick }) {
  const P = 3

  function px(x, y, color, key) {
    return <rect key={key} x={x * P} y={y * P} width={P} height={P} fill={color} />
  }

  const pixels = [
    // handset resting on cradle
    [0, 3, '#4a4a62'], [0, 4, '#5a5a72'], [0, 5, '#5a5a72'], [0, 6, '#5a5a72'], [0, 7, '#4a4a62'],
    [1, 2, '#3a3a52'], [1, 3, '#6b6b82'], [1, 4, '#7a7a92'], [1, 5, '#7a7a92'], [1, 6, '#6b6b82'], [1, 7, '#3a3a52'],
    [2, 3, '#4a4a62'], [2, 4, '#5a5a72'], [2, 5, '#5a5a72'], [2, 6, '#5a5a72'], [2, 7, '#4a4a62'],
    // earpiece mic dots
    [1, 3, '#2a2a3e'], [1, 6, '#2a2a3e'],
    // base unit
    [3, 1, '#2a2a3e'], [3, 2, '#3a3a52'], [3, 3, '#3a3a52'], [3, 4, '#3a3a52'], [3, 5, '#3a3a52'], [3, 6, '#3a3a52'], [3, 7, '#3a3a52'], [3, 8, '#2a2a3e'],
    [4, 0, '#2a2a3e'], [4, 1, '#4a4a62'], [4, 8, '#4a4a62'], [4, 9, '#2a2a3e'],
    [5, 0, '#2a2a3e'], [5, 9, '#2a2a3e'],
    [6, 0, '#2a2a3e'], [6, 9, '#2a2a3e'],
    [7, 0, '#2a2a3e'], [7, 9, '#2a2a3e'],
    [8, 1, '#2a2a3e'], [8, 8, '#2a2a3e'],
    [9, 2, '#2a2a3e'], [9, 7, '#2a2a3e'],
    // screen
    [4, 3, '#0a1a12'], [4, 4, '#0a1a12'], [4, 5, '#0a1a12'], [4, 6, '#0a1a12'],
    [5, 3, '#0a1a12'], [5, 4, '#39ff14'], [5, 5, '#39ff14'], [5, 6, '#0a1a12'],
    // keypad 4x3
    [6, 2, '#1a1a2e'], [6, 3, '#1a1a2e'], [6, 4, '#1a1a2e'], [6, 5, '#1a1a2e'], [6, 6, '#1a1a2e'], [6, 7, '#1a1a2e'],
    [7, 2, '#1a1a2e'], [7, 3, '#252538'], [7, 4, '#252538'], [7, 5, '#252538'], [7, 6, '#252538'], [7, 7, '#1a1a2e'],
    [8, 2, '#1a1a2e'], [8, 3, '#252538'], [8, 4, '#252538'], [8, 5, '#252538'], [8, 6, '#252538'], [8, 7, '#1a1a2e'],
    [9, 2, '#1a1a2e'], [9, 3, '#252538'], [9, 4, '#252538'], [9, 5, '#252538'], [9, 6, '#252538'], [9, 7, '#1a1a2e'],
    // cord curl
    [10, 4, '#555'], [10, 5, '#666'], [11, 3, '#666'], [11, 6, '#555'],
  ]

  return (
    <div
      className='scene-object'
      style={{ position: 'absolute', top: `${top}px`, left: `${left}px` }}
      onClick={onClick}
      role='button'
      aria-label='Open contact'
    >
      <svg
        className='pixel-sprite'
        width={10 * P}
        height={12 * P}
        viewBox={`0 0 ${10 * P} ${12 * P}`}
        aria-hidden='true'
      >
        {pixels.map(([y, x, color], i) => px(x, y, color, i))}
      </svg>
    </div>
  )
}

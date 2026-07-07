import { useState } from 'react'

const SODA_FLAVORS = [
  'CyberJolt! (+80 productivity, -10 sleep)',
  'ByteBeer (0% Alcohol, 100% C++).',
  'CoffeeCola. Sleep is a legacy feature!',
  'Bug Spray. WARNING: Do not spray near compiler.',
  'NerdFuel. Auto-refactored 5 files.',
]

export default function VendingMachine({ top, left, onShowToast }) {
  const [dispensing, setDispensing] = useState(false)
  const [canColor, setCanColor] = useState('var(--color-accent)')

  function handleDispense(e) {
    e.stopPropagation()
    if (dispensing) return

    setDispensing(true)
    // Randomize dispensed can color for visual variety
    const colors = ['var(--color-accent)', 'var(--color-teal)', 'var(--color-orange)']
    setCanColor(colors[Math.floor(Math.random() * colors.length)])

    setTimeout(() => {
      setDispensing(false)
      const flavor = SODA_FLAVORS[Math.floor(Math.random() * SODA_FLAVORS.length)]
      onShowToast(`*clunk* Dispensed ${flavor}`)
    }, 850)
  }

  return (
    <div
      className='scene-object vending-machine'
      style={{
        position: 'absolute',
        top: `${top}px`,
        left: `${left}px`,
      }}
      onClick={handleDispense}
      role='button'
      aria-label='Dispense a pixel soda'
    >
      <div className='vending-canopy scene-text'>PIXEL SODA</div>
      <div className='vending-body'>
        <div className='vending-display'>
          <div className='vending-row'>
            <div className='vending-item-slot' />
            <div className='vending-item-slot' />
            <div className='vending-item-slot' />
          </div>
          <div className='vending-row'>
            <div className='vending-item-slot' />
            <div className='vending-item-slot' />
            <div className='vending-item-slot' />
          </div>
        </div>
        <div className='vending-controls'>
          <div className='vending-btn' />
          <div className='vending-btn' />
          <div className='vending-btn' />
          <div className='vending-coin-slot' />
        </div>
      </div>
      <div className='vending-tray-outer'>
        <div className='vending-tray'>
          <div
            className={`dispensed-can${dispensing ? ' dispensing' : ''}`}
            style={{ backgroundColor: canColor }}
          />
        </div>
      </div>
    </div>
  )
}

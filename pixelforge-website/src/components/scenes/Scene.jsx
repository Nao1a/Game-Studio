import { useState, useEffect } from 'react'
import Room1 from './Room1'
import Room2 from './Room2'
import Toast from '../ui/Toast'
import PortfolioModal from '../overlays/PortfolioModal'
import WipGameModal from '../overlays/WipGameModal'
import TeamBioModal from '../overlays/TeamBioModal'
import ServerModal from '../overlays/ServerModal'
import { ContactModal } from '../overlays/ContactModal'
import MiniGameModal from '../overlays/MiniGameModal'
import SynthModal from '../overlays/SynthModal'
import WhiteboardModal from '../overlays/WhiteboardModal'
import ArcadeModal from '../overlays/ArcadeModal'
import '../../styles/scenes.css'

const ROOM_WIDTH = 1200
const SCENE_HEIGHT = 640

function useCanPan() {
  const [canPan, setCanPan] = useState(() => window.matchMedia('(min-width: 768px)').matches)

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)')
    const handler = e => setCanPan(e.matches)
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])

  return canPan
}

function useSceneScale() {
  const [scale, setScale] = useState(() => window.innerWidth / ROOM_WIDTH)

  useEffect(() => {
    function update() {
      setScale(window.innerWidth / ROOM_WIDTH)
    }
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  return scale
}

function renderModal(name, onClose) {
  switch (name) {
    case 'portfolio': return <PortfolioModal onClose={onClose} />
    case 'wip-game': return <WipGameModal onClose={onClose} />
    case 'bio-alex':
    case 'bio-maya': return <TeamBioModal member={name} onClose={onClose} />
    case 'server': return <ServerModal onClose={onClose} />
    case 'contact': return <ContactModal onClose={onClose} />
    case 'controller': return <MiniGameModal onClose={onClose} />
    case 'synth': return <SynthModal onClose={onClose} />
    case 'whiteboard': return <WhiteboardModal onClose={onClose} />
    case 'arcade': return <ArcadeModal onClose={onClose} />
    default: return null
  }
}

export default function Scene() {
  const [panned, setPanned] = useState(false)
  const [activeModal, setActiveModal] = useState(null)
  const [toast, setToast] = useState(null)
  const canPan = useCanPan()
  const scale = useSceneScale()

  useEffect(() => {
    function handleScroll() {
      if (!canPan) return

      if (window.scrollY > 300 && !panned) {
        setPanned(true)
      }
      if (window.scrollY < 100 && panned) {
        setPanned(false)
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [panned, canPan])

  function openModal(name) {
    setActiveModal(name)
  }

  function closeModal() {
    setActiveModal(null)
  }

  function showToast(message) {
    setToast(message)
  }

  // One room = full viewport width. Pan slides exactly one room left.
  const scenePan = !canPan
    ? '80px'
    : panned
      ? `-${ROOM_WIDTH}px`
      : '0px'

  return (
    <>
      <div className='scene-wrapper'>
        <div
          className='scene'
          style={{
            '--scene-scale': scale,
            '--scene-height': `${SCENE_HEIGHT}px`,
            '--scene-pan': scenePan,
          }}
        >
          <Room1 onOpenModal={openModal} onShowToast={showToast} />
          <Room2 onOpenModal={openModal} onShowToast={showToast} />
        </div>
      </div>

      {canPan && !panned && (
        <div className='scroll-hint anim-scroll-hint'>
          ▼ SCROLL TO EXPLORE ▼
        </div>
      )}

      {activeModal && (
        <div className='modal-overlay' onClick={closeModal}>
          <div onClick={e => e.stopPropagation()}>
            {renderModal(activeModal, closeModal)}
          </div>
        </div>
      )}

      {toast && (
        <Toast message={toast} onDismiss={() => setToast(null)} />
      )}
    </>
  )
}

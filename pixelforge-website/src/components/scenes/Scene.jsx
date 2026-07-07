import { useState, useEffect } from 'react'
import { useRef } from 'react'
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
  const journeyRef = useRef(null)
  const [progress, setProgress] = useState(0)
  const [activeModal, setActiveModal] = useState(null)
  const [toast, setToast] = useState(null)
  const canPan = useCanPan()
  const scale = useSceneScale()

  useEffect(() => {
    function handleScroll() {
      if (!journeyRef.current) return

      const rect = journeyRef.current.getBoundingClientRect()
      const travel = Math.max(1, rect.height - window.innerHeight)
      const rawProgress = Math.min(1, Math.max(0, (-rect.top) / travel))
      setProgress(rawProgress)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleScroll)
    handleScroll()
    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
    }
  }, [])

  function openModal(name) {
    setActiveModal(name)
  }

  function closeModal() {
    setActiveModal(null)
  }

  function showToast(message) {
    setToast(message)
  }

  const panProgress = canPan ? Math.min(1, Math.max(0, (progress - 0.42) / 0.22)) : 1
  const scenePan = `-${ROOM_WIDTH * panProgress}px`
  const roomOneReveal = Math.min(1, progress / 0.35)
  const roomTwoReveal = Math.min(1, Math.max(0, (progress - 0.42) / 0.35))

  return (
    <section className='scene-journey' ref={journeyRef}>
      <div className='scene-journey-intro'>
        <div className='scene-journey-kicker'>ENTER THE STUDIO</div>
        <div className='scene-journey-title'>Scroll down to drift into Room 1, then keep going to pan into Room 2.</div>
      </div>

      <div className='scene-wrapper'>
        <div
          className='scene'
          style={{
            '--scene-scale': scale,
            '--scene-height': `${SCENE_HEIGHT}px`,
            '--scene-pan': scenePan,
            '--room-one-reveal': roomOneReveal,
            '--room-two-reveal': roomTwoReveal,
          }}
        >
          <div className='scene-room scene-room-one'>
            <Room1 onOpenModal={openModal} onShowToast={showToast} />
          </div>
          <div className='scene-room scene-room-two'>
            <Room2 onOpenModal={openModal} onShowToast={showToast} />
          </div>
        </div>
      </div>

      <div className='scene-journey-footer'>
        <span className='scene-journey-pill'>ROOM 1: STUDIO FLOOR</span>
        <span className='scene-journey-pill'>ROOM 2: DEV LOUNGE</span>
      </div>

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
    </section>
  )
}

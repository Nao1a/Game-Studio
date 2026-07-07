import Monitor from '../objects/Monitor'
import CoffeeMug from '../objects/CoffeeMug'
import StickyNote from '../objects/StickyNote'
import ServerRack from '../objects/ServerRack'
import DeskPhone from '../objects/DeskPhone'
import flowerPotVideo from '../../../flowerpot.mp4'

export default function Room1({ onOpenModal, onShowToast }) {
  return (
    <div className='room-1'>
      <div className='room-wall' />
      <div className='room-ceiling' />
      <div className='room-baseboard' />
      <div className='ceiling-light anim-flicker' />
      <div className='wall-window'>
        <div className='wall-window-glass' />
        <div className='wall-window-frame' />
      </div>
      <div className='wall-poster scene-text'>GAME<br />AWARDS<br />2023</div>

      <div className='floor' />

      <div className='desk-chair' />
      <div className='floor-cable' />
      <div className='floor-plant' aria-hidden='true'>
        <video
          className='floor-plant-video'
          src={flowerPotVideo}
          autoPlay
          loop
          muted
          playsInline
        />
      </div>

      <div className='desk'>
        <div className='desk-surface' />
        <div className='desk-leg desk-leg-left' />
        <div className='desk-leg desk-leg-right' />
      </div>

      <div className='desk-keyboard' />
      <div className='desk-mouse' />

      <Monitor
        top={278} left={330}
        onClick={() => onOpenModal('portfolio')}
      />

      <Monitor
        top={288} left={548}
        isSecondary
        onClick={() => onOpenModal('wip-game')}
      />

      <DeskPhone
        top={388} left={236}
        onClick={() => onOpenModal('contact')}
      />

      <CoffeeMug
        top={392} left={500}
        onSip={() => onShowToast('fueling the grind...')}
      />

      <StickyNote
        top={140} left={80}
        color='#ffe44d'
        text='Fix the pathfinding bug'
        teamMember='Alex Chen'
        onClick={() => onOpenModal('bio-alex')}
      />

      <StickyNote
        top={220} left={80}
        color='#ff9de2'
        text='Ship by Friday!'
        teamMember='Maya Osei'
        onClick={() => onOpenModal('bio-maya')}
      />

      <ServerRack
        top={268} left={910}
        onClick={() => onOpenModal('server')}
      />
    </div>
  )
}

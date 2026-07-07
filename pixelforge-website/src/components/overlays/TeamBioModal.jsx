import ModalShell from './ModalShell'

const BIOS = {
  'bio-alex': {
    name: 'ALEX CHEN',
    role: 'Lead Programmer',
    bio: 'Writes code that compiles on the first try (allegedly). Currently obsessed with pathfinding algorithms and coffee.',
    color: '#ffe44d',
  },
  'bio-maya': {
    name: 'MAYA OSEI',
    role: 'Creative Director',
    bio: 'Turns wild ideas into shippable games. Keeps the team on schedule and the pizza orders flowing.',
    color: '#ff9de2',
  },
}

export default function TeamBioModal({ member, onClose }) {
  const bio = BIOS[member]
  if (!bio) return null

  return (
    <ModalShell title='TEAM.EXE' onClose={onClose} width='480px'>
      <div style={{
        width: '64px',
        height: '64px',
        backgroundColor: bio.color,
        border: '3px solid rgba(0,0,0,0.2)',
        marginBottom: '20px',
      }} />
      <div style={{ fontSize: '12px', color: 'var(--color-green)', marginBottom: '8px' }}>
        {bio.name}
      </div>
      <div style={{ fontSize: '8px', color: bio.color, marginBottom: '16px' }}>
        {bio.role}
      </div>
      <div style={{ fontSize: '8px', color: 'var(--color-text)', lineHeight: 2.2 }}>
        {bio.bio}
      </div>
    </ModalShell>
  )
}

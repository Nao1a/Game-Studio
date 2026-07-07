export default function LoungeArea({ top, left }) {
  return (
    <div
      style={{
        position: 'absolute',
        top: `${top}px`,
        left: `${left}px`,
        display: 'flex',
        alignItems: 'flex-end',
        gap: '12px',
        pointerEvents: 'none', // Ambient item, no click event on overall wrapper
      }}
    >
      {/* Couch */}
      <div className='lounge-couch'>
        <div className='couch-back' />
        <div className='couch-seat' />
        <div className='pillow pillow-left' />
        <div className='pillow pillow-right' />
        <div className='couch-arm couch-arm-left' />
        <div className='couch-arm couch-arm-right' />
        <div className='couch-leg couch-leg-left' />
        <div className='couch-leg couch-leg-right' />
      </div>

      {/* Coffee Table with Pizza */}
      <div className='coffee-table'>
        <div className='table-top' />
        <div className='table-leg table-leg-left' />
        <div className='table-leg table-leg-right' />
        <div className='pizza-box-open'>
          <div className='pizza-slice' />
        </div>
      </div>
    </div>
  )
}

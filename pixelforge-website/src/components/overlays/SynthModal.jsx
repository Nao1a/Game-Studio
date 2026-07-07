import { useState, useEffect, useRef } from 'react'
import ModalShell from './ModalShell'

const NOTES = [
  { note: 'C4', freq: 261.63, keyChar: '1' },
  { note: 'D4', freq: 293.66, keyChar: '2' },
  { note: 'E4', freq: 329.63, keyChar: '3' },
  { note: 'F4', freq: 349.23, keyChar: '4' },
  { note: 'G4', freq: 392.00, keyChar: '5' },
  { note: 'A4', freq: 440.00, keyChar: '6' },
  { note: 'B4', freq: 493.88, keyChar: '7' },
  { note: 'C5', freq: 523.25, keyChar: '8' },
]

export default function SynthModal({ onClose }) {
  const [activeKey, setActiveKey] = useState(null)
  const [waveType, setWaveType] = useState('square') // retro square wave by default
  const audioCtxRef = useRef(null)

  // Lazy initialize AudioContext
  function getAudioContext() {
    if (!audioCtxRef.current) {
      audioCtxRef.current = new (window.AudioContext || window.webkitAudioContext)()
    }
    // Resume context if suspended (browser security)
    if (audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume()
    }
    return audioCtxRef.current
  }

  // Play a single musical note
  function playNote(freq, noteName) {
    try {
      const ctx = getAudioContext()
      const now = ctx.currentTime

      const osc = ctx.createOscillator()
      const gain = ctx.createGain()

      osc.type = waveType
      osc.frequency.value = freq

      // Retro volume envelope (instant attack, fast decay to silence)
      gain.gain.setValueAtTime(0, now)
      gain.gain.linearRampToValueAtTime(0.15, now + 0.02)
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.45)

      osc.connect(gain)
      gain.connect(ctx.destination)

      osc.start(now)
      osc.stop(now + 0.5)

      setActiveKey(noteName)
      setTimeout(() => setActiveKey(null), 150)
    } catch (e) {
      console.warn('Web Audio play failed', e)
    }
  }

  // Retro sound effect synthesizers
  function playSFX(type) {
    try {
      const ctx = getAudioContext()
      const now = ctx.currentTime

      if (type === 'laser') {
        const osc = ctx.createOscillator()
        const gain = ctx.createGain()

        osc.type = 'sawtooth'
        osc.frequency.setValueAtTime(880, now)
        osc.frequency.exponentialRampToValueAtTime(110, now + 0.25)

        gain.gain.setValueAtTime(0.2, now)
        gain.gain.linearRampToValueAtTime(0.01, now + 0.25)

        osc.connect(gain)
        gain.connect(ctx.destination)

        osc.start(now)
        osc.stop(now + 0.26)
      } 
      else if (type === 'jump') {
        const osc = ctx.createOscillator()
        const gain = ctx.createGain()

        osc.type = 'triangle'
        osc.frequency.setValueAtTime(150, now)
        osc.frequency.exponentialRampToValueAtTime(650, now + 0.18)

        gain.gain.setValueAtTime(0.2, now)
        gain.gain.linearRampToValueAtTime(0.01, now + 0.18)

        osc.connect(gain)
        gain.connect(ctx.destination)

        osc.start(now)
        osc.stop(now + 0.19)
      } 
      else if (type === 'coin') {
        const osc = ctx.createOscillator()
        const gain = ctx.createGain()

        osc.type = 'square'
        // B5 for 0.08s, then E6 for 0.25s
        osc.frequency.setValueAtTime(987.77, now)
        osc.frequency.setValueAtTime(1318.51, now + 0.08)

        gain.gain.setValueAtTime(0.12, now)
        gain.gain.setValueAtTime(0.12, now + 0.08)
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3)

        osc.connect(gain)
        gain.connect(ctx.destination)

        osc.start(now)
        osc.stop(now + 0.32)
      } 
      else if (type === 'explosion') {
        // Synthesizing retro white noise
        const bufferSize = ctx.sampleRate * 0.4
        const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate)
        const data = buffer.getChannelData(0)
        for (let i = 0; i < bufferSize; i++) {
          data[i] = Math.random() * 2 - 1
        }

        const noiseNode = ctx.createBufferSource()
        noiseNode.buffer = buffer

        const filter = ctx.createBiquadFilter()
        filter.type = 'lowpass'
        filter.frequency.setValueAtTime(800, now)
        filter.frequency.exponentialRampToValueAtTime(20, now + 0.4)

        const gain = ctx.createGain()
        gain.gain.setValueAtTime(0.25, now)
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.4)

        noiseNode.connect(filter)
        filter.connect(gain)
        gain.connect(ctx.destination)

        noiseNode.start(now)
        noiseNode.stop(now + 0.41)
      }
    } catch (e) {
      console.warn('Web Audio play SFX failed', e)
    }
  }

  // Keyboard binding listener
  useEffect(() => {
    function onKeyDown(e) {
      const match = NOTES.find(n => n.keyChar === e.key)
      if (match) {
        e.preventDefault()
        playNote(match.freq, match.note)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [waveType])

  return (
    <ModalShell title='SYNTHESIZER.EXE v1.0' onClose={onClose} width='420px'>
      <div style={{ fontSize: '7.5px', color: 'var(--color-muted)', marginBottom: '16px', lineHeight: 1.6 }}>
        CLICK THE KEYS OR PRESS [1-8] ON YOUR KEYBOARD TO PLAY NOTES.
      </div>

      {/* Preset Waves selectors */}
      <div style={{ display: 'flex', gap: '10px', marginBottom: '20px', alignItems: 'center' }}>
        <span style={{ fontSize: '8px', color: 'var(--color-orange)' }}>WAVEFORM:</span>
        {['square', 'triangle', 'sawtooth', 'sine'].map(t => (
          <button
            key={t}
            onClick={() => setWaveType(t)}
            style={{
              padding: '4px 8px',
              fontSize: '7px',
              backgroundColor: waveType === t ? 'var(--color-accent)' : '#1a1a2e',
              color: waveType === t ? '#fff' : 'var(--color-text)',
              border: '2px solid #3a3a5e',
              textTransform: 'uppercase',
            }}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Piano Keyboard */}
      <div
        style={{
          display: 'flex',
          height: '120px',
          backgroundColor: '#0a0a15',
          border: '3px solid #222238',
          padding: '8px',
          gap: '4px',
          marginBottom: '24px',
          position: 'relative',
        }}
      >
        {NOTES.map(n => (
          <button
            key={n.note}
            onClick={() => playNote(n.freq, n.note)}
            style={{
              flex: 1,
              backgroundColor: activeKey === n.note ? 'var(--color-green)' : '#fff',
              border: '2px solid #222',
              borderRadius: '0 0 3px 3px',
              position: 'relative',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'flex-end',
              alignItems: 'center',
              paddingBottom: '8px',
              color: activeKey === n.note ? '#000' : '#888',
              fontFamily: 'var(--pixel-font)',
              fontSize: '8px',
              boxShadow: activeKey === n.note ? 'none' : '0 4px 0 #bbb',
              transform: activeKey === n.note ? 'translateY(4px)' : 'none',
              transition: 'transform 0.05s, background-color 0.05s',
            }}
          >
            <div style={{ fontSize: '7px', color: '#111' }}>{n.note}</div>
            <div style={{ fontSize: '6px', color: '#666', marginTop: '4px' }}>[{n.keyChar}]</div>
          </button>
        ))}
      </div>

      {/* 8-Bit sound effects trigger */}
      <div>
        <div style={{ fontSize: '8px', color: 'var(--color-orange)', marginBottom: '10px' }}>
          8-BIT SOUND SYNTHESIZER:
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px' }}>
          <button
            className='game-card'
            onClick={() => playSFX('laser')}
            style={{ padding: '12px', textAlign: 'center', fontSize: '8px', '--color-card-color': 'var(--color-accent)' }}
          >
            🔊 PEW_PEW.SFX (LASER)
          </button>
          <button
            className='game-card'
            onClick={() => playSFX('jump')}
            style={{ padding: '12px', textAlign: 'center', fontSize: '8px', '--color-card-color': 'var(--color-teal)' }}
          >
            🔊 JUMP.SFX
          </button>
          <button
            className='game-card'
            onClick={() => playSFX('coin')}
            style={{ padding: '12px', textAlign: 'center', fontSize: '8px', '--color-card-color': 'var(--color-green)' }}
          >
            🔊 COIN.SFX
          </button>
          <button
            className='game-card'
            onClick={() => playSFX('explosion')}
            style={{ padding: '12px', textAlign: 'center', fontSize: '8px', '--color-card-color': 'var(--color-orange)' }}
          >
            🔊 EXPLODE.SFX
          </button>
        </div>
      </div>
    </ModalShell>
  )
}

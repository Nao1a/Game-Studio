import React, { useState, useRef, useEffect } from 'react';

export default function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioCtxRef = useRef(null);
  const intervalRef = useRef(null);

  const toggleMusic = () => {
    setIsPlaying(!isPlaying);
  };

  useEffect(() => {
    if (isPlaying) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      const ctx = new AudioContext();
      audioCtxRef.current = ctx;

      const notes = [
        261.63, // C4
        329.63, // E4
        392.00, // G4
        523.25, // C5
        392.00, // G4
        329.63, // E4
      ];
      
      let noteIndex = 0;

      const playNote = () => {
        if (!audioCtxRef.current) return;
        
        const osc = ctx.createOscillator();
        const gainNode = ctx.createGain();
        
        osc.type = 'square';
        osc.frequency.setValueAtTime(notes[noteIndex], ctx.currentTime);
        
        gainNode.gain.setValueAtTime(0.04, ctx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.2);
        
        osc.connect(gainNode);
        gainNode.connect(ctx.destination);
        
        osc.start();
        osc.stop(ctx.currentTime + 0.2);
        
        noteIndex = (noteIndex + 1) % notes.length;
      };

      intervalRef.current = setInterval(playNote, 250);
      
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
      if (audioCtxRef.current) {
        audioCtxRef.current.close();
        audioCtxRef.current = null;
      }
    }

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
        audioCtxRef.current.close();
      }
    };
  }, [isPlaying]);

  return (
    <div className="music-player">
      <span className="music-player-label">CHIPTUNE</span>
      <button 
        className={`music-player-btn ${isPlaying ? 'music-player-btn--playing' : ''}`}
        onClick={toggleMusic}
      >
        {isPlaying ? '♫' : '♪'}
      </button>
    </div>
  );
}

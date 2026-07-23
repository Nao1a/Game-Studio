import React, { useState, useEffect } from 'react';

export default function KonamiEgg() {
  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
    const konamiCode = [
      'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 
      'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 
      'b', 'a'
    ];
    let konamiIndex = 0;

    const handleKeyDown = (e) => {
      if (e.key === konamiCode[konamiIndex]) {
        konamiIndex++;
        if (konamiIndex === konamiCode.length) {
          activateKonami();
          konamiIndex = 0;
        }
      } else {
        konamiIndex = 0;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const activateKonami = () => {
    document.body.classList.add('konami-active');
    setShowToast(true);
    setTimeout(() => {
      document.body.classList.remove('konami-active');
      setShowToast(false);
    }, 3000);
  };

  if (!showToast) return null;

  return (
    <div style={{
      position: 'fixed',
      bottom: '20px',
      right: '20px',
      backgroundColor: '#1a1a2e',
      border: '2px solid var(--color-green, #39ff14)',
      padding: '12px 20px',
      fontSize: 'var(--text-xs, 12px)',
      color: 'var(--color-green, #39ff14)',
      zIndex: 200,
      fontFamily: '"Press Start 2P", monospace',
      boxShadow: '0 4px 12px rgba(0,0,0,0.5)'
    }}>
      🎮 KONAMI CODE ACTIVATED! Anti-gravity engaged!
    </div>
  );
}

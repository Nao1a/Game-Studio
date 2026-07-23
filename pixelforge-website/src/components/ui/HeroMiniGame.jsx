import React, { useRef, useEffect, useState } from 'react';

export default function HeroMiniGame() {
  const canvasRef = useRef(null);
  const [score, setScore] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    const width = 380;
    const height = 400;
    canvas.width = width;
    canvas.height = height;

    const colors = ['#e94560', '#39ff14', '#00f5d4', '#ff6b35'];
    
    let paddle = { x: width / 2 - 20, width: 40, height: 8, y: height - 20 };
    
    let pixel = {
      x: Math.random() * (width - 8),
      y: 0,
      size: 8,
      speed: 1 + Math.random() * 2,
      color: colors[Math.floor(Math.random() * colors.length)]
    };

    let currentScore = 0;

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      const mouseX = e.clientX - rect.left;
      paddle.x = Math.max(0, Math.min(mouseX - paddle.width / 2, width - paddle.width));
    };

    canvas.addEventListener('mousemove', handleMouseMove);

    const resetPixel = () => {
      pixel.y = 0;
      pixel.x = Math.random() * (width - pixel.size);
      pixel.speed = 1 + Math.random() * 2;
      pixel.color = colors[Math.floor(Math.random() * colors.length)];
    };

    const draw = () => {
      // Clear background
      ctx.fillStyle = '#0a0a18';
      ctx.fillRect(0, 0, width, height);

      // Grid lines
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
      ctx.lineWidth = 1;
      for (let i = 0; i < width; i += 20) {
        ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, height); ctx.stroke();
      }
      for (let i = 0; i < height; i += 20) {
        ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(width, i); ctx.stroke();
      }

      // Update pixel
      pixel.y += pixel.speed;

      // Check collision
      if (
        pixel.y + pixel.size >= paddle.y &&
        pixel.y <= paddle.y + paddle.height &&
        pixel.x + pixel.size >= paddle.x &&
        pixel.x <= paddle.x + paddle.width
      ) {
        currentScore++;
        setScore(currentScore);
        resetPixel();
      } else if (pixel.y > height) {
        resetPixel();
      }

      // Draw pixel
      ctx.fillStyle = pixel.color;
      ctx.fillRect(pixel.x, pixel.y, pixel.size, pixel.size);

      // Draw paddle
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(paddle.x, paddle.y, paddle.width, paddle.height);

      // Scanline effect
      ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
      for (let i = 0; i < height; i += 4) {
        ctx.fillRect(0, i, width, 1);
      }

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationFrameId);
      canvas.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <div className="hero-mini-game" style={{
      border: '1px solid rgba(255,255,255,0.08)',
      backgroundColor: 'rgba(8,8,18,0.72)',
      boxShadow: '0 4px 20px rgba(0,0,0,0.5)',
      display: 'inline-block',
      position: 'relative'
    }}>
      <div style={{
        padding: '8px',
        borderBottom: '1px solid rgba(255,255,255,0.08)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <div style={{ color: 'var(--color-green, #39ff14)', fontSize: 'var(--text-xs, 10px)', fontFamily: '"Press Start 2P"' }}>
          ANTI-GRAVITY CONTROL FRAME
        </div>
        <div style={{ color: '#aaa', fontSize: '10px', fontFamily: '"Courier New"' }}>
          catch the falling pixels // score: {score}
        </div>
      </div>
      <canvas ref={canvasRef} style={{ display: 'block', cursor: 'none' }} />
    </div>
  );
}

import React, { useRef, useEffect } from 'react';

export default function ParallaxStarfield() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let lastTime = 0;
    
    // Resize handling
    const resizeCanvas = () => {
      if (canvas.parentElement) {
        canvas.width = canvas.parentElement.clientWidth;
        canvas.height = canvas.parentElement.clientHeight;
      }
    };
    
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    // Mouse tracking for parallax
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    
    const handleMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };
    window.addEventListener('mousemove', handleMouseMove);

    // Init stars
    const stars = [];
    const numStars = 80;
    for (let i = 0; i < numStars; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 2 + 1,
        speed: Math.random() * 0.2 + 0.1,
        brightness: Math.random() * 0.5 + 0.1
      });
    }

    const draw = (time) => {
      // Throttle framerate to ~20fps (50ms per frame)
      if (time - lastTime < 50) {
        animationFrameId = requestAnimationFrame(draw);
        return;
      }
      lastTime = time;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      const offsetX = (mouseX - cx) * 0.05;
      const offsetY = (mouseY - cy) * 0.05;

      ctx.fillStyle = '#ffffff';
      
      stars.forEach(star => {
        // Update position
        star.y += star.speed;
        
        // Wrap around
        if (star.y > canvas.height) {
          star.y = 0;
          star.x = Math.random() * canvas.width;
        }

        // Draw with parallax offset
        const drawX = (star.x - offsetX * star.speed) % canvas.width;
        const drawY = (star.y - offsetY * star.speed) % canvas.height;
        
        // Handle negative modulo
        const finalX = drawX < 0 ? drawX + canvas.width : drawX;
        const finalY = drawY < 0 ? drawY + canvas.height : drawY;

        ctx.globalAlpha = star.brightness;
        ctx.fillRect(finalX, finalY, star.size, star.size);
      });

      ctx.globalAlpha = 1.0;
      animationFrameId = requestAnimationFrame(draw);
    };

    animationFrameId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      className="starfield-canvas" 
      style={{ width: '100%', height: '100%', position: 'absolute', top: 0, left: 0, zIndex: -1, pointerEvents: 'none' }} 
    />
  );
}

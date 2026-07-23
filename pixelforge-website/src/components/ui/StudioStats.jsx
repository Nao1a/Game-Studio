import React, { useEffect, useRef, useState } from 'react';

const statsData = [
  { target: 42000, label: 'LINES OF CODE', suffix: '+' },
  { target: 4, label: 'GAMES SHIPPED', suffix: '' },
  { target: 1337, label: 'COFFEES CONSUMED', suffix: '' },
  { target: 9999, label: 'BUGS SQUASHED', suffix: '+' }
];

const easeOutQuart = (x) => 1 - Math.pow(1 - x, 4);

function StatCounter({ target, suffix = '', delay }) {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && !hasAnimated) {
        setHasAnimated(true);
        setTimeout(() => {
          let startTime = null;
          const duration = 2000;
          
          const step = (timestamp) => {
            if (!startTime) startTime = timestamp;
            const progress = timestamp - startTime;
            const progressRatio = Math.min(progress / duration, 1);
            const easedProgress = easeOutQuart(progressRatio);
            
            setCount(Math.floor(easedProgress * target));
            
            if (progress < duration) {
              requestAnimationFrame(step);
            } else {
              setCount(target);
            }
          };
          
          requestAnimationFrame(step);
        }, delay);
      }
    }, { threshold: 0.1 });

    if (ref.current) observer.observe(ref.current);
    
    return () => observer.disconnect();
  }, [target, delay, hasAnimated]);

  return (
    <div ref={ref} className="stat-card">
      <div className="stat-number">
        {count.toLocaleString()}{suffix}
      </div>
    </div>
  );
}

export default function StudioStats() {
  return (
    <section className="stats-section">
      <div className="stats-grid">
        {statsData.map((stat, idx) => (
          <div key={idx}>
            <StatCounter target={stat.target} suffix={stat.suffix} delay={idx * 150} />
            <div className="stat-label">{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

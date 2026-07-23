import React, { useRef, useEffect, useState } from 'react';

export default function ScrollReveal({ children, className = '', direction = 'up', delay = 0, threshold = 0.15 }) {
  const [isVisible, setIsVisible] = useState(false);
  const domRef = useRef();

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold });

    const currentRef = domRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [threshold]);

  const baseClass = direction === 'up' ? 'reveal' : `reveal-${direction}`;
  const visibleClass = isVisible ? 'reveal-visible' : '';

  return (
    <div 
      ref={domRef} 
      className={`${baseClass} ${visibleClass} ${className}`}
      style={{ transitionDelay: delay > 0 ? `${delay}ms` : '0ms' }}
    >
      {children}
    </div>
  );
}

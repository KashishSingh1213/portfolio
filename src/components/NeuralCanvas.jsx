import React, { useEffect, useRef } from 'react';

const NeuralCanvas = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleMouseMove = (e) => {
      const rect = container.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      // Update custom properties on container element
      container.style.setProperty('--mouse-x', `${x}px`);
      container.style.setProperty('--mouse-y', `${y}px`);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <div ref={containerRef} className="grid-backdrop">
      {/* Grid lines overlay */}
      <div className="grid-lines"></div>
      {/* Spotlight that tracks mouse */}
      <div className="grid-spotlight"></div>
    </div>
  );
};

export default NeuralCanvas;

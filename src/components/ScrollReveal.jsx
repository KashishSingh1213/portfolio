import React, { useEffect, useRef, useState } from 'react';

const ScrollReveal = ({ children, delay = 0 }) => {
  const [isRevealed, setIsRevealed] = useState(false);
  const elementRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsRevealed(true);
          // Disconnect once revealed so we don't trigger it repeatedly on scroll
          if (elementRef.current) {
            observer.unobserve(elementRef.current);
          }
        }
      },
      {
        threshold: 0.1, // Trigger when 10% of the element is visible
        rootMargin: '0px 0px -50px 0px' // Slightly trigger before entry
      }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => {
      if (elementRef.current) {
        observer.disconnect();
      }
    };
  }, []);

  const style = {
    transitionDelay: `${delay}ms`
  };

  return (
    <div
      ref={elementRef}
      className={`scroll-reveal ${isRevealed ? 'revealed' : ''}`}
      style={style}
    >
      {children}
    </div>
  );
};

export default ScrollReveal;

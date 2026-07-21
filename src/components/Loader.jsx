import React, { useEffect } from 'react';
import gsap from 'gsap';
import './Loader.css';

const Loader = ({ onComplete }) => {
  useEffect(() => {
    // Hide the loader container after 2.5s and trigger onComplete
    const timer = setTimeout(() => {
      gsap.to('.loader-container', {
        x: '-100vw',
        duration: 0.8,
        ease: 'power3.inOut',
        onComplete: onComplete
      });
    }, 2500);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="loader-container">
      <div className="pl">
        <div className="pl__dot"></div>
        <div className="pl__dot"></div>
        <div className="pl__dot"></div>
        <div className="pl__dot"></div>
        <div className="pl__dot"></div>
        <div className="pl__dot"></div>
        <div className="pl__dot"></div>
        <div className="pl__dot"></div>
        <div className="pl__dot"></div>
        <div className="pl__dot"></div>
        <div className="pl__dot"></div>
        <div className="pl__dot"></div>
        <div className="pl__text">Loading...</div>
      </div>
    </div>
  );
};

export default Loader;

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const ScrollReveal = ({ children, animationType = 'slide' }) => {
  const elementRef = useRef(null);
  const wrapperRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      const el = elementRef.current;
      
      const stConfig = {
        trigger: wrapperRef.current || el,
        start: 'top 85%',
        toggleActions: 'play none none none'
      };

      switch(animationType) {
        case 'fade':
          gsap.fromTo(el, { opacity: 0 }, { opacity: 1, duration: 1.5, ease: 'power2.out', scrollTrigger: stConfig });
          break;
        case 'slide':
          gsap.fromTo(el, { y: 150, opacity: 0 }, { y: 0, opacity: 1, duration: 1.2, ease: 'power3.out', scrollTrigger: stConfig });
          break;
        case 'scale':
          gsap.fromTo(el, { scale: 0.8, opacity: 0 }, { scale: 1, opacity: 1, duration: 1.2, ease: 'back.out(1.7)', scrollTrigger: stConfig });
          break;
        case 'flip':
          gsap.set(wrapperRef.current, { perspective: 1000 });
          gsap.fromTo(el, { rotateX: 90, opacity: 0, transformOrigin: 'top center' }, { rotateX: 0, opacity: 1, duration: 1.5, ease: 'power3.out', scrollTrigger: stConfig });
          break;
        case 'curtain':
          const curtainEl = wrapperRef.current.querySelector('.curtain-block');
          const contentEl = wrapperRef.current.querySelector('.curtain-content');
          gsap.set(contentEl, { opacity: 0, scale: 0.95, y: 50 });
          const tl = gsap.timeline({ scrollTrigger: { ...stConfig, start: 'top 80%' } });
          tl.to(curtainEl, { yPercent: -100, duration: 1.2, ease: 'power4.inOut' })
            .to(contentEl, { opacity: 1, scale: 1, y: 0, duration: 0.8, ease: 'power3.out' }, "-=0.6");
          break;
        case 'circular':
          gsap.fromTo(el, 
            { clipPath: 'circle(0% at 50% 50%)' }, 
            { clipPath: 'circle(150% at 50% 50%)', duration: 2, ease: 'power3.inOut', scrollTrigger: stConfig }
          );
          break;
        case 'morph':
          gsap.fromTo(el, 
            { clipPath: 'polygon(50% 0%, 50% 0%, 50% 100%, 50% 100%)', opacity: 0 }, 
            { clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)', opacity: 1, duration: 1.5, ease: 'power3.out', scrollTrigger: stConfig }
          );
          break;
        case 'parallax':
          // Parallax needs scrub
          gsap.fromTo(el, 
            { y: 150 }, 
            { y: -50, ease: 'none', scrollTrigger: { trigger: wrapperRef.current || el, start: 'top bottom', end: 'bottom top', scrub: true } }
          );
          break;
        default:
          gsap.fromTo(el, { opacity: 0 }, { opacity: 1, duration: 1, scrollTrigger: stConfig });
      }
    }, wrapperRef.current ? wrapperRef : elementRef);

    return () => ctx.revert();
  }, [animationType]);

  if (animationType === 'curtain') {
    return (
      <div ref={wrapperRef} style={{ position: 'relative', overflow: 'hidden' }}>
        <div 
          className="curtain-block"
          style={{ 
            position: 'absolute', 
            top: 0, left: 0, right: 0, bottom: 0, 
            background: '#ffffff',
            zIndex: 10 
          }} 
        />
        <div className="curtain-content">
          {children}
        </div>
      </div>
    );
  }
  
  if (animationType === 'flip') {
    return (
      <div ref={wrapperRef} style={{ perspective: '1000px' }}>
        <div ref={elementRef} style={{ transformStyle: 'preserve-3d' }}>
          {children}
        </div>
      </div>
    );
  }

  return (
    <div ref={elementRef} style={{ willChange: 'transform, opacity, clip-path' }}>
      {children}
    </div>
  );
};

export default ScrollReveal;

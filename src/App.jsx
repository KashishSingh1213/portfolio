import React, { useState, useRef } from 'react';
import gsap from 'gsap';
import Loader from './components/Loader';
import NeuralCanvas from './components/NeuralCanvas';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Expertise from './components/Expertise';
import Services from './components/Services';
import Projects from './components/Projects';
import Experience from './components/Experience';
import ValueProp from './components/ValueProp';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ScrollReveal from './components/ScrollReveal';

function App() {
  const [loading, setLoading] = useState(true);
  const appRef = useRef(null);

  const handleLoaderComplete = () => {
    setLoading(false);
    gsap.fromTo(appRef.current, 
      { x: '-100vw', opacity: 0 }, 
      { x: 0, opacity: 1, duration: 1.2, ease: 'power3.out' }
    );
    
    // Initialize Scroll Progress Animation after loader is complete
    gsap.to('.progress-bar', {
      scaleX: 1,
      transformOrigin: 'left',
      ease: 'none',
      scrollTrigger: {
        trigger: document.documentElement,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.3
      }
    });
  };

  return (
    <>
      {loading && <Loader onComplete={handleLoaderComplete} />}
      
      {/* Scroll Progress Bar */}
      <div className="progress-bar" style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '4px',
        backgroundColor: '#5D1C6A', /* Matching navbar color */
        transform: 'scaleX(0)',
        transformOrigin: 'left',
        zIndex: 999999
      }}></div>

      <div ref={appRef} style={{ opacity: loading ? 0 : 1, overflowX: 'hidden' }}>
        {/* Interactive Grid mouse-spotlight background */}
        <NeuralCanvas />

        {/* Sticky Header Navigation */}
        <Header />

        {/* Main Content Sections wrapped inside Scroll Reveal animations */}
        <main>
          <Hero />
          
          <About />
          
          <Expertise />
          
          <ScrollReveal animationType="scale">
            <Services />
          </ScrollReveal>
          
          <ScrollReveal animationType="flip">
            <Projects />
          </ScrollReveal>
          
          <ScrollReveal animationType="circular">
            <Experience />
          </ScrollReveal>
          
          <ScrollReveal animationType="morph">
            <ValueProp />
          </ScrollReveal>
          
          <ScrollReveal animationType="parallax">
            <Testimonials />
          </ScrollReveal>
          
          <ScrollReveal animationType="curtain">
            <Contact />
          </ScrollReveal>
        </main>

        {/* Footer Details */}
        <Footer />
      </div>
    </>
  );
}

export default App;

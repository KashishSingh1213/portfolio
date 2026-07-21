import React from 'react';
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
  return (
    <>
      {/* Interactive Grid mouse-spotlight background */}
      <NeuralCanvas />

      {/* Sticky Header Navigation */}
      <Header />

      {/* Main Content Sections wrapped inside Scroll Reveal animations */}
      <main>
        <Hero />
        
        <ScrollReveal>
          <About />
        </ScrollReveal>
        
        <ScrollReveal>
          <Expertise />
        </ScrollReveal>
        
        <ScrollReveal>
          <Services />
        </ScrollReveal>
        
        <ScrollReveal>
          <Projects />
        </ScrollReveal>
        
        <ScrollReveal>
          <Experience />
        </ScrollReveal>
        
        <ScrollReveal>
          <ValueProp />
        </ScrollReveal>
        
        <ScrollReveal>
          <Testimonials />
        </ScrollReveal>
        
        <ScrollReveal>
          <Contact />
        </ScrollReveal>
      </main>

      {/* Footer Details */}
      <Footer />
    </>
  );
}

export default App;

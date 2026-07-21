import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const sectionRef = useRef(null);
  const leftGridRef = useRef(null);
  const rightTextRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          toggleActions: 'play none none none'
        }
      });

      // Left side images animate from left, staggering to form the grid
      const gridItems = leftGridRef.current.children;
      
      tl.fromTo(gridItems, 
        { x: -200, opacity: 0 }, 
        { x: 0, opacity: 1, duration: 1, stagger: 0.2, ease: 'back.out(1.2)' }
      )
      // Right side text animates from right
      .fromTo(rightTextRef.current, 
        { x: 200, opacity: 0 }, 
        { x: 0, opacity: 1, duration: 1.2, ease: 'power3.out' },
        "-=0.8" // Start slightly early
      );

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" className="about-section scroll-offset" ref={sectionRef}>
      <div className="container">
        <div className="section-header text-center">
          <span className="section-tag">About Me</span>
          <h2 className="section-title">Who Am I?</h2>
          <div className="title-underline"></div>
        </div>

        <div className="about-grid">
          {/* Developer Collage visual column */}
          <div className="about-visual">
            <div className="about-collage" ref={leftGridRef}>
              {/* Top-Left Accent Dot */}
              <div className="collage-accent-dot">
                <span className="accent-dot-inner"></span>
              </div>
              
              {/* Left Small - App Development */}
              <div className="collage-left-small">
                <img src="/assets/about_app_dev.png" alt="App Development" />
              </div>

              {/* Bottom-Left - Design Thinking */}
              <div className="collage-bottom-left">
                <img src="/assets/about_design_thinking.png" alt="Design Thinking and UX" />
              </div>

              {/* Main Center - AI Coding */}
              <div className="collage-main">
                <img src="/assets/about_ai_coding.png" alt="AI Coding and Development" />
              </div>

              {/* Top-Right - Web Development */}
              <div className="collage-top-right">
                <img src="/assets/about_web_dev.png" alt="Web Development" />
              </div>
            </div>
          </div>

          {/* Biography Content */}
          <div className="about-content" ref={rightTextRef}>
            <h3>
              I'm a passionate <span className="gradient-text">Full Stack AI Engineer</span> specializing in modern web technologies and Artificial Intelligence.
            </h3>
            <p>
              I have hands-on experience developing AI-powered applications, scalable backend systems, REST APIs, and responsive frontend interfaces. During my internship as an AI Architecture Intern, I worked on FastAPI, Model Context Protocol (MCP), Large Language Models, RAG pipelines, AI benchmarking, cloud deployment, and secure API architecture.
            </p>
            <p>
              Apart from software development, I enjoy mentoring students, contributing to developer communities, participating in hackathons, and exploring emerging AI technologies. I am committed to writing clean, maintainable code and building products that make a real impact.
            </p>

            <div className="personal-highlights">
              <div className="highlight-item">
                <span className="highlight-number">01</span>
                <div className="highlight-desc">
                  <h4>AI Integration Specialist</h4>
                  <p>Proficient in LangChain, LangGraph, and deploying custom RAG solutions.</p>
                </div>
              </div>
              <div className="highlight-item">
                <span className="highlight-number">02</span>
                <div className="highlight-desc">
                  <h4>Full Stack Developer</h4>
                  <p>Expertise in React, Node, Express, FastAPI, and robust SQL/NoSQL databases.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

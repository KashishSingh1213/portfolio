import React, { useState } from 'react';
import { Send, Code, Download, ExternalLink, Monitor, Smartphone, Cpu } from 'lucide-react';
import gsap from 'gsap';

const Hero = () => {
  const [activeTab, setActiveTab] = useState(0);
  const leftColRef = React.useRef(null);
  const rightColRef = React.useRef(null);

  React.useEffect(() => {
    // Text comes from right
    gsap.fromTo(leftColRef.current,
      { x: 100, opacity: 0 },
      { x: 0, opacity: 1, duration: 1.2, ease: 'power3.out', delay: 0.2 }
    );

    // Images come from left
    gsap.fromTo(rightColRef.current,
      { x: -100, opacity: 0 },
      { x: 0, opacity: 1, duration: 1.2, ease: 'power3.out', delay: 0.4 }
    );
  }, []);

  const heroProjects = [
    {
      id: 0,
      title: 'Tasker Collaboration',
      category: 'Full Stack Web App',
      image: '/assets/project_tasker.png',
      tech: ['React', 'CSS Grid', 'Interactions'],
      link: '#projects'
    },
    {
      id: 1,
      title: 'AI Code Reviewer',
      category: 'OpenAI Integration',
      image: '/assets/project_code_reviewer.png',
      tech: ['Node.js', 'Vite', 'GPT-4o'],
      link: '#projects'
    },
    {
      id: 2,
      title: 'Smart QR System',
      category: 'FastAPI Backend',
      image: '/assets/project_qr_visitor.png',
      tech: ['FastAPI', 'PostgreSQL', 'Redis'],
      link: '#projects'
    }
  ];

  const handleScrollTo = (id) => {
    const targetElement = document.getElementById(id);
    if (targetElement) {
      const offset = 80;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section id="hero" className="hero-section">
      <div className="container hero-grid">
        
        {/* Left Side: Bio & Info */}
        <div className="hero-info" ref={leftColRef}>
          <div className="badge-new">
            <span className="pulse-dot"></span> Available for Freelance &amp; AI Roles
          </div>
          
          <h1 className="hero-title">
            Hi, I'm <span className="gradient-text">Kashish Singh</span> <span className="wave">👋</span>
          </h1>
          
          <h2 className="hero-subtitle">
            Full Stack AI Engineer | AI Architecture Engineer
          </h2>
          
          <p className="hero-description">
            I design and build modern web applications, AI-powered solutions, and scalable backend systems. From responsive business websites to intelligent AI applications, I focus on delivering secure, high-performance, and user-centric digital products.
          </p>

          {/* Stats Badges */}
          <div className="stats-grid">
            <div className="stat-badge">
              <span className="stat-metric">40+</span>
              <span className="stat-text">Projects Completed</span>
            </div>
            <div className="stat-badge">
              <span className="stat-metric">AI+FS</span>
              <span className="stat-text">Core Architecture</span>
            </div>
            <div className="stat-badge">
              <span className="stat-metric">Rank 6</span>
              <span className="stat-text">LPU Hackathon</span>
            </div>
            <div className="stat-badge">
              <span className="stat-metric">SaaS</span>
              <span className="stat-text">Modern Web &amp; AI Solutions</span>
            </div>
            <div className="stat-badge">
              <span className="stat-metric">Rapid</span>
              <span className="stat-text">Project Delivery</span>
            </div>
            <div className="stat-badge">
              <span className="stat-metric">Client</span>
              <span className="stat-text">Focused Development</span>
            </div>
          </div>

          <div className="hero-actions">
            <button onClick={() => handleScrollTo('contact')} className="btn btn-primary">
              <Send size={16} /> Hire Me
            </button>
            <button onClick={() => handleScrollTo('projects')} className="btn btn-outline">
              <Code size={16} /> View Projects
            </button>
            <a href="resume.pdf" className="btn btn-glass" download>
              <Download size={16} /> Download Resume
            </a>
          </div>
        </div>

        {/* Right Side: High-Fidelity Visual Workspace Showcase */}
        <div className="hero-visual" ref={rightColRef}>
          <div className="showcase-container">
            
            {/* Top Interactive Tabs */}
            <div className="showcase-tabs">
              {heroProjects.map((p, idx) => (
                <button
                  key={p.id}
                  className={`showcase-tab ${activeTab === idx ? 'active' : ''}`}
                  onClick={() => setActiveTab(idx)}
                >
                  <span className="tab-indicator"></span>
                  {p.title}
                </button>
              ))}
            </div>

            {/* Browser Mockup Window */}
            <div className="showcase-window">
              <div className="window-header">
                <div className="window-dots">
                  <span className="wdot red"></span>
                  <span className="wdot yellow"></span>
                  <span className="wdot green"></span>
                </div>
                <div className="window-url">
                  <span className="url-secure">🔒</span> kashish-singh.dev/{heroProjects[activeTab].title.toLowerCase().replace(/\s+/g, '-')}
                </div>
                <div className="window-refresh">↻</div>
              </div>

              <div className="window-body">
                {heroProjects.map((project, idx) => (
                  <div
                    key={project.id}
                    className={`showcase-slide ${activeTab === idx ? 'active' : ''}`}
                  >
                    <img
                      src={project.image}
                      alt={project.title}
                      className="showcase-image"
                    />
                    
                    {/* Floating Info Overlay on image */}
                    <div className="showcase-overlay-card">
                      <span className="overlay-category">{project.category}</span>
                      <h4 className="overlay-title">{project.title}</h4>
                      <div className="overlay-tech">
                        {project.tech.map(t => (
                          <span key={t} className="overlay-tech-pill">{t}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Overlapping Floating Cards for Depth */}
            <div className="floating-card-stack">
              {/* Card A: Performance Score */}
              <div className="floating-card-perf">
                <div className="perf-icon-box">⚡</div>
                <div className="perf-details">
                  <span className="perf-label">PageSpeed Rating</span>
                  <span className="perf-value">99.8% Optimized</span>
                </div>
              </div>

              {/* Card B: Core Tech Specs */}
              <div className="floating-card-tech">
                <div className="tech-icon-box"><Cpu size={16} /></div>
                <div className="tech-details">
                  <span className="tech-label">AI Engine</span>
                  <span className="tech-value">LangGraph RAG</span>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
      

    </section>
  );
};

export default Hero;

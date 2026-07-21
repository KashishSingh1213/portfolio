import React, { useState } from 'react';
import { ExternalLink, Code2, QrCode, Map, GraduationCap, CheckSquare, ArrowRight } from 'lucide-react';
import TaskerDemo from './TaskerDemo';

const Projects = () => {
  const [showTaskerDemo, setShowTaskerDemo] = useState(false);
  const [filter, setFilter] = useState('all');

  const filterTabs = [
    { id: 'all', label: 'All' },
    { id: 'ai', label: 'AI Solutions' },
    { id: 'fullstack', label: 'Full Stack' },
    { id: 'fastapi', label: 'FastAPI / Systems' },
  ];

  const projectsList = [
    {
      id: 5,
      title: 'Tasker - Team Collaboration',
      desc: 'A premium, interactive team productivity platform featuring real-time task management, time-slot scheduling, onboarding pipelines, and collaboration boards.',
      tech: ['React', 'CSS', 'Illustrations', 'Interactive'],
      category: ['fullstack'],
      image: '/assets/project_tasker.png',
      fallbackIcon: CheckSquare,
      colorClass: 'f-blue',
      slug: 'tasker-platform',
      demoLink: 'tasker-demo',
      codeLink: 'https://github.com',
    },
    {
      id: 1,
      title: 'AI Code Reviewer',
      desc: 'An AI-powered code review platform that analyzes source code, detects security flaws/bugs, suggests improvements, and provides intelligent feedback using OpenAI APIs.',
      tech: ['React', 'Node.js', 'OpenAI', 'AI'],
      category: ['ai', 'fullstack'],
      image: '/assets/project_code_reviewer.png',
      fallbackIcon: Code2,
      colorClass: 'f-red',
      slug: 'ai-code-reviewer',
      demoLink: '#',
      codeLink: 'https://github.com',
    },
    {
      id: 2,
      title: 'Smart QR Visitor Management',
      desc: 'An enterprise visitor management platform powered by FastAPI, PostgreSQL, and Redis cache. Features QR authentication, real-time face recognition, and IoT gateway integration.',
      tech: ['FastAPI', 'PostgreSQL', 'Redis', 'MQTT', 'OpenCV'],
      category: ['fastapi'],
      image: '/assets/project_qr_visitor.png',
      fallbackIcon: QrCode,
      colorClass: 'f-green',
      slug: 'smart-qr-visitor',
      demoLink: '#',
      codeLink: 'https://github.com',
    },
    {
      id: 3,
      title: 'RescueGrid',
      desc: 'Real-time disaster coordination platform enabling emergency offline communications, AI-assisted resource allocation, live location tracking, and visual dispatch grids.',
      tech: ['React', 'Node.js', 'WebSockets', 'AI'],
      category: ['ai', 'fullstack'],
      image: '/assets/project_rescuegrid.png',
      fallbackIcon: Map,
      colorClass: 'f-yellow',
      slug: 'rescuegrid',
      demoLink: '#',
      codeLink: 'https://github.com',
    },
    {
      id: 4,
      title: 'CourseHub',
      desc: 'A complete course-selling platform featuring secure user authentication, interactive instructor dashboards, stripe payment integration, and role-based access.',
      tech: ['React', 'Node.js', 'PostgreSQL'],
      category: ['fullstack'],
      image: '/assets/project_coursehub.png',
      fallbackIcon: GraduationCap,
      colorClass: 'f-purple',
      slug: 'coursehub',
      demoLink: '#',
      codeLink: 'https://github.com',
    },
  ];

  // Filtering Logic
  const filteredProjects = filter === 'all'
    ? projectsList
    : projectsList.filter(p => p.category.includes(filter));

  return (
    <section id="projects" className="projects-section scroll-offset">
      <div className="container">
        <div className="projects-split-layout">
          
          {/* Left Column: Title, Description, Vertical Filters */}
          <div className="projects-left-col">
            <span className="projects-small-tag">Curated Work</span>
            <h2 className="projects-main-title">Featured Projects</h2>
            <p className="projects-section-desc">
              Discover a handpicked selection of my recent engineering work, spanning high-fidelity AI systems, interactive productivity engines, and distributed backend systems.
            </p>
            
            {/* Filter Buttons: Stacked vertically for premium split style */}
            <div className="projects-vertical-filters">
              {filterTabs.map((tab) => (
                <button
                  key={tab.id}
                  className={`project-filter-btn ${filter === tab.id ? 'active' : ''}`}
                  onClick={() => setFilter(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            
            <a href="#contact" className="projects-contact-cta-btn">
              Get In Touch <ArrowRight size={16} />
            </a>
          </div>

          {/* Right Column: Grid of Feature Style Cards */}
          <div className="projects-right-col">
            <div className="projects-features-grid">
              {filteredProjects.map((project) => {
                const FallbackIconComponent = project.fallbackIcon;
                return (
                  <div key={project.id} className="project-feature-style-card">
                    {/* Mockup Browser Window wrapper */}
                    <div className="browser-window">
                      <div className="browser-header">
                        <div className="browser-dots">
                          <span className="bdot-red"></span>
                          <span className="bdot-yellow"></span>
                          <span className="bdot-green"></span>
                        </div>
                        <div className="browser-url">
                          kashish.dev/{project.slug}
                        </div>
                        <div style={{ width: '42px' }}></div>
                      </div>
                      
                      <div className="project-visual">
                        <img
                          src={project.image}
                          alt={`${project.title} Preview`}
                          className="project-img"
                          onError={(e) => {
                            e.target.style.display = 'none';
                            e.target.nextElementSibling.style.display = 'flex';
                          }}
                        />
                        <div className="project-img-fallback" style={{ display: 'none' }}>
                          <FallbackIconComponent size={44} style={{ strokeWidth: 1.2 }} />
                        </div>
                        <div className="project-overlay">
                          <div className="project-links">
                            <a 
                              href={project.demoLink} 
                              onClick={(e) => {
                                if (project.demoLink === 'tasker-demo') {
                                  e.preventDefault();
                                  setShowTaskerDemo(true);
                                }
                              }}
                              className="project-link-btn" 
                              title="Live Demo"
                              {...(project.demoLink !== 'tasker-demo' ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                            >
                              <ExternalLink size={18} />
                            </a>
                            <a href={project.codeLink} className="project-link-btn" title="GitHub Code" target="_blank" rel="noopener noreferrer">
                              <svg className="github-svg" viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
                              </svg>
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="project-feature-card-content">
                      <div className="project-feature-card-header">
                        <div className={`project-feature-card-icon-wrapper ${project.colorClass || 'f-blue'}`}>
                          <FallbackIconComponent size={18} />
                        </div>
                        <h3 className="project-feature-card-title">{project.title}</h3>
                      </div>
                      
                      <p className="project-feature-card-desc">{project.desc}</p>
                      
                      <div className="project-feature-card-tags">
                        {project.tech.map((tag, idx) => (
                          <span key={idx} className="project-feature-card-tag">{tag}</span>
                        ))}
                      </div>

                      <div className="project-feature-card-links">
                        <a 
                          href={project.demoLink} 
                          onClick={(e) => {
                            if (project.demoLink === 'tasker-demo') {
                              e.preventDefault();
                              setShowTaskerDemo(true);
                            }
                          }}
                          className="project-feature-card-btn primary"
                          title="Live Demo"
                          {...(project.demoLink !== 'tasker-demo' ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                        >
                          Live Demo <ExternalLink size={14} />
                        </a>
                        
                        <a 
                          href={project.codeLink} 
                          className="project-feature-card-btn secondary" 
                          title="GitHub Code" 
                          target="_blank" 
                          rel="noopener noreferrer"
                        >
                          <svg className="github-svg" viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '6px' }}>
                            <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
                          </svg>
                          GitHub
                        </a>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </div>
      {showTaskerDemo && <TaskerDemo onClose={() => setShowTaskerDemo(false)} />}
    </section>
  );
};

export default Projects;

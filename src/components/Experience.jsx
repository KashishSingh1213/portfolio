import React from 'react';

const Experience = () => {
  return (
    <section id="experience" className="experience-section scroll-offset">
      <div className="container">
        <div className="section-header text-center">
          <span className="section-tag">Journey</span>
          <h2 className="section-title">Work Experience</h2>
          <div className="title-underline"></div>
        </div>

        <div className="timeline">
          {/* Internship Experience */}
          <div className="timeline-item left">
            <div className="timeline-dot"></div>
            <div className="timeline-content glass-card">
              <span className="time-tag">January 2026 – July 2026</span>
              <h3>AI Architecture Intern</h3>
              <h4 className="company-name">Grizon Tech</h4>
              <p>Worked on intelligence architecture, specializing in:</p>
              <ul className="exp-details">
                <li>Designing high-performance asynchronous API routers using FastAPI.</li>
                <li>Implementing Model Context Protocol (MCP) servers to map contextual data sources to LLMs.</li>
                <li>Conducting structured LLM benchmarking, evaluation, and ground truth dataset validation.</li>
                <li>Deploying secure API gateways on cloud infrastructure, with red team vulnerability testing.</li>
              </ul>
            </div>
          </div>

          {/* Software Developer Experience */}
          <div className="timeline-item right">
            <div className="timeline-dot"></div>
            <div className="timeline-content glass-card">
              <span className="time-tag">Ongoing & Contract Work</span>
              <h3>Software Developer</h3>
              <h4 className="company-name">Production Systems & Websites</h4>
              <p>Delivered multiple production-grade web services and customer portals, specializing in:</p>
              <ul class="exp-details">
                <li>Building responsive educational portals and interactive client landing pages.</li>
                <li>Conducting SEO audits and implement optimization strategies boosting organic search visibility.</li>
                <li>Handling full cycle deployment of secure backends, server setups, and regular codebase maintenance.</li>
              </ul>
            </div>
          </div>

          <div className="timeline-item left">
            <div className="timeline-dot"></div>
            <div className="timeline-content glass-card">
              <span className="time-tag">Nov 2024 – Dec 2024 & Jan 2025 – Jun 2025</span>
              <h3>Software Intern</h3>
              <h4 className="company-name">Aryana Software Cell, CT Group of Institutions</h4>
              <p>Completed an intensive internship focusing on software development and team collaboration:</p>
              <ul className="exp-details">
                <li>Demonstrated a keen interest in learning new technologies and software development practices.</li>
                <li>Maintained a positive attitude towards assigned responsibilities and project deliverables.</li>
                <li>Collaborated within the software cell to build and manage institutional technical projects.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;

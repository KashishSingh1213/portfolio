import React from 'react';
import { Mail, MapPin, ArrowUpRight } from 'lucide-react';

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="ft">
      {/* Background texture dots */}
      <div className="ft-bg-dots" aria-hidden="true"></div>

      <div className="ft-wrap">

        {/* ── Column 1: Brand ── */}
        <div className="ft-col ft-col-brand">
          <div className="ft-logo">
            <span className="ft-logo-bracket">&lt;</span>
            <span className="ft-logo-name">Kashish</span>
            <span className="ft-logo-accent"> Singh</span>
            <span className="ft-logo-bracket">/&gt;</span>
          </div>
          <p className="ft-bio">
            Full Stack AI Engineer crafting high-performance web apps, intelligent AI systems, and scalable backend architectures.
          </p>
          {/* Availability Badge */}
          <div className="ft-badge">
            <span className="ft-badge-dot"></span>
            Available for Freelance
          </div>
          {/* Social Icons */}
          <div className="ft-socials">
            <a href="https://github.com/KashishSingh1213" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="ft-social ft-gh">
              <svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor">
                <path d="M12 0C5.37 0 0 5.373 0 12c0 5.303 3.438 9.8 8.205 11.387.6.113.82-.258.82-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.09-.745.083-.73.083-.73 1.204.086 1.838 1.237 1.838 1.237 1.07 1.834 2.807 1.304 3.492.997.108-.776.42-1.305.763-1.605-2.665-.3-5.467-1.334-5.467-5.93 0-1.31.468-2.381 1.236-3.22-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.3 1.23a11.52 11.52 0 0 1 3.003-.404c1.02.005 2.047.138 3.006.404 2.29-1.552 3.296-1.23 3.296-1.23.654 1.652.243 2.873.12 3.176.77.839 1.235 1.91 1.235 3.22 0 4.61-2.807 5.625-5.48 5.921.43.372.823 1.102.823 2.222v3.293c0 .322.216.694.825.576C20.565 21.796 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
              </svg>
            </a>
            <a href="https://www.linkedin.com/in/kashish-singh-705263300/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="ft-social ft-li">
              <svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </a>
            <a href="mailto:singhkashish364@gmail.com" aria-label="Email" className="ft-social ft-em">
              <Mail size={19} />
            </a>
          </div>
        </div>

        {/* ── Column 2: Navigation ── */}
        <div className="ft-col">
          <h5 className="ft-col-heading">Navigation</h5>
          <ul className="ft-links">
            {['About', 'Services', 'Projects', 'Experience', 'Contact'].map(label => (
              <li key={label}>
                <a href={`#${label.toLowerCase()}`} className="ft-link">
                  <ArrowUpRight size={13} className="ft-link-icon" />
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* ── Column 3: Services ── */}
        <div className="ft-col">
          <h5 className="ft-col-heading">Services</h5>
          <ul className="ft-links">
            {['AI Integration', 'React Development', 'Full Stack Dev', 'API Development', 'App Development', 'Web Optimisation'].map(label => (
              <li key={label}>
                <a href="#services" className="ft-link">
                  <ArrowUpRight size={13} className="ft-link-icon" />
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* ── Column 4: Contact ── */}
        <div className="ft-col">
          <h5 className="ft-col-heading">Get In Touch</h5>
          <div className="ft-contact-list">
            <a href="mailto:singhkashish364@gmail.com" className="ft-contact-item">
              <div className="ft-contact-icon"><Mail size={15} /></div>
              <span>singhkashish364@gmail.com</span>
            </a>
            <div className="ft-contact-item">
              <div className="ft-contact-icon"><MapPin size={15} /></div>
              <span>Mumbai, India</span>
            </div>
            <a href="https://github.com/KashishSingh1213" target="_blank" rel="noopener noreferrer" className="ft-contact-item">
              <div className="ft-contact-icon">
                <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor">
                  <path d="M12 0C5.37 0 0 5.373 0 12c0 5.303 3.438 9.8 8.205 11.387.6.113.82-.258.82-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.09-.745.083-.73.083-.73 1.204.086 1.838 1.237 1.838 1.237 1.07 1.834 2.807 1.304 3.492.997.108-.776.42-1.305.763-1.605-2.665-.3-5.467-1.334-5.467-5.93 0-1.31.468-2.381 1.236-3.22-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.3 1.23a11.52 11.52 0 0 1 3-.404c1.02.005 2.047.138 3.006.404 2.29-1.552 3.296-1.23 3.296-1.23.654 1.652.243 2.873.12 3.176.77.839 1.235 1.91 1.235 3.22 0 4.61-2.807 5.625-5.48 5.921.43.372.823 1.102.823 2.222v3.293c0 .322.216.694.825.576C20.565 21.796 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
                </svg>
              </div>
              <span>KashishSingh1213</span>
            </a>
          </div>
        </div>

      </div>

      {/* ── Bottom bar ── */}
      <div className="ft-bottom">
        <div className="ft-bottom-line"></div>
        <div className="ft-bottom-inner">
          <span className="ft-copy">© {year} <strong>Kashish Singh</strong>. All rights reserved.</span>
          <span className="ft-love">Designed &amp; Built with <span className="ft-heart">♥</span> in Mumbai, India</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

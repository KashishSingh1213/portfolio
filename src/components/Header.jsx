import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  const navLinks = [
    { id: 'about', label: 'ABOUT' },
    { id: 'expertise', label: 'SKILLS' },
    { id: 'services', label: 'SERVICES' },
    { id: 'projects', label: 'PORTFOLIO' },
    { id: 'experience', label: 'EXPERIENCE' },
    { id: 'contact', label: 'CONTACT' },
  ];

  // Monitor scroll for header styling
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Monitor scroll to update active nav link
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '-35% 0px -55% 0px', // Trigger when section occupies the center-ish screen
      threshold: 0,
    };

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    
    // Observe sections
    const sections = ['hero', 'about', 'expertise', 'services', 'projects', 'experience', 'contact'];
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleLinkClick = (e, id) => {
    e.preventDefault();
    setIsDrawerOpen(false);
    
    const targetElement = document.getElementById(id);
    if (targetElement) {
      const offset = 90; // height of sticky header + gap
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <>
      {/* Header element */}
      <header id="header" className={`glass-header ${isScrolled ? 'scrolled' : ''}`}>
        <div className="nav-container">
          <a href="#hero" onClick={(e) => handleLinkClick(e, 'hero')} className="logo">
            <span className="logo-sparkle">✦</span> KASHISH SINGH
          </a>
          
          <nav className="desktop-nav">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => handleLinkClick(e, link.id)}
                className={`nav-link ${activeSection === link.id ? 'active' : ''}`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <button
            className="mobile-nav-toggle"
            onClick={() => setIsDrawerOpen(true)}
            aria-label="Toggle navigation"
          >
            <Menu size={20} />
          </button>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <div
        className={`mobile-nav-overlay ${isDrawerOpen ? 'open' : ''}`}
        onClick={() => setIsDrawerOpen(false)}
      />
      <div className={`mobile-nav-drawer ${isDrawerOpen ? 'open' : ''}`}>
        <div className="drawer-header">
          <a href="#hero" onClick={(e) => handleLinkClick(e, 'hero')} className="logo">
            <span className="logo-sparkle">✦</span> KASHISH SINGH
          </a>
          <button
            className="mobile-nav-close"
            onClick={() => setIsDrawerOpen(false)}
            aria-label="Close navigation"
          >
            <X size={24} />
          </button>
        </div>
        <nav className="mobile-menu">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => handleLinkClick(e, link.id)}
              className={`mobile-link ${activeSection === link.id ? 'active' : ''}`}
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </>
  );
};

export default Header;

import React, { useState, useEffect } from 'react';
import { User, Code2, Layers, LayoutGrid, Briefcase, Mail } from 'lucide-react';
import './Header.css';

const Header = () => {
  const [activeSection, setActiveSection] = useState('hero');

  const navLinks = [
    { id: 'about', label: 'ABOUT', Icon: User },
    { id: 'expertise', label: 'SKILLS', Icon: Code2 },
    { id: 'services', label: 'SERVICES', Icon: Layers },
    { id: 'projects', label: 'PORTFOLIO', Icon: LayoutGrid },
    { id: 'experience', label: 'EXPERIENCE', Icon: Briefcase },
    { id: 'contact', label: 'CONTACT', Icon: Mail },
  ];

  // Monitor scroll to update active nav link
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '-35% 0px -55% 0px',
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
    
    const sections = ['hero', 'about', 'expertise', 'services', 'projects', 'experience', 'contact'];
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleLinkClick = (e, id) => {
    e.preventDefault();
    
    const targetElement = document.getElementById(id);
    if (targetElement) {
      const offset = 90;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <nav className="menu">
      {navLinks.map((link) => {
        const IconComponent = link.Icon;
        return (
          <a
            key={link.id}
            href={`#${link.id}`}
            onClick={(e) => handleLinkClick(e, link.id)}
            className={activeSection === link.id ? 'active' : ''}
          >
            <IconComponent />
            <span>{link.label}</span>
          </a>
        );
      })}
    </nav>
  );
};

export default Header;

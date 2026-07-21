import React, { useState, useEffect } from 'react';
import { 
  X, 
  Search, 
  ArrowLeft, 
  CheckSquare, 
  Clock, 
  UserPlus, 
  MessageSquare, 
  ArrowRight, 
  AlertCircle, 
  Send, 
  Globe 
} from 'lucide-react';
import './TaskerDemo.css';

const TaskerDemo = ({ onClose }) => {
  const [email, setEmail] = useState('');
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [successToast, setSuccessToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  // Lock body scroll when overlay is active
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, []);

  const handleSignup = (e) => {
    e.preventDefault();
    if (!email) return;
    
    setFormSubmitted(true);
    setToastMessage(`Success! Welcome package sent to: ${email}`);
    setSuccessToast(true);
    setEmail('');
    
    setTimeout(() => {
      setSuccessToast(false);
    }, 4000);
  };

  const handleActionClick = (actionName) => {
    setToastMessage(`Action Triggered: "${actionName}" - In a live app, this opens the ${actionName} flow.`);
    setSuccessToast(true);
    setTimeout(() => {
      setSuccessToast(false);
    }, 3500);
  };

  return (
    <div className="tasker-demo-overlay">
      
      {/* 1. Control Header Bar (Developer Hub Navigation) */}
      <div className="tasker-control-bar">
        <div className="tasker-control-info">
          <span className="tasker-control-badge">Demo Mode</span>
          <span className="tasker-control-text">Tasker Product Landing Page Mockup</span>
        </div>
        <button className="tasker-close-btn" onClick={onClose} aria-label="Close demo">
          <ArrowLeft size={16} />
          Back to Portfolio
        </button>
      </div>

      {/* Toast Notification for Interactivity */}
      {successToast && (
        <div style={{
          position: 'fixed',
          bottom: '24px',
          right: '24px',
          backgroundColor: '#0f172a',
          color: '#ffffff',
          padding: '16px 24px',
          borderRadius: '12px',
          boxShadow: '0 10px 25px rgba(0,0,0,0.2)',
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          zIndex: 100002,
          borderLeft: '4px solid #0072f5',
          animation: 'taskerFadeIn 0.3s ease forwards'
        }}>
          <CheckSquare size={20} style={{ color: '#0072f5' }} />
          <span style={{ fontSize: '0.925rem', fontWeight: 600 }}>{toastMessage}</span>
          <button 
            onClick={() => setSuccessToast(false)} 
            style={{ background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer', marginLeft: '8px' }}
          >
            <X size={16} />
          </button>
        </div>
      )}

      {/* 2. Tasker Site Landing Page Wrapper */}
      <div className="tasker-landing">
        
        {/* Navbar */}
        <header className="tasker-nav">
          <div className="tasker-logo-container">
            <div className="tasker-logo-icon">T</div>
            <span>Tasker</span>
          </div>

          <ul className="tasker-nav-links">
            <li className="tasker-nav-link" onClick={() => handleActionClick('Features Navigation')}>Features</li>
            <li className="tasker-nav-link" onClick={() => handleActionClick('Solutions Navigation')}>Solutions</li>
            <li className="tasker-nav-link" onClick={() => handleActionClick('Resources Navigation')}>Resources</li>
            <li className="tasker-nav-link" onClick={() => handleActionClick('Enterprise Page')}>Enterprise</li>
            <li className="tasker-nav-link" onClick={() => handleActionClick('Pricing Page')}>Pricing</li>
          </ul>

          <div className="tasker-nav-actions">
            <button className="tasker-search-btn" onClick={() => handleActionClick('Search Bar')} aria-label="Search">
              <Search size={20} />
            </button>
            <button className="tasker-nav-btn-secondary" onClick={() => handleActionClick('Contact Sales')}>Contact Sales</button>
            <button className="tasker-nav-btn-primary" onClick={() => handleActionClick('Sign Up / Try For Free')}>Try for free</button>
          </div>
        </header>

        {/* Hero Section */}
        <section className="tasker-section tasker-hero">
          <div className="container">
            <div className="tasker-grid-2col">
              <div className="tasker-hero-content">
                <span className="tasker-tag">Productivity Platform</span>
                <h1 className="tasker-heading-hero">
                  Tasker brings all your tasks <span style={{ color: '#0072f5' }}>Teams &amp; tools</span> together
                </h1>
                <p className="tasker-text-hero">
                  Keep everything in the same place - even if your team isn't. Streamline communication, coordinate projects, and hit deadlines.
                </p>
                <form className="tasker-signup-form" onSubmit={handleSignup}>
                  <input 
                    type="email" 
                    placeholder="Enter your email address" 
                    className="tasker-input"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                  <button type="submit" className="tasker-btn-form">Sign up it's free</button>
                </form>
                <span style={{ fontSize: '0.825rem', color: '#64748b', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <AlertCircle size={14} style={{ color: '#0072f5' }} /> No credit card required. Cancel anytime.
                </span>
              </div>
              
              <div className="tasker-illustration-container">
                <img 
                  src="/assets/tasker_hero_man.png" 
                  alt="Man at desk working on a calendar and tasks dashboard" 
                  className="tasker-illustration"
                  onError={(e) => {
                    e.target.src = 'https://illustrations.popsy.co/white/working-from-home.svg';
                  }}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Trusted Clients Section */}
        <section className="tasker-trusted">
          <h2 className="tasker-trusted-title">Trusted Clients</h2>
          <p className="tasker-trusted-subtitle">
            Leading companies trust Tasker to orchestrate their day-to-day operations and deliver products faster.
          </p>
          <div className="tasker-clients-grid">
            {/* Custom high-fidelity vector style logos */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 800, fontSize: '1.25rem', color: '#1a1f36', padding: '10px 15px' }} className="tasker-client-logo">
              <span style={{ color: '#1a1f36', letterSpacing: '-0.05em' }}>VISA</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 800, fontSize: '1.25rem', color: '#1652f0', padding: '10px 15px' }} className="tasker-client-logo">
              <span style={{ color: '#1652f0' }}>coinbase</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontWeight: 700, fontSize: '1.1rem', color: '#366124', padding: '10px 15px' }} className="tasker-client-logo">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" style={{ color: '#366124' }}>
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17h-2v-2h2v2zm2.07-7.75l-.9.92C13.45 12.9 13 13.5 13 15h-2v-.5c0-1.1.45-2.1 1.17-2.83l1.24-1.26c.37-.36.59-.86.59-1.41 0-1.1-.9-2-2-2s-2 .9-2 2H7c0-2.76 2.24-5 5-5s5 2.24 5 5c0 1.04-.42 1.99-1.07 2.75z"/>
              </svg>
              <span>JOHN DEERE</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontWeight: 800, fontSize: '1.35rem', color: '#2D8CFF', padding: '10px 15px' }} className="tasker-client-logo">
              <span style={{ color: '#2D8CFF', fontStyle: 'italic' }}>zoom</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 600, fontSize: '1rem', color: '#2d3748', letterSpacing: '0.15em', padding: '10px 15px' }} className="tasker-client-logo">
              <span>GRAND HYATT</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '2px', fontWeight: 800, fontSize: '1.2rem', color: '#e53e3e', fontFamily: 'serif', padding: '10px 15px' }} className="tasker-client-logo">
              <span style={{ color: '#b91c1c', fontStyle: 'italic', letterSpacing: '-0.05em' }}>Fender</span>
            </div>
          </div>
        </section>

        {/* Features Layout: Left Intro, Right 2x2 Grid */}
        <section className="tasker-section tasker-section-alternate">
          <div className="container">
            <div className="tasker-features-layout">
              <div className="tasker-features-left">
                <span className="tasker-tag">Our Best Features</span>
                <h2 className="tasker-heading-section">Our Top Features</h2>
                <p className="tasker-text-section">
                  We provide everything you need to stay organized, allocate resources, verify deadlines, and optimize productivity benchmarks without micro-management overhead.
                </p>
                <button className="tasker-btn-action" onClick={() => handleActionClick('Features Overview')}>Get Started</button>
              </div>

              <div className="tasker-features-grid">
                
                {/* Card 1: Tasks */}
                <div className="tasker-feature-card">
                  <div className="tasker-feature-icon-wrapper tasker-f-red">
                    <CheckSquare size={22} />
                  </div>
                  <h3 className="tasker-feature-title">Tasks</h3>
                  <p className="tasker-feature-desc">
                    Organize daily tasks, log backlogs, set dependency connections, and monitor progress across team members dynamically.
                  </p>
                </div>

                {/* Card 2: Time Slots */}
                <div className="tasker-feature-card">
                  <div className="tasker-feature-icon-wrapper tasker-f-blue">
                    <Clock size={22} />
                  </div>
                  <h3 className="tasker-feature-title">Time Slots</h3>
                  <p className="tasker-feature-desc">
                    Schedule specific task durations, monitor actual execution times, and balance employee bandwidth schedules.
                  </p>
                </div>

                {/* Card 3: Onboarding */}
                <div className="tasker-feature-card">
                  <div className="tasker-feature-icon-wrapper tasker-f-green">
                    <UserPlus size={22} />
                  </div>
                  <h3 className="tasker-feature-title">Onboarding</h3>
                  <p className="tasker-feature-desc">
                    Quickly onboard new staff, assign project templates, configure roles, and align teams on goals in minutes.
                  </p>
                </div>

                {/* Card 4: Collaboration */}
                <div className="tasker-feature-card">
                  <div className="tasker-feature-icon-wrapper tasker-f-yellow">
                    <MessageSquare size={22} />
                  </div>
                  <h3 className="tasker-feature-title">Collaboration</h3>
                  <p className="tasker-feature-desc">
                    Share assets, discuss progress directly inside task subpanels, and keep files sorted in thread channels.
                  </p>
                </div>

              </div>
            </div>
          </div>
        </section>

        {/* Feature Section 1: Perform Your All Tasks At One Place */}
        <section className="tasker-section">
          <div className="container">
            <div className="tasker-grid-2col">
              <div className="tasker-illustration-container">
                <img 
                  src="/assets/tasker_hero_woman.png" 
                  alt="Woman working on laptop with floating interface panels" 
                  className="tasker-left-right-illustration"
                  onError={(e) => {
                    e.target.src = 'https://illustrations.popsy.co/white/freelancer.svg';
                  }}
                />
              </div>
              <div className="tasker-details-content">
                <span className="tasker-tag">Consolidate Workspaces</span>
                <h2 className="tasker-heading-section">Perform Your All Tasks At One Place</h2>
                <p className="tasker-text-section">
                  Stop spreading notes, briefs, and deliverables across multiple apps. Tasker gives you a unified browser layout to manage all boards, docs, calendars, and communications.
                </p>
                <button className="tasker-btn-action" onClick={() => handleActionClick('Centralize Feature Detail')}>Get Started</button>
              </div>
            </div>
          </div>
        </section>

        {/* Feature Section 2: Boost Your Productivity And Management */}
        <section className="tasker-section tasker-section-alternate">
          <div className="container">
            <div className="tasker-grid-2col">
              <div className="tasker-details-content">
                <span className="tasker-tag">Boost Velocity</span>
                <h2 className="tasker-heading-section">Boost Your Productivity And Management</h2>
                <p className="tasker-text-section">
                  Track sprint status, identify bottlenecked resources, and run reports on task velocities. Keep leadership updated automatically without manual status reports.
                </p>
                <button className="tasker-btn-action" onClick={() => handleActionClick('Productivity Feature Detail')}>Get Started</button>
              </div>
              <div className="tasker-illustration-container">
                <img 
                  src="/assets/tasker_rocket_man.png" 
                  alt="Man riding a rocket soaring high into the sky" 
                  className="tasker-left-right-illustration"
                  onError={(e) => {
                    e.target.src = 'https://illustrations.popsy.co/white/idea.svg';
                  }}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="tasker-section tasker-testimonials">
          <div className="container">
            <span className="tasker-tag">Client Reviews</span>
            <h2 className="tasker-heading-section">Check What Our Clients Think About Us</h2>
            
            <div className="tasker-testimonials-grid">
              
              {/* Testimonial 1 */}
              <div className="tasker-testimonial-card">
                <div className="tasker-t-header">
                  <div className="tasker-t-avatar" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#e0f2fe', color: '#0369a1', fontWeight: 700 }}>
                    SJ
                  </div>
                  <div className="tasker-t-info">
                    <h4>Sarah Jenkins</h4>
                    <p>VP of Operations at TechCorp</p>
                  </div>
                </div>
                <p className="tasker-t-quote">
                  "Migrating our operations to Tasker was the best decision we made this year. We consolidated three different subscription tools into this single dashboard. Our overall team efficiency has climbed by 28%."
                </p>
              </div>

              {/* Testimonial 2 */}
              <div className="tasker-testimonial-card">
                <div className="tasker-t-header">
                  <div className="tasker-t-avatar" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#fef3c7', color: '#b45309', fontWeight: 700 }}>
                    MC
                  </div>
                  <div className="tasker-t-info">
                    <h4>Michael Chen</h4>
                    <p>Engineering Director at FlowState</p>
                  </div>
                </div>
                <p className="tasker-t-quote">
                  "Tasker's time slots and task management are incredibly intuitive. It strikes the perfect balance of visual boards and granular tracking options. The onboarding process took our developers less than a day."
                </p>
              </div>

            </div>

            <div className="tasker-t-dots">
              <span className="tasker-t-dot active"></span>
              <span className="tasker-t-dot" onClick={() => handleActionClick('Testimonial Page 2')}></span>
              <span className="tasker-t-dot" onClick={() => handleActionClick('Testimonial Page 3')}></span>
              <span className="tasker-t-dot" onClick={() => handleActionClick('Testimonial Page 4')}></span>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="tasker-footer-demo">
          <div className="container">
            <div className="tasker-footer-grid">
              <div className="tasker-footer-brand">
                <h3>
                  <span className="tasker-logo-icon" style={{ display: 'inline-flex', width: '26px', height: '26px', fontSize: '1.1rem' }}>T</span>
                  <span>Tasker</span>
                </h3>
                <p>Tasker coordinates tasks, teams, and tools in one central workspace. Build transparency and execute projects with confidence.</p>
                <div className="tasker-footer-socials">
                  <span className="tasker-social-icon" onClick={() => handleActionClick('Twitter Link')} style={{ cursor: 'pointer' }}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
                  </span>
                  <span className="tasker-social-icon" onClick={() => handleActionClick('LinkedIn Link')} style={{ cursor: 'pointer' }}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
                  </span>
                  <span className="tasker-social-icon" onClick={() => handleActionClick('GitHub Link')} style={{ cursor: 'pointer' }}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>
                  </span>
                  <span className="tasker-social-icon" onClick={() => handleActionClick('Web Link')} style={{ cursor: 'pointer' }}><Globe size={18} /></span>
                </div>
              </div>

              <div className="tasker-footer-col">
                <h4>Product</h4>
                <ul className="tasker-footer-links">
                  <li><a href="#features" onClick={(e) => { e.preventDefault(); handleActionClick('Features Link'); }}>Features</a></li>
                  <li><a href="#integrations" onClick={(e) => { e.preventDefault(); handleActionClick('Integrations Link'); }}>Integrations</a></li>
                  <li><a href="#pricing" onClick={(e) => { e.preventDefault(); handleActionClick('Pricing Link'); }}>Pricing Plans</a></li>
                  <li><a href="#security" onClick={(e) => { e.preventDefault(); handleActionClick('Security Link'); }}>Security Protocols</a></li>
                </ul>
              </div>

              <div className="tasker-footer-col">
                <h4>Company</h4>
                <ul className="tasker-footer-links">
                  <li><a href="#about" onClick={(e) => { e.preventDefault(); handleActionClick('About Link'); }}>About Us</a></li>
                  <li><a href="#careers" onClick={(e) => { e.preventDefault(); handleActionClick('Careers Link'); }}>Careers</a></li>
                  <li><a href="#press" onClick={(e) => { e.preventDefault(); handleActionClick('Press Link'); }}>Press Kit</a></li>
                  <li><a href="#blog" onClick={(e) => { e.preventDefault(); handleActionClick('Blog Link'); }}>Inside Blog</a></li>
                </ul>
              </div>

              <div className="tasker-footer-col">
                <h4>Resources</h4>
                <ul className="tasker-footer-links">
                  <li><a href="#docs" onClick={(e) => { e.preventDefault(); handleActionClick('Docs Link'); }}>Documentation</a></li>
                  <li><a href="#help" onClick={(e) => { e.preventDefault(); handleActionClick('Help Link'); }}>Help Center</a></li>
                  <li><a href="#community" onClick={(e) => { e.preventDefault(); handleActionClick('Community Link'); }}>Community Hub</a></li>
                  <li><a href="#contact" onClick={(e) => { e.preventDefault(); handleActionClick('Contact Sales'); }}>Contact Sales</a></li>
                </ul>
              </div>
            </div>

            <div className="tasker-footer-bottom">
              <p>&copy; {new Date().getFullYear()} Tasker Inc. Designed for showcase demonstration purposes.</p>
              <p style={{ display: 'flex', gap: '20px' }}>
                <a href="#privacy" onClick={(e) => { e.preventDefault(); handleActionClick('Privacy Policy'); }}>Privacy Policy</a>
                <a href="#terms" onClick={(e) => { e.preventDefault(); handleActionClick('Terms of Service'); }}>Terms of Service</a>
              </p>
            </div>
          </div>
        </footer>

      </div>
    </div>
  );
};

export default TaskerDemo;

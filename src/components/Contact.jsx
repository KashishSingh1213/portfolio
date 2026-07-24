import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Loader } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [errors, setErrors] = useState({
    name: false,
    email: false,
    subject: false,
    message: false
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [toastType, setToastType] = useState('success'); // 'success' | 'error'

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error on change
    setErrors(prev => ({ ...prev, [name]: false }));
  };

  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Perform validation
    const newErrors = {
      name: formData.name.trim() === '',
      email: formData.email.trim() === '' || !validateEmail(formData.email),
      subject: formData.subject.trim() === '',
      message: formData.message.trim() === ''
    };

    setErrors(newErrors);

    // If any error exists, stop submission
    if (Object.values(newErrors).some(err => err)) {
      triggerToast('Please fill out all fields correctly.', 'error');
      return;
    }

    // Process Submission using Web3Forms
    setIsSubmitting(true);
    
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: "7a4cd41b-1f34-4bdf-a92f-83858f3a549b",
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
        }),
      });

      const result = await response.json();

      if (result.success) {
        triggerToast('Your message has been sent successfully!', 'success');
        // Reset Form
        setFormData({
          name: '',
          email: '',
          subject: '',
          message: ''
        });
      } else {
        triggerToast('Failed to send message.', 'error');
      }
    } catch (error) {
      triggerToast('Something went wrong. Please try again later.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const triggerToast = (message, type = 'success') => {
    setToastMessage(message);
    setToastType(type);
    setShowToast(true);
    setTimeout(() => {
      setShowToast(false);
    }, 4000);
  };

  return (
    <section id="contact" className="contact-section scroll-offset">
      <div className="container">
        <div className="section-header text-center">
          <span className="section-tag">Get In Touch</span>
          <h2 className="section-title">Let's Build Something Amazing Together</h2>
          <div className="title-underline"></div>
        </div>

        <div className="contact-grid">
          {/* Contact Details pane */}
          <div className="contact-info-panel">
            <h3>Connect with Me</h3>
            <p>
              Feel free to reach out for project discussions, job opportunities, freelancing inquiries, or technical collaborations. I'll get back to you within 24 hours.
            </p>
            
            <div className="contact-details">
              <a href="mailto:singhkashish364@gmail.com" className="contact-card">
                <div className="contact-card-icon">
                  <Mail size={18} />
                </div>
                <div className="contact-card-text">
                  <span>Email Me</span>
                  <h4>singhkashish364@gmail.com</h4>
                </div>
              </a>

              <a href="tel:+918707773540" className="contact-card">
                <div className="contact-card-icon">
                  <Phone size={18} />
                </div>
                <div className="contact-card-text">
                  <span>Call / WhatsApp</span>
                  <h4>+91 87077 73540</h4>
                </div>
              </a>

              <a href="https://github.com/KashishSingh1213" target="_blank" rel="noopener noreferrer" className="contact-card">
                <div className="contact-card-icon">
                  {/* Inline GitHub */}
                  <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
                  </svg>
                </div>
                <div className="contact-card-text">
                  <span>Open Source Portfolio</span>
                  <h4>github.com/KashishSingh1213</h4>
                </div>
              </a>

              <a href="https://www.linkedin.com/in/kashish-singh-705263300/" target="_blank" rel="noopener noreferrer" className="contact-card">
                <div className="contact-card-icon">
                  {/* Inline LinkedIn */}
                  <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                    <rect x="2" y="9" width="4" height="12"></rect>
                    <circle cx="4" cy="4" r="2"></circle>
                  </svg>
                </div>
                <div className="contact-card-text">
                  <span>Professional Network</span>
                  <h4>linkedin.com/in/kashish-singh</h4>
                </div>
              </a>

              <div className="contact-card no-click">
                <div className="contact-card-icon">
                  <MapPin size={18} />
                </div>
                <div className="contact-card-text">
                  <span>Current Location</span>
                  <h4>Mumbai, India</h4>
                </div>
              </div>
            </div>
          </div>

          {/* Message Form panel */}
          <div className="contact-form-panel glass-card">
            <h3>Send a Message</h3>
            <form onSubmit={handleSubmit} noValidate>
              <div className="form-row">
                <div className={`form-group ${errors.name ? 'invalid' : ''}`}>
                  <label htmlFor="form_name">Full Name</label>
                  <input 
                    type="text" 
                    id="form_name" 
                    name="name" 
                    value={formData.name}
                    onChange={handleChange}
                    required 
                    placeholder="John Doe"
                  />
                  <span className="error-msg">Please enter your name.</span>
                </div>
                
                <div className={`form-group ${errors.email ? 'invalid' : ''}`}>
                  <label htmlFor="form_email">Email Address</label>
                  <input 
                    type="email" 
                    id="form_email" 
                    name="email" 
                    value={formData.email}
                    onChange={handleChange}
                    required 
                    placeholder="john@example.com"
                  />
                  <span className="error-msg">Please enter a valid email address.</span>
                </div>
              </div>

              <div className={`form-group ${errors.subject ? 'invalid' : ''}`}>
                <label htmlFor="form_subject">Subject</label>
                <input 
                  type="text" 
                  id="form_subject" 
                  name="subject" 
                  value={formData.subject}
                  onChange={handleChange}
                  required 
                  placeholder="Project Discussion"
                />
                <span className="error-msg">Please enter a subject.</span>
              </div>

              <div className={`form-group ${errors.message ? 'invalid' : ''}`}>
                <label htmlFor="form_message">Your Message</label>
                <textarea 
                  id="form_message" 
                  name="message" 
                  value={formData.message}
                  onChange={handleChange}
                  rows="5" 
                  required 
                  placeholder="Tell me about your project..."
                />
                <span className="error-msg">Please enter your message.</span>
              </div>

              <button 
                type="submit" 
                className={`btn btn-primary submit-btn ${isSubmitting ? 'loading' : ''}`}
                disabled={isSubmitting}
              >
                <span className="btn-text">
                  <Send size={16} style={{ display: 'inline', marginRight: '8px', verticalAlign: 'middle' }} />
                  Send Message
                </span>
                <span className="btn-loader">
                  <Loader size={16} className="fa-spin" style={{ display: 'inline', marginRight: '8px', verticalAlign: 'middle' }} />
                  Sending...
                </span>
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Floating Toast Notification */}
      {showToast && (
        <div id="toastContainer">
          <div className={`toast ${toastType === 'success' ? 'toast-success' : 'toast-error'}`}>
            <span>{toastMessage}</span>
          </div>
        </div>
      )}
    </section>
  );
};

export default Contact;

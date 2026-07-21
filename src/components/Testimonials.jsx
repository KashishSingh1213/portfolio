import React from 'react';
import { Quote } from 'lucide-react';

const Testimonials = () => {
  const list = [
    {
      text: "Kashish delivered the project before deadline with exceptional quality. His full-stack engineering expertise combined with his proactive problem-solving made working together an absolute breeze.",
      author: "Tech Lead",
      company: "Grizon Partner Project",
      avatarInitials: "TL"
    },
    {
      text: "Excellent communication and modern development skills. He effortlessly integrated ChatGPT assistant features and API services, elevating our standard product to new heights.",
      author: "Product Owner",
      company: "Startup Client",
      avatarInitials: "PO"
    },
    {
      text: "Highly recommended for Full Stack and AI projects. Kashish is incredibly responsive, writes extremely clean code, and understands modern AI requirements like RAG and vector indices.",
      author: "Founder",
      company: "AI Platform Agency",
      avatarInitials: "FN"
    },
  ];

  // Double the list for seamless infinite marquee loop
  const marqueeList = [...list, ...list];

  return (
    <section className="testimonials-section scroll-offset">
      <div className="container">
        <div className="section-header text-center">
          <span className="section-tag">Reviews</span>
          <h2 className="section-title">Testimonials</h2>
          <div className="title-underline"></div>
        </div>

        <div className="testimonials-marquee-container">
          <div className="testimonials-marquee-track">
            {marqueeList.map((slide, index) => (
              <div key={index} className="testimonial-marquee-card">
                <div className="testimonial-marquee-card-header">
                  <div className="testimonial-marquee-avatar">
                    {slide.avatarInitials}
                  </div>
                  <div className="testimonial-marquee-author-info">
                    <h4>{slide.author}</h4>
                    <span>{slide.company}</span>
                  </div>
                  <div className="testimonial-marquee-quote-icon">
                    <Quote size={20} />
                  </div>
                </div>
                <p className="testimonial-marquee-text">"{slide.text}"</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

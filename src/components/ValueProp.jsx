import React from 'react';
import { 
  Code2, 
  MonitorSmartphone, 
  Zap, 
  Brain, 
  Search, 
  Lock, 
  Palette, 
  HeartHandshake 
} from 'lucide-react';

const ValueProp = () => {
  const valuesList = [
    { 
      title: 'Clean Code', 
      desc: 'Readable, scalable, and fully documented source code built on SOLID design principles.',
      icon: Code2
    },
    { 
      title: 'Responsive Design', 
      desc: 'Seamless adaptability on all screen sizes, ensuring great UI/UX for mobile and desktop alike.',
      icon: MonitorSmartphone
    },
    { 
      title: 'Fast Delivery', 
      desc: 'Efficient agile workflows resulting in rapid turnaround times without sacrificing build quality.',
      icon: Zap
    },
    { 
      title: 'AI Expertise', 
      desc: 'Proven capacity to implement LLMs, vector search databases, and dynamic Agentic behaviors.',
      icon: Brain
    },
    { 
      title: 'SEO Friendly Websites', 
      desc: 'Semantic page architectures and meta configurations guaranteeing high search engine ranking potential.',
      icon: Search
    },
    { 
      title: 'Secure Backend', 
      desc: 'Safeguarded database connections, robust input sanitization, and reliable JWT credentials.',
      icon: Lock
    },
    { 
      title: 'Modern UI/UX', 
      desc: 'Stunning aesthetic visuals incorporating glassmorphism, gradients, and micro-animations.',
      icon: Palette
    },
    { 
      title: 'Long-Term Support', 
      desc: 'Reliable project support, hosting help, code updates, and ongoing architectural assistance.',
      icon: HeartHandshake
    },
  ];

  return (
    <section className="value-section scroll-offset">
      <div className="container">
        <div className="section-header text-center">
          <span className="section-tag">Value Proposition</span>
          <h2 className="section-title">Why Work With Me?</h2>
          <div className="title-underline"></div>
        </div>

        <div className="value-grid">
          {valuesList.map((val, index) => {
            const IconComponent = val.icon;
            return (
              <div key={index} className="value-card">
                <div className="value-icon">
                  <IconComponent size={20} />
                </div>
                <h4>{val.title}</h4>
                <p>{val.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ValueProp;

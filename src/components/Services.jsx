import React, { useEffect, useRef } from 'react';
import { Globe, Atom, Laptop, Bot, ShieldAlert, Gauge, Smartphone } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Services = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      // Select all lucide icons in the bento cards
      const svgs = gsap.utils.toArray('.svc-icon-wrap svg');

      svgs.forEach((svg, i) => {
        const paths = svg.querySelectorAll('path, circle, rect, line, polyline, polygon');
        
        // 1. Setup SVG Draw Animation (Stroke Animation)
        // We set a large dash array that will cover most icon paths
        gsap.set(paths, { strokeDasharray: 300, strokeDashoffset: 300, fill: 'transparent' });

        // 2. Animate the stroke (SVG Draw / Path Animation)
        gsap.to(paths, {
          strokeDashoffset: 0,
          duration: 2,
          ease: 'power2.inOut',
          stagger: 0.1,
          scrollTrigger: {
            trigger: svg,
            start: 'top 90%',
            toggleActions: 'play none none none'
          }
        });

        // 3. SVG Fill Animation / Logo Reveal effect
        // We fill it with a soft accent color after it draws
        gsap.to(paths, {
          fill: 'rgba(59, 130, 246, 0.2)', // Soft blue fill
          duration: 1.5,
          delay: 1.5,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: svg,
            start: 'top 90%',
            toggleActions: 'play none none none'
          }
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);
  const servicesList = [
    {
      id: 'ai-int',
      title: 'AI Integration',
      desc: 'Seamlessly integrate ChatGPT, custom AI assistants, complex RAG systems, smart context-aware chatbots, and OpenAI APIs directly into your software for next-level automation.',
      icon: Bot,
      wide: true,
      tags: ['LangChain', 'RAG', 'OpenAI', 'FastAPI'],
      diagram: (
        <div className="diag-ai-int">
          <div className="mock-chat">
            <div className="bubble bubble-user">🔍 embed user query</div>
            <div className="bubble bubble-ai">⚡ RAG context retrieved</div>
            <div className="bubble bubble-user">✏️ refine output...</div>
            <div className="bubble bubble-ai">✦ Final AI response</div>
          </div>
        </div>
      ),
    },
    {
      id: 'web-dev',
      title: 'Website Development',
      desc: 'Professional, fast, responsive and SEO-friendly websites built with the best semantic practices for great core web vitals.',
      icon: Globe,
      wide: false,
      tags: ['HTML', 'CSS', 'SEO'],
      diagram: (
        <div className="diag-web-dev">
          <div className="mock-browser">
            <div className="mb-bar">
              <span className="b-dot"></span>
              <span className="b-dot"></span>
              <span className="b-dot"></span>
            </div>
            <div className="mb-content">
              <div className="mb-rect"></div>
              <div className="mb-flex">
                <div className="mb-square"></div>
                <div className="mb-square"></div>
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 'full-stack',
      title: 'Full Stack Development',
      desc: 'Complete end-to-end web applications using React, Node.js, Express, PostgreSQL, or MongoDB with scalable systems and secure databases.',
      icon: Laptop,
      wide: false,
      tags: ['React', 'Node.js', 'MongoDB'],
      diagram: (
        <div className="diag-full-stack">
          <div className="mock-stack">
            <div className="stack-layer layer-front">React Frontend</div>
            <div className="stack-connector"></div>
            <div className="stack-layer layer-mid">Express API</div>
            <div className="stack-connector"></div>
            <div className="stack-layer layer-back">MongoDB</div>
          </div>
        </div>
      ),
    },
    {
      id: 'react-dev',
      title: 'React Development',
      desc: 'Modern frontend applications with clean interactive UI, robust state management, modular components, and highly optimised rendering speeds. Built for scale and performance.',
      icon: Atom,
      wide: true,
      tags: ['React', 'Redux', 'TypeScript', 'Vite'],
      diagram: (
        <div className="diag-react-dev">
          <div className="mock-atom">
            <span className="orbit-line o1"></span>
            <span className="orbit-line o2"></span>
            <span className="orbit-line o3"></span>
            <span className="atom-nucleus"></span>
          </div>
        </div>
      ),
    },
    {
      id: 'api-dev',
      title: 'API Development',
      desc: 'Design secure REST APIs using FastAPI or Express, complete with JWT authentication, role-based access controls, robust validation, and full database operations at scale.',
      icon: ShieldAlert,
      wide: true,
      tags: ['FastAPI', 'Express', 'JWT', 'REST'],
      diagram: (
        <div className="diag-api-dev">
          <div className="mock-api-stack">
            <div className="mock-api">
              <span className="api-badge method-post">POST</span>
              <span className="api-path">/api/v1/agent</span>
              <span className="api-status ok">201</span>
            </div>
            <div className="mock-api">
              <span className="api-badge method-get">GET</span>
              <span className="api-path">/api/v1/users</span>
              <span className="api-status ok">200</span>
            </div>
            <div className="mock-api">
              <span className="api-badge method-del">DEL</span>
              <span className="api-path">/api/v1/session</span>
              <span className="api-status ok">204</span>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 'web-opt',
      title: 'Website Optimisation',
      desc: 'Drastically improve loading speeds, SEO rankings, cross-browser responsiveness, accessibility, and overall user experience ratings.',
      icon: Gauge,
      wide: false,
      tags: ['Lighthouse', 'SEO', 'A11y'],
      diagram: (
        <div className="diag-web-opt">
          <div className="mock-opt">
            <div className="opt-circle">
              <span className="opt-score">100</span>
              <span className="opt-label">Performance</span>
            </div>
            <div className="opt-metric-row">
              <div className="opt-metric">
                <span className="opt-metric-score">98</span>
                <span className="opt-metric-label">SEO</span>
              </div>
              <div className="opt-metric">
                <span className="opt-metric-score">100</span>
                <span className="opt-metric-label">A11y</span>
              </div>
              <div className="opt-metric">
                <span className="opt-metric-score">95</span>
                <span className="opt-metric-label">Best P.</span>
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 'app-dev',
      title: 'App Development',
      desc: 'Cross-platform mobile applications built with React Native and Expo. Deliver smooth native-feel experiences on both iOS and Android with a single codebase, push notifications, offline support, and app store deployment.',
      icon: Smartphone,
      wide: true,
      tags: ['React Native', 'Expo', 'iOS', 'Android', 'Firebase'],
      diagram: (
        <div className="diag-app-dev">
          <div className="mock-phone">
            <div className="phone-shell">
              <div className="phone-notch"></div>
              <div className="phone-screen">
                <div className="phone-status-bar">
                  <span className="phone-time">9:41</span>
                  <span className="phone-icons">▲ ◀</span>
                </div>
                <div className="phone-app-bar">MyApp</div>
                <div className="phone-content">
                  <div className="phone-card-block"></div>
                  <div className="phone-card-block sm"></div>
                  <div className="phone-row-blocks">
                    <div className="phone-mini-block"></div>
                    <div className="phone-mini-block accent"></div>
                    <div className="phone-mini-block"></div>
                  </div>
                </div>
              </div>
            </div>
            <div className="phone-badges">
              <span className="platform-badge ios">iOS</span>
              <span className="platform-badge android">Android</span>
            </div>
          </div>
        </div>
      ),
    },
  ];

  return (
    <section id="services" className="services-section scroll-offset" ref={sectionRef}>
      <div className="container">
        <div className="section-header text-center">
          <span className="section-tag">What I Do</span>
          <h2 className="section-title">Services I Offer</h2>
          <div className="title-underline"></div>
        </div>

        <div className="services-bento-grid">
          {servicesList.map((service) => {
            const IconComponent = service.icon;
            return (
              <div
                key={service.id}
                className={`service-bento-card bento-${service.id} ${service.wide ? 'bento-wide' : 'bento-small'}`}
              >
                {/* Visual Panel */}
                <div className="svc-visual-panel">
                  {service.diagram}
                </div>

                {/* Text Panel */}
                <div className="svc-text-panel">
                  <div className="svc-icon-wrap">
                    <IconComponent size={22} />
                  </div>
                  <h3 className="svc-title">{service.title}</h3>
                  <p className="svc-desc">{service.desc}</p>
                  <div className="svc-tags">
                    {service.tags.map((tag) => (
                      <span key={tag} className="svc-tag">{tag}</span>
                    ))}
                  </div>
                </div>

                {/* Hover accent line */}
                <div className="svc-accent-line"></div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;

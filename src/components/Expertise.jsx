import React, { useState } from 'react';
import { Cpu, Monitor, Server, Database, Cloud, Link2, GitBranch, Search, BrainCircuit, Sparkles, Terminal, ShieldAlert, Key, MessageSquare, Table, Flame, Compass, HelpCircle, HardDrive, RefreshCw } from 'lucide-react';
import gsap from 'gsap';

const Expertise = () => {
  const [activeTab, setActiveTab] = useState('ai-tab');
  const containerRef = React.useRef(null);

  React.useEffect(() => {
    let ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.skill-card');
      if (cards.length === 0) return;
      
      const half = Math.ceil(cards.length / 2);
      const topHalf = cards.slice(0, half);
      const leftHalf = cards.slice(half);

      const tl = gsap.timeline();

      // Animate top half (top to bottom)
      tl.fromTo(topHalf, 
        { y: -100, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out' }
      )
      // Animate left half (left to right)
      .fromTo(leftHalf, 
        { x: -100, opacity: 0 }, 
        { x: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out' },
        "<" // Start at the same time as the previous animation
      );

    }, containerRef);

    return () => ctx.revert();
  }, [activeTab]);

  const tabs = [
    { id: 'ai-tab', label: 'AI & GenAI', icon: Cpu },
    { id: 'frontend-tab', label: 'Frontend', icon: Monitor },
    { id: 'backend-tab', label: 'Backend', icon: Server },
    { id: 'db-tab', label: 'Databases', icon: Database },
    { id: 'cloud-tab', label: 'Cloud & DevOps', icon: Cloud },
  ];

  const skillData = {
    'ai-tab': [
      { name: 'OpenAI API', desc: 'Structured outputs, function calling, fine-tuning configurations, and embeddings integration.', icon: Cpu },
      { name: 'LangChain', desc: 'Building complex chains, memory systems, agents, and orchestrating LLM tool bindings.', icon: Link2 },
      { name: 'LangGraph', desc: 'Creating stateful, multi-agent cooperative workflows and cyclical agent architectures.', icon: GitBranch },
      { name: 'RAG Applications', desc: 'Retrieval-Augmented Generation, vector embeddings, chunking strategies, and hybrid search pipelines.', icon: Search },
      { name: 'Agentic AI', desc: 'Designing autonomous agents capable of tool usage, reasoning, planning, and task execution.', icon: BrainCircuit },
      { name: 'Prompt Engineering', desc: 'Few-shot learning, chain-of-thought prompting, system prompt design, and prompt security.', icon: Sparkles },
      { name: 'MCP (Model Context Protocol)', desc: 'Implementing protocol specifications to connect LLMs securely with local/remote data sources.', icon: Terminal },
      { name: 'LLM Integration', desc: 'Configuring and orchestrating multiple models like GPT-4o, Claude 3.5, and local Llama options.', icon: Cpu },
    ],
    'frontend-tab': [
      { name: 'React.js', desc: 'State management (Redux, Context API), custom hooks, component lifecycles, and performance tuning.', icon: Monitor },
      { name: 'HTML5 & CSS3', desc: 'Semantic layout architectures, variables, CSS Grid/Flexbox, and ARIA web accessibility standards.', icon: Code },
      { name: 'Tailwind CSS', desc: 'Rapid utility-first styling, component theme creation, and optimized stylesheet sizes.', icon: Sparkles },
      { name: 'JavaScript (ES6+)', desc: 'Async/await structures, promises, modular JS patterns, closures, and DOM manipulation.', icon: Terminal },
      { name: 'Responsive Design', desc: 'Mobile-first fluid layouts that scale seamlessly across smartphones, tablets, and desktops.', icon: Monitor },
      { name: 'GSAP', desc: 'Advanced timeline-based scroll animations, smooth canvas bindings, and morphing vectors.', icon: Sparkles },
      { name: 'Framer Motion', desc: 'Interactive page transitions, hover/active element states, and smooth reactive components.', icon: Sparkles },
    ],
    'backend-tab': [
      { name: 'Node.js & Express', desc: 'Event-driven, non-blocking I/O programming, routing middleware, and server orchestration.', icon: Server },
      { name: 'FastAPI', desc: 'High-performance Python APIs, Pydantic data validation, async route execution, and auto Swagger docs.', icon: Terminal },
      { name: 'REST APIs', desc: 'Designing scalable API contracts with clean HTTP methods, status codes, and JSON schemes.', icon: Cpu },
      { name: 'JWT Authentication', desc: 'Secure stateless login, token signing, verification middleware, and refresh/access token architectures.', icon: Key },
      { name: 'WebSockets', desc: 'Real-time bidirectional communication channels for chat systems and live disaster tracking grids.', icon: MessageSquare },
      { name: 'Microservices', desc: 'Decoupled backend service architectures with light message passing and independent scaling.', icon: Cpu },
    ],
    'db-tab': [
      { name: 'PostgreSQL', desc: 'Relational schema design, complex JOIN optimization, indices, and transactional reliability.', icon: Table },
      { name: 'MongoDB', desc: 'NoSQL document structuring, aggregation pipelines, dynamic schemas, and high write throughput.', icon: Database },
      { name: 'Redis', desc: 'High-speed key-value cache, session store, broker queues, and in-memory rate limiting.', icon: RefreshCw },
      { name: 'Firebase', desc: 'Real-time document storage, cloud firestore triggers, authentication, and static asset hosting.', icon: Flame },
      { name: 'pgVector', desc: 'Storing high-dimensional vector embeddings in PostgreSQL and performing rapid cosine similarity searches.', icon: Compass },
    ],
    'cloud-tab': [
      { name: 'Docker', desc: 'Containerizing applications, writing Dockerfiles, and orchestrating multi-container builds with Compose.', icon: HardDrive },
      { name: 'AWS', desc: 'Deploying virtual machines on EC2, file storage via S3, and cloud network architecture management.', icon: Cloud },
      { name: 'Git & GitHub', desc: 'Version control management, CI/CD automated pipelines via GitHub Actions, and issue tracking.', icon: GitBranch },
      { name: 'VPS Hosting', desc: 'Configuring Linux instances (Ubuntu/Debian) on cloud providers, security policies, and firewalls.', icon: Server },
      { name: 'Nginx', desc: 'Reverse proxy implementation, SSL termination, load balancing, and high-performance web routing.', icon: RefreshCw },
    ],
  };

  return (
    <section id="expertise" className="expertise-section scroll-offset" ref={containerRef}>
      <div className="container">
        <div className="section-header text-center">
          <span className="section-tag">My Toolkit</span>
          <h2 className="section-title">Technical Expertise</h2>
          <div className="title-underline"></div>
        </div>

        {/* Tab Buttons */}
        <div className="expertise-tabs">
          {tabs.map((tab) => {
            const IconComponent = tab.icon;
            return (
              <button
                key={tab.id}
                className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                <IconComponent size={16} />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Tab Panels */}
        <div className="tab-content-container">
          {tabs.map((tab) => {
            if (activeTab !== tab.id) return null;
            return (
              <div key={tab.id} id={tab.id} className="tab-panel active">
                <div className="expertise-grid">
                  {skillData[tab.id].map((skill, index) => {
                    const SkillIcon = skill.icon || Cpu;
                    return (
                      <div key={index} className="skill-card">
                        <div className="skill-icon">
                          <SkillIcon size={20} />
                        </div>
                        <h4>{skill.name}</h4>
                        <p>{skill.desc}</p>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

// Fallback Code icon if not loaded elsewhere
const Code = ({ size }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>
);

export default Expertise;

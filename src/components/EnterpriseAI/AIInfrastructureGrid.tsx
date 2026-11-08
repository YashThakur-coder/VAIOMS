import React from 'react';
import { motion } from 'framer-motion';
import { Bot, Cpu, Database, Eye, MessageSquare, Network, Repeat, TrendingUp, Sparkles, BookOpen } from 'lucide-react';
import HighlightText from '../HighlightText';

const fadeUpVariant: any = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const AIInfrastructureGrid: React.FC = () => {
  const capabilities = [
    {
      icon: <Bot size={28} color="#00D4FF" />,
      title: "AI AGENTS",
      desc: "Autonomous AI agents capable of planning, reasoning and executing complex multi-step enterprise workflows across disparate systems."
    },
    {
      icon: <Sparkles size={28} color="#00FF9D" />,
      title: "GENERATIVE AI",
      desc: "Enterprise-grade LLMs tailored for content generation, coding assistance, enterprise search, and intelligent knowledge retrieval."
    },
    {
      icon: <Cpu size={28} color="#00D4FF" />,
      title: "MACHINE LEARNING",
      desc: "Custom ML models engineered for dynamic forecasting, process optimization, and intelligent algorithmic predictions."
    },
    {
      icon: <Eye size={28} color="#00FF9D" />,
      title: "COMPUTER VISION",
      desc: "Advanced image recognition, OCR, real-time surveillance analytics, quality inspection, and high-speed object detection."
    },
    {
      icon: <MessageSquare size={28} color="#00D4FF" />,
      title: "NATURAL LANGUAGE PROCESSING",
      desc: "Conversational chatbots, semantic search engines, speech recognition, and context-aware enterprise knowledge assistants."
    },
    {
      icon: <Network size={28} color="#00FF9D" />,
      title: "AI APIs",
      desc: "High-throughput, ultra-low-latency enterprise APIs for NLP, Vision, Speech, Translation, and custom vector embeddings."
    },
    {
      icon: <Repeat size={28} color="#00D4FF" />,
      title: "AI AUTOMATION",
      desc: "Intelligent workflow automation deeply integrated with ERP, CRM, HRMS, and legacy enterprise core applications."
    },
    {
      icon: <TrendingUp size={28} color="#00FF9D" />,
      title: "PREDICTIVE INTELLIGENCE",
      desc: "Demand forecasting, proactive predictive maintenance, automated anomaly detection, and accurate business forecasting."
    },
    {
      icon: <Database size={28} color="#00D4FF" />,
      title: "RECOMMENDATION ENGINE",
      desc: "Hyper-personalized customer recommendation algorithms and intelligent product matching engines for enterprise scale."
    },
    {
      icon: <BookOpen size={28} color="#00FF9D" />,
      title: "ENTERPRISE KNOWLEDGE AI",
      desc: "RAG-based enterprise search, semantic document intelligence, and real-time proprietary knowledge retrieval."
    }
  ];

  return (
    <section className="section-padding" style={{ position: 'relative', background: 'rgba(10,10,12,0.4)', borderTop: '1px solid rgba(255,255,255,0.05)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
      <div className="container">
        <motion.div variants={fadeUpVariant} initial="hidden" whileInView="show" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h4 style={{ color: '#00D4FF', fontSize: '0.85rem', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '1rem' }}>SECTION 2 • CORE CAPABILITIES</h4>
          <h2 className="heading-lg" style={{ marginBottom: '1.5rem' }}>
            <HighlightText text="AI" /> <span className="glow-text-cyan">INFRASTRUCTURE</span>
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', maxWidth: '700px', margin: '0 auto', lineHeight: 1.6 }}>
            An enterprise-grade, highly modular artificial intelligence ecosystem engineered for massive scale, reliability, and security.
          </p>
        </motion.div>

        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}
        >
          {capabilities.map((c, i) => (
            <motion.div 
              key={i} 
              variants={fadeUpVariant} 
              className="dark-card"
              style={{
                position: 'relative',
                padding: '2.5rem 2rem',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                borderRadius: '16px',
                background: 'linear-gradient(145deg, rgba(20,20,25,0.6) 0%, rgba(10,10,12,0.8) 100%)',
                overflow: 'hidden',
                transition: 'all 0.3s ease'
              }}
            >
              {/* Subtle top neon accent line */}
              <div style={{ position: 'absolute', top: 0, left: '10%', right: '10%', height: '1px', background: i % 2 === 0 ? 'linear-gradient(90deg, transparent, #00D4FF, transparent)' : 'linear-gradient(90deg, transparent, #00FF9D, transparent)' }} />
              
              <div style={{ marginBottom: '1.5rem', display: 'inline-block', padding: '12px', background: 'rgba(255,255,255,0.03)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
                {c.icon}
              </div>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem', fontWeight: 700, letterSpacing: '1px', color: '#FFF' }}>
                <HighlightText text={c.title} />
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.6 }}>
                <HighlightText text={c.desc} />
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default AIInfrastructureGrid;

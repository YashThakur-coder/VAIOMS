import React from 'react';
import { motion } from 'framer-motion';
import { Lock, Search, MessageSquare, Sliders, Cpu, ShieldCheck, GitMerge, Database, ArrowDown } from 'lucide-react';
import HighlightText from '../HighlightText';
import VisualFrame from '../Media/VisualFrame';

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

const GenerativeAIPlatform: React.FC = () => {
  const pipelineSteps = [
    { label: "Enterprise Users", desc: "Authenticated corporate identity & role access" },
    { label: "AI Gateway", desc: "Rate limiting, governance & audit logging" },
    { label: "LLMs", desc: "Private foundation models (GPT-4, Claude, Llama 3)" },
    { label: "Prompt Engineering", desc: "System prompts, guardrails & injection defense" },
    { label: "Vector Database", desc: "High-dimensional embeddings (Pinecone, Milvus)" },
    { label: "Knowledge Base", desc: "Proprietary enterprise documents & data lakes" },
    { label: "Enterprise Applications", desc: "ERP, CRM, HRMS & custom business logic" }
  ];

  const features = [
    { icon: <Lock size={26} color="#00D4FF" />, title: "Private GPT", desc: "Sovereign, air-gapped LLM deployments operating entirely within your private cloud firewall with zero external data telemetry." },
    { icon: <Search size={26} color="#00FF9D" />, title: "Enterprise Search", desc: "Semantic retrieval augmented generation (RAG) scanning millions of corporate documents, contracts, and emails in milliseconds." },
    { icon: <MessageSquare size={26} color="#00D4FF" />, title: "Knowledge Chat", desc: "Context-aware conversational interfaces trained on your proprietary internal SOPs, technical manuals, and product databases." },
    { icon: <Sliders size={26} color="#00FF9D" />, title: "Prompt Engineering", desc: "Centralized prompt management studio with automated versioning, token optimization, and security guardrail enforcement." },
    { icon: <Cpu size={26} color="#00D4FF" />, title: "Fine-Tuning", desc: "Continuous parameter fine-tuning (LoRA / QLoRA) on domain-specific datasets to align foundation model output with brand voice." },
    { icon: <ShieldCheck size={26} color="#00FF9D" />, title: "Secure AI", desc: "Military-grade encryption, PII/PHI data redaction, real-time toxicity filtering, and SOC2 Type II compliance controls." },
    { icon: <GitMerge size={26} color="#00D4FF" />, title: "Multi-Agent Workflows", desc: "Orchestrate collaborative networks of specialized AI agents that debate, verify, and execute complex business processes." },
    { icon: <Database size={26} color="#00FF9D" />, title: "Context Memory", desc: "Persistent cross-session semantic memory architectures enabling AI assistants to recall historical project decisions over months." }
  ];

  return (
    <section className="section-padding" style={{ position: 'relative', background: 'rgba(12,12,16,0.5)', borderTop: '1px solid rgba(255,255,255,0.05)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
      <div className="container">
        <motion.div variants={fadeUpVariant} initial="hidden" whileInView="show" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '5rem' }}>
          <h4 style={{ color: '#00D4FF', fontSize: '0.85rem', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '1rem' }}>SECTION 4 • FOUNDATIONAL INTELLIGENCE</h4>
          <h2 className="heading-lg" style={{ marginBottom: '1.5rem' }}>
            GENERATIVE <HighlightText text="AI" /> <span className="glow-text-cyan">PLATFORM</span>
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', maxWidth: '700px', margin: '0 auto', lineHeight: 1.6 }}>
            A secure, full-stack generative artificial intelligence architecture built for enterprise data sovereignty and deterministic business execution.
          </p>
        </motion.div>

        <div style={{ maxWidth: '920px', margin: '0 auto 4rem' }}>
          <VisualFrame
            src="/images/domains/ai-neural.jpg"
            alt="Generative AI neural inference architecture"
            height="280px"
            accentColor="#00D4FF"
          />
        </div>

        {/* Animated Architecture Visualization */}
        <motion.div 
          variants={fadeUpVariant} 
          initial="hidden" 
          whileInView="show" 
          viewport={{ once: true }}
          style={{
            background: 'linear-gradient(180deg, rgba(20,20,28,0.7) 0%, rgba(10,10,14,0.9) 100%)',
            border: '1px solid rgba(0, 212, 255, 0.2)',
            borderRadius: '24px',
            padding: '3.5rem 2rem',
            marginBottom: '6rem',
            boxShadow: '0 0 40px rgba(0, 212, 255, 0.08)'
          }}
        >
          <h3 style={{ textAlign: 'center', fontSize: '1.2rem', letterSpacing: '2px', color: '#FFF', textTransform: 'uppercase', marginBottom: '3rem' }}>
            [ <span style={{ color: '#00D4FF' }}>ENTERPRISE GENERATIVE <HighlightText text="AI" /> PIPELINE</span> ]
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', maxWidth: '800px', margin: '0 auto' }}>
            {pipelineSteps.map((step, idx) => (
              <React.Fragment key={idx}>
                <motion.div
                  whileHover={{ scale: 1.02, borderColor: '#00FF9D', boxShadow: '0 0 20px rgba(0, 255, 157, 0.2)' }}
                  style={{
                    width: '100%',
                    padding: '1.25rem 2rem',
                    background: idx % 2 === 0 ? 'rgba(0, 212, 255, 0.08)' : 'rgba(0, 255, 157, 0.08)',
                    border: '1px solid rgba(255, 255, 255, 0.12)',
                    borderRadius: '14px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: '1rem',
                    transition: 'all 0.3s ease'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <span style={{ fontSize: '0.85rem', fontWeight: 800, color: idx % 2 === 0 ? '#00D4FF' : '#00FF9D', padding: '4px 10px', background: 'rgba(0,0,0,0.4)', borderRadius: '6px', border: '1px solid rgba(255,255,255,0.05)' }}>
                      0{idx + 1}
                    </span>
                    <span style={{ fontSize: '1.15rem', fontWeight: 700, color: '#FFF', letterSpacing: '0.5px' }}>
                      <HighlightText text={step.label} />
                    </span>
                  </div>
                  <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                    <HighlightText text={step.desc} />
                  </span>
                </motion.div>

                {idx < pipelineSteps.length - 1 && (
                  <motion.div 
                    animate={{ y: [0, 4, 0] }}
                    transition={{ repeat: Infinity, duration: 2, ease: "easeInOut", delay: idx * 0.2 }}
                    style={{ padding: '0.6rem 0', color: idx % 2 === 0 ? '#00D4FF' : '#00FF9D' }}
                  >
                    <ArrowDown size={22} />
                  </motion.div>
                )}
              </React.Fragment>
            ))}
          </div>
        </motion.div>

        {/* 8 Feature Cards Grid */}
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}
        >
          {features.map((f, i) => (
            <motion.div 
              key={i} 
              variants={fadeUpVariant} 
              className="dark-card"
              style={{
                padding: '2.2rem 1.8rem',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                borderRadius: '16px',
                background: 'linear-gradient(145deg, rgba(20,20,25,0.5) 0%, rgba(10,10,12,0.8) 100%)',
                transition: 'all 0.3s ease'
              }}
            >
              <div style={{ marginBottom: '1.5rem', padding: '10px', display: 'inline-block', background: 'rgba(255,255,255,0.03)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
                {f.icon}
              </div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '1rem', color: '#FFF' }}>
                <HighlightText text={f.title} />
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.6 }}>
                <HighlightText text={f.desc} />
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default GenerativeAIPlatform;

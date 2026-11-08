import React from 'react';
import { motion } from 'framer-motion';
import { Layers, Bot, Cpu, Search, Database, BookOpen, Cloud, Activity, ArrowDown } from 'lucide-react';
import HighlightText from '../HighlightText';

const fadeUpVariant: any = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }
};

const AIArchitectureDiagram: React.FC = () => {
  const layers = [
    { label: "Enterprise Applications", icon: <Layers size={22} color="#00D4FF" />, desc: "ERP, CRM, HRMS, Custom Portals & API Consumers" },
    { label: "AI Agents Suite", icon: <Bot size={22} color="#00FF9D" />, desc: "Autonomous Multi-Agent Orchestration & Reasoning Engine" },
    { label: "Foundation LLMs", icon: <Cpu size={22} color="#00D4FF" />, desc: "Sovereign GPT-4o, Claude 3.5, Llama 3 & Custom Fine-Tuned Models" },
    { label: "RAG Pipeline", icon: <Search size={22} color="#00FF9D" />, desc: "Semantic Chunking, Hybrid Search & Context Reranking" },
    { label: "Vector Database", icon: <Database size={22} color="#00D4FF" />, desc: "High-Dimensional Vector Embeddings (Pinecone, Milvus, Qdrant)" },
    { label: "Knowledge Base", icon: <BookOpen size={22} color="#00FF9D" />, desc: "Proprietary Data Lakes, Technical SOPs & Unstructured Documents" },
    { label: "Cloud Infrastructure", icon: <Cloud size={22} color="#00D4FF" />, desc: "Elastic Kubernetes Clusters, Distributed GPU Nodes & VPC Firewalls" },
    { label: "Observability & Monitoring", icon: <Activity size={22} color="#00FF9D" />, desc: "Real-Time Drift Detection, Toxicity Auditing & Latency Telemetry" }
  ];

  return (
    <section className="section-padding" style={{ position: 'relative', background: 'rgba(5,8,12,0.8)' }}>
      <div className="container">
        <motion.div variants={fadeUpVariant} initial="hidden" whileInView="show" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '5rem' }}>
          <h4 style={{ color: '#00D4FF', fontSize: '0.85rem', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '1rem' }}>SECTION 15 • SYSTEM BLUEPRINT</h4>
          <h2 className="heading-lg" style={{ marginBottom: '1.5rem' }}>
            ENTERPRISE <HighlightText text="AI" /> <span className="glow-text-cyan">ARCHITECTURE</span>
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', maxWidth: '750px', margin: '0 auto', lineHeight: 1.6 }}>
            A comprehensive, high-security data flow diagram illustrating how our artificial intelligence platform integrates from cloud infrastructure to front-end business applications.
          </p>
        </motion.div>

        {/* Vertical Glowing Stack */}
        <div style={{ maxWidth: '850px', margin: '0 auto', position: 'relative' }}>
          {layers.map((layer, idx) => (
            <React.Fragment key={idx}>
              <motion.div
                variants={fadeUpVariant}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                whileHover={{ scale: 1.02, x: 5, borderColor: idx % 2 === 0 ? '#00D4FF' : '#00FF9D' }}
                style={{
                  padding: '1.8rem 2.2rem',
                  background: 'linear-gradient(135deg, rgba(20,22,30,0.8) 0%, rgba(10,12,18,0.95) 100%)',
                  border: '1px solid rgba(255, 255, 255, 0.12)',
                  borderRadius: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '1.5rem',
                  boxShadow: '0 8px 30px rgba(0,0,0,0.5)',
                  transition: 'all 0.3s ease'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '1.2rem' }}>
                  <div style={{ padding: '12px', background: 'rgba(255,255,255,0.03)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.08)' }}>
                    {layer.icon}
                  </div>
                  <div>
                    <div style={{ fontSize: '0.7rem', fontWeight: 800, color: idx % 2 === 0 ? '#00D4FF' : '#00FF9D', letterSpacing: '1.5px', textTransform: 'uppercase', marginBottom: '0.2rem' }}>
                      LAYER 0{idx + 1}
                    </div>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#FFF' }}>
                      <HighlightText text={layer.label} />
                    </h3>
                  </div>
                </div>

                <div style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', maxWidth: '380px', textAlign: 'right' }}>
                  <HighlightText text={layer.desc} />
                </div>
              </motion.div>

              {idx < layers.length - 1 && (
                <div style={{ display: 'flex', justifyContent: 'center', padding: '0.6rem 0' }}>
                  <motion.div
                    animate={{ y: [0, 5, 0], opacity: [0.5, 1, 0.5] }}
                    transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut", delay: idx * 0.15 }}
                    style={{ color: idx % 2 === 0 ? '#00D4FF' : '#00FF9D' }}
                  >
                    <ArrowDown size={24} />
                  </motion.div>
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AIArchitectureDiagram;

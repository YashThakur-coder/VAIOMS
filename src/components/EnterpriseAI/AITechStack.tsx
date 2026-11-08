import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Layers, Database, Server, Cloud } from 'lucide-react';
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

const AITechStack: React.FC = () => {
  const stackCategories = [
    {
      icon: <Cpu size={26} color="#00D4FF" />,
      title: "Foundation Models",
      items: ["GPT-4o", "Claude 3.5 Sonnet", "Gemini 1.5 Pro", "Llama 3.1", "DeepSeek-V2", "Mistral Large"]
    },
    {
      icon: <Layers size={26} color="#00FF9D" />,
      title: "Frameworks & Agents",
      items: ["TensorFlow", "PyTorch", "LangChain", "LlamaIndex", "CrewAI", "AutoGen"]
    },
    {
      icon: <Database size={26} color="#00D4FF" />,
      title: "Vector Databases",
      items: ["Pinecone", "Weaviate", "Milvus", "Qdrant", "Chroma DB", "pgvector"]
    },
    {
      icon: <Server size={26} color="#00FF9D" />,
      title: "Infrastructure & MLOps",
      items: ["Docker", "Kubernetes", "Redis", "Apache Kafka", "MLflow", "Ray"]
    },
    {
      icon: <Cloud size={26} color="#00D4FF" />,
      title: "Cloud Platforms",
      items: ["Azure AI Studio", "AWS Bedrock", "Google Vertex AI", "OpenAI Enterprise", "NVIDIA AI Enterprise", "Databricks"]
    }
  ];

  return (
    <section className="section-padding" style={{ position: 'relative' }}>
      <div className="container">
        <motion.div variants={fadeUpVariant} initial="hidden" whileInView="show" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h4 style={{ color: '#00D4FF', fontSize: '0.85rem', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '1rem' }}>SECTION 7 • ARCHITECTURAL STACK</h4>
          <h2 className="heading-lg" style={{ marginBottom: '1.5rem' }}>
            <HighlightText text="AI" /> TECHNOLOGY <span className="glow-text-cyan">STACK</span>
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', maxWidth: '700px', margin: '0 auto', lineHeight: 1.6 }}>
            We leverage industry-leading foundational models, vector databases, and MLOps frameworks to build resilient, enterprise-grade AI solutions.
          </p>
        </motion.div>

        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}
        >
          {stackCategories.map((cat, i) => (
            <motion.div 
              key={i} 
              variants={fadeUpVariant} 
              className="dark-card"
              style={{
                padding: '2.5rem 2rem',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                borderRadius: '16px',
                background: 'linear-gradient(145deg, rgba(20,20,25,0.6) 0%, rgba(10,10,12,0.8) 100%)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between'
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.8rem' }}>
                  <div style={{ padding: '10px', background: 'rgba(255,255,255,0.03)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
                    {cat.icon}
                  </div>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#FFF' }}>
                    <HighlightText text={cat.title} />
                  </h3>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                  {cat.items.map((tech, idx) => (
                    <span 
                      key={idx} 
                      style={{ 
                        fontSize: '0.9rem', 
                        fontWeight: 600, 
                        color: idx % 2 === 0 ? '#00D4FF' : '#FFF', 
                        padding: '0.5rem 1rem', 
                        background: 'rgba(255, 255, 255, 0.04)', 
                        border: '1px solid rgba(255, 255, 255, 0.08)', 
                        borderRadius: '8px',
                        transition: 'all 0.2s ease'
                      }}
                    >
                      <HighlightText text={tech} />
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default AITechStack;

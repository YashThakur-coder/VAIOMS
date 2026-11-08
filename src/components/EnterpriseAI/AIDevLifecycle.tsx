import React from 'react';
import { motion } from 'framer-motion';
import { Target, Database, Filter, Cpu, Sliders, CheckCircle2, CloudLightning, Activity, RefreshCw } from 'lucide-react';
import HighlightText from '../HighlightText';

const fadeUpVariant: any = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }
};

const AIDevLifecycle: React.FC = () => {
  const steps = [
    { icon: <Target size={22} />, title: "Problem Definition", desc: "KPI mapping & feasibility" },
    { icon: <Database size={22} />, title: "Data Collection", desc: "Data ingestion & discovery" },
    { icon: <Filter size={22} />, title: "Data Engineering", desc: "Cleaning, labeling & pipelines" },
    { icon: <Cpu size={22} />, title: "Model Training", desc: "Distributed GPU training" },
    { icon: <Sliders size={22} />, title: "Fine-Tuning", desc: "LoRA parameter alignment" },
    { icon: <CheckCircle2 size={22} />, title: "Evaluation", desc: "Toxicity & benchmark testing" },
    { icon: <CloudLightning size={22} />, title: "Deployment", desc: "Multi-region edge deployment" },
    { icon: <Activity size={22} />, title: "Monitoring", desc: "Drift & latency observability" },
    { icon: <RefreshCw size={22} />, title: "Continuous Learning", desc: "Automated RLHF loops" }
  ];

  return (
    <section className="section-padding" style={{ position: 'relative', background: 'rgba(10,10,14,0.4)', borderTop: '1px solid rgba(255,255,255,0.05)', borderBottom: '1px solid rgba(255,255,255,0.05)', overflow: 'hidden' }}>
      <div className="container">
        <motion.div variants={fadeUpVariant} initial="hidden" whileInView="show" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '5rem' }}>
          <h4 style={{ color: '#00FF9D', fontSize: '0.85rem', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '1rem' }}>SECTION 6 • ENGINEERING EXCELLENCE</h4>
          <h2 className="heading-lg" style={{ marginBottom: '1.5rem' }}>
            <HighlightText text="AI" /> DEVELOPMENT <span className="glow-text-emerald">LIFECYCLE</span>
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', maxWidth: '700px', margin: '0 auto', lineHeight: 1.6 }}>
            An institutionalized, highly repeatable engineering methodology ensuring deterministic model behavior and seamless enterprise production rollout.
          </p>
        </motion.div>

        {/* Horizontal Timeline Container */}
        <div style={{ position: 'relative', padding: '2rem 0' }}>
          {/* Glowing Connecting Line Background */}
          <div style={{ position: 'absolute', top: '50%', left: '5%', right: '5%', height: '2px', background: 'rgba(255, 255, 255, 0.1)', zIndex: 1, transform: 'translateY(-50%)' }}>
            <motion.div
              animate={{
                background: [
                  'linear-gradient(90deg, transparent 0%, #00D4FF 50%, transparent 100%)',
                  'linear-gradient(90deg, transparent 100%, #00FF9D 50%, transparent 0%)'
                ]
              }}
              transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
              style={{ width: '100%', height: '100%' }}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '1.5rem', position: 'relative', zIndex: 2 }}>
            {steps.map((step, idx) => (
              <motion.div
                key={idx}
                variants={fadeUpVariant}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  textAlign: 'center',
                  background: 'rgba(15,15,20,0.85)',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  borderRadius: '16px',
                  padding: '1.5rem 1rem',
                  boxShadow: '0 4px 20px rgba(0,0,0,0.5)',
                  transition: 'all 0.3s ease'
                }}
              >
                <div style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '50%',
                  background: idx % 2 === 0 ? 'rgba(0, 212, 255, 0.1)' : 'rgba(0, 255, 157, 0.1)',
                  border: idx % 2 === 0 ? '1px solid #00D4FF' : '1px solid #00FF9D',
                  color: idx % 2 === 0 ? '#00D4FF' : '#00FF9D',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '1rem',
                  boxShadow: idx % 2 === 0 ? '0 0 15px rgba(0, 212, 255, 0.3)' : '0 0 15px rgba(0, 255, 157, 0.3)'
                }}>
                  {step.icon}
                </div>
                <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--text-secondary)', marginBottom: '0.4rem' }}>
                  STEP 0{idx + 1}
                </div>
                <h3 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#FFF', marginBottom: '0.5rem', lineHeight: 1.3 }}>
                  <HighlightText text={step.title} />
                </h3>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
                  <HighlightText text={step.desc} />
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AIDevLifecycle;

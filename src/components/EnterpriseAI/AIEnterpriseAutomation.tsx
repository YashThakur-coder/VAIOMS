import React from 'react';
import { motion } from 'framer-motion';
import { Database, Bot, Users, DollarSign, Briefcase, Cog, BarChart, ArrowRight } from 'lucide-react';
import HighlightText from '../HighlightText';

const fadeUpVariant: any = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }
};

const AIEnterpriseAutomation: React.FC = () => {
  const nodes = [
    { label: "ERP Core", icon: <Database size={24} color="#00D4FF" />, desc: "SAP / Oracle" },
    { label: "AI Agents", icon: <Bot size={24} color="#00FF9D" />, desc: "Autonomous Orchestrator", highlight: true },
    { label: "CRM Suite", icon: <Users size={24} color="#00D4FF" />, desc: "Salesforce / Hubspot" },
    { label: "Finance", icon: <DollarSign size={24} color="#00FF9D" />, desc: "Automated Ledger" },
    { label: "HRMS", icon: <Briefcase size={24} color="#00D4FF" />, desc: "Workday / Bamboo" },
    { label: "Operations", icon: <Cog size={24} color="#00FF9D" />, desc: "Supply Chain IoT" },
    { label: "Business Intelligence", icon: <BarChart size={24} color="#00D4FF" />, desc: "Real-Time Strategy" }
  ];

  return (
    <section className="section-padding" style={{ position: 'relative' }}>
      <div className="container">
        <motion.div variants={fadeUpVariant} initial="hidden" whileInView="show" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '5rem' }}>
          <h4 style={{ color: '#00D4FF', fontSize: '0.85rem', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '1rem' }}>SECTION 11 • AUTONOMOUS ORCHESTRATION</h4>
          <h2 className="heading-lg" style={{ marginBottom: '1.5rem' }}>
            ENTERPRISE <HighlightText text="AI" /> <span className="glow-text-cyan">AUTOMATION</span>
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', maxWidth: '750px', margin: '0 auto', lineHeight: 1.6 }}>
            Eliminate manual data entry and departmental silos. Watch autonomous AI agents ingest ERP data, trigger CRM actions, and update financial ledgers in real time.
          </p>
        </motion.div>

        {/* Workflow Visualization Container */}
        <motion.div
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          style={{
            background: 'linear-gradient(180deg, rgba(15,15,22,0.8) 0%, rgba(8,8,12,0.95) 100%)',
            border: '1px solid rgba(0, 212, 255, 0.2)',
            borderRadius: '24px',
            padding: '3.5rem 2rem',
            overflowX: 'auto',
            boxShadow: '0 0 40px rgba(0, 212, 255, 0.05)'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', minWidth: '950px', gap: '1rem', padding: '1rem 0' }}>
            {nodes.map((node, idx) => (
              <React.Fragment key={idx}>
                <motion.div
                  whileHover={{ scale: 1.08, y: -5 }}
                  style={{
                    flex: '1 1 120px',
                    padding: '1.5rem 1rem',
                    background: node.highlight ? 'linear-gradient(135deg, rgba(0, 255, 157, 0.2), rgba(0, 212, 255, 0.2))' : 'rgba(255, 255, 255, 0.03)',
                    border: node.highlight ? '2px solid #00FF9D' : '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: '16px',
                    textAlign: 'center',
                    boxShadow: node.highlight ? '0 0 25px rgba(0, 255, 157, 0.3)' : '0 4px 15px rgba(0,0,0,0.5)',
                    position: 'relative',
                    transition: 'all 0.3s ease'
                  }}
                >
                  <div style={{ marginBottom: '0.8rem', display: 'flex', justifyContent: 'center' }}>
                    {node.icon}
                  </div>
                  <h3 style={{ fontSize: '1rem', fontWeight: 700, color: '#FFF', marginBottom: '0.3rem', whiteSpace: 'nowrap' }}>
                    <HighlightText text={node.label} />
                  </h3>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                    <HighlightText text={node.desc} />
                  </span>
                </motion.div>

                {idx < nodes.length - 1 && (
                  <motion.div
                    animate={{ x: [0, 6, 0], opacity: [0.6, 1, 0.6] }}
                    transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut", delay: idx * 0.15 }}
                    style={{ color: idx % 2 === 0 ? '#00D4FF' : '#00FF9D', display: 'flex', alignItems: 'center' }}
                  >
                    <ArrowRight size={22} />
                  </motion.div>
                )}
              </React.Fragment>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AIEnterpriseAutomation;

import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, DollarSign, Headphones, Calculator, Users, Megaphone, Scale, Search, Server, BarChart3, Code2, ShoppingCart } from 'lucide-react';
import HighlightText from '../HighlightText';

const fadeUpVariant: any = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08 }
  }
};

const AIAgentEcosystem: React.FC = () => {
  const agents = [
    {
      icon: <Briefcase size={26} color="#00D4FF" />,
      title: "Executive Agent",
      desc: "Synthesizes real-time KPI dashboards, board-level strategic briefs, and cross-departmental risk reports to assist C-suite executive decision-making."
    },
    {
      icon: <DollarSign size={26} color="#00FF9D" />,
      title: "Sales Agent",
      desc: "Autonomously researches enterprise prospects, drafts hyper-personalized outreach emails, scores pipeline leads, and schedules discovery calls."
    },
    {
      icon: <Headphones size={26} color="#00D4FF" />,
      title: "Customer Support Agent",
      desc: "Resolves complex Level-1 and Level-2 technical inquiries 24x7 using semantic RAG over technical documentation with automated ticket routing."
    },
    {
      icon: <Calculator size={26} color="#00FF9D" />,
      title: "Finance Agent",
      desc: "Automates real-time expense auditing, invoice reconciliation, cash flow forecasting, and anomalous vendor billing detection in ERPs."
    },
    {
      icon: <Users size={26} color="#00D4FF" />,
      title: "HR Agent",
      desc: "Screens thousands of inbound resumes against role requirements, conducts automated initial screening chats, and manages employee onboarding workflows."
    },
    {
      icon: <Megaphone size={26} color="#00FF9D" />,
      title: "Marketing Agent",
      desc: "Generates multi-channel brand campaigns, analyzes real-time ad performance metrics, and dynamically optimizes SEO content across global markets."
    },
    {
      icon: <Scale size={26} color="#00D4FF" />,
      title: "Legal Agent",
      desc: "Reviews vendor NDAs, flags non-standard liability clauses, cross-references corporate compliance policies, and assists in contract redlining."
    },
    {
      icon: <Search size={26} color="#00FF9D" />,
      title: "Research Agent",
      desc: "Scours global scientific literature, patent databases, and competitive earnings reports to compile comprehensive industry intelligence dossiers."
    },
    {
      icon: <Server size={26} color="#00D4FF" />,
      title: "IT Operations Agent",
      desc: "Monitors cloud server telemetry, diagnoses root causes of server spikes, executes autonomous remediation scripts, and manages incident response."
    },
    {
      icon: <BarChart3 size={26} color="#00FF9D" />,
      title: "Data Analyst Agent",
      desc: "Translates natural language questions into complex SQL queries, executes statistical regressions, and visualizes interactive business charts."
    },
    {
      icon: <Code2 size={26} color="#00D4FF" />,
      title: "Coding Agent",
      desc: "Writes production-ready boilerplate code, generates automated unit tests, performs security vulnerability audits, and creates pull requests."
    },
    {
      icon: <ShoppingCart size={26} color="#00FF9D" />,
      title: "Procurement Agent",
      desc: "Monitors global supply chain pricing fluctuations, negotiates standard vendor renewal contracts, and optimizes inventory re-ordering thresholds."
    }
  ];

  return (
    <section className="section-padding" style={{ position: 'relative' }}>
      <div className="container">
        <motion.div variants={fadeUpVariant} initial="hidden" whileInView="show" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h4 style={{ color: '#00D4FF', fontSize: '0.85rem', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '1rem' }}>SECTION 5 • AUTONOMOUS WORKFORCE</h4>
          <h2 className="heading-lg" style={{ marginBottom: '1.5rem' }}>
            <HighlightText text="AI" /> AGENT <span className="glow-text-cyan">ECOSYSTEM</span>
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', maxWidth: '700px', margin: '0 auto', lineHeight: 1.6 }}>
            Deploy specialized, role-specific artificial intelligence agents that integrate into existing departmental workflows to augment human productivity by 10x.
          </p>
        </motion.div>

        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}
        >
          {agents.map((ag, i) => (
            <motion.div 
              key={i} 
              variants={fadeUpVariant} 
              className="dark-card"
              whileHover={{ y: -6, borderColor: i % 2 === 0 ? 'rgba(0, 212, 255, 0.4)' : 'rgba(0, 255, 157, 0.4)' }}
              style={{
                padding: '2.2rem 1.8rem',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                borderRadius: '16px',
                background: 'linear-gradient(145deg, rgba(20,20,26,0.6) 0%, rgba(10,10,12,0.9) 100%)',
                transition: 'all 0.3s ease'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.2rem' }}>
                <div style={{ padding: '10px', background: 'rgba(255,255,255,0.03)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
                  {ag.icon}
                </div>
                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#FFF' }}>
                  <HighlightText text={ag.title} />
                </h3>
              </div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: 1.6 }}>
                <HighlightText text={ag.desc} />
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default AIAgentEcosystem;

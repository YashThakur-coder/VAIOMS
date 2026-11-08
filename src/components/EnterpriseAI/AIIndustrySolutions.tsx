import React from 'react';
import { motion } from 'framer-motion';
import { Factory, HeartPulse, ShoppingBag, Landmark, Truck, Radio, Building2, ShieldAlert, Zap, Home } from 'lucide-react';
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

const AIIndustrySolutions: React.FC = () => {
  const industries = [
    {
      icon: <Factory size={28} color="#00D4FF" />,
      title: "Manufacturing",
      useCases: [
        "Automated optical quality inspection & defect detection",
        "Predictive maintenance for industrial machinery",
        "AI-driven supply chain & inventory optimization"
      ]
    },
    {
      icon: <HeartPulse size={28} color="#00FF9D" />,
      title: "Healthcare",
      useCases: [
        "Medical imaging analysis & anomaly screening",
        "Predictive patient monitoring & risk stratification",
        "Automated clinical documentation & RAG retrieval"
      ]
    },
    {
      icon: <ShoppingBag size={28} color="#00D4FF" />,
      title: "Retail",
      useCases: [
        "Hyper-personalized customer recommendation engines",
        "Dynamic pricing & demand forecasting models",
        "Intelligent virtual shopping assistants & chatbots"
      ]
    },
    {
      icon: <Landmark size={28} color="#00FF9D" />,
      title: "Banking & Finance",
      useCases: [
        "Real-time transaction fraud & anomaly detection",
        "Algorithmic credit risk scoring & assessment",
        "Automated regulatory compliance & KYC verification"
      ]
    },
    {
      icon: <Truck size={28} color="#00D4FF" />,
      title: "Logistics",
      useCases: [
        "Dynamic autonomous fleet route optimization",
        "Predictive warehouse automation & robotics control",
        "Real-time supply chain disruption forecasting"
      ]
    },
    {
      icon: <Radio size={28} color="#00FF9D" />,
      title: "Telecom",
      useCases: [
        "Autonomous 5G/6G network healing & traffic routing",
        "Predictive cell tower maintenance & outage prevention",
        "AI-driven subscriber churn prediction & retention"
      ]
    },
    {
      icon: <Building2 size={28} color="#00D4FF" />,
      title: "Smart Cities",
      useCases: [
        "Intelligent traffic flow & gridlock management",
        "Public safety video analytics & anomaly detection",
        "Smart grid energy consumption optimization"
      ]
    },
    {
      icon: <ShieldAlert size={28} color="#00FF9D" />,
      title: "Government",
      useCases: [
        "Secure sovereign data processing & analytics",
        "Automated citizen service request triage & routing",
        "AI-enhanced cybersecurity & critical infrastructure defense"
      ]
    },
    {
      icon: <Zap size={28} color="#00D4FF" />,
      title: "Energy",
      useCases: [
        "Renewable energy generation & grid load forecasting",
        "Predictive transformer & pipeline health monitoring",
        "Autonomous carbon footprint optimization algorithms"
      ]
    },
    {
      icon: <Home size={28} color="#00FF9D" />,
      title: "Real Estate",
      useCases: [
        "Automated property valuation & investment matching",
        "Smart building energy management & tenant analytics",
        "Virtual property discovery & 3D space optimization"
      ]
    }
  ];

  return (
    <section className="section-padding" style={{ position: 'relative' }}>
      <div className="container">
        <motion.div variants={fadeUpVariant} initial="hidden" whileInView="show" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h4 style={{ color: '#00FF9D', fontSize: '0.85rem', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '1rem' }}>SECTION 3 • VERTICAL INTEGRATION</h4>
          <h2 className="heading-lg" style={{ marginBottom: '1.5rem' }}>
            <HighlightText text="AI" /> SOLUTIONS BY <span className="glow-text-emerald">INDUSTRY</span>
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', maxWidth: '700px', margin: '0 auto', lineHeight: 1.6 }}>
            Tailored artificial intelligence models and autonomous workflows engineered to solve critical domain-specific challenges across 10 global industries.
          </p>
        </motion.div>

        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}
        >
          {industries.map((ind, i) => (
            <motion.div 
              key={i} 
              variants={fadeUpVariant} 
              className="dark-card"
              whileHover={{ y: -6, borderColor: i % 2 === 0 ? 'rgba(0, 212, 255, 0.4)' : 'rgba(0, 255, 157, 0.4)', boxShadow: i % 2 === 0 ? '0 10px 30px rgba(0, 212, 255, 0.15)' : '0 10px 30px rgba(0, 255, 157, 0.15)' }}
              style={{
                padding: '2.5rem 2rem',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                borderRadius: '16px',
                background: 'linear-gradient(145deg, rgba(18,18,22,0.7) 0%, rgba(8,8,10,0.9) 100%)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between'
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '1.2rem' }}>
                  <div style={{ padding: '10px', background: 'rgba(255,255,255,0.03)', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.05)' }}>
                    {ind.icon}
                  </div>
                  <h3 style={{ fontSize: '1.3rem', fontWeight: 700, color: '#FFF', letterSpacing: '0.5px' }}>
                    <HighlightText text={ind.title} />
                  </h3>
                </div>

                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                  {ind.useCases.map((uc, idx) => (
                    <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', fontSize: '0.92rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      <span style={{ color: i % 2 === 0 ? '#00D4FF' : '#00FF9D', fontWeight: 'bold', lineHeight: '1.2' }}>•</span>
                      <span><HighlightText text={uc} /></span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default AIIndustrySolutions;

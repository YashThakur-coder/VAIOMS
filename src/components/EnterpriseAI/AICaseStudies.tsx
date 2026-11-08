import React from 'react';
import { motion } from 'framer-motion';
import { HeartPulse, Factory, ShoppingBag, Radio, Building2, Landmark, CheckCircle } from 'lucide-react';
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

const AICaseStudies: React.FC = () => {
  const caseStudies = [
    {
      icon: <HeartPulse size={26} color="#00FF9D" />,
      title: "Healthcare AI • Global Hospital Network",
      challenge: "Manual triage of MRI and CT diagnostic imaging led to critical 48-hour radiologist reporting bottlenecks.",
      solution: "Deployed custom Computer Vision and RAG-assisted diagnostic screening pipelines integrated directly into PACS servers.",
      outcome: "75% reduction in diagnostic report turnaround time and 99.4% accuracy in early tumor detection."
    },
    {
      icon: <Factory size={26} color="#00D4FF" />,
      title: "Manufacturing AI • Automotive Giant",
      challenge: "Unplanned mechanical assembly line failures caused $2.4M annually in lost production downtime.",
      solution: "Implemented IoT Digital Twin intelligence with real-time vibration telemetry and deep predictive ML models.",
      outcome: "Zero unplanned outages over 12 months and 40% reduction in annual maintenance expenditures."
    },
    {
      icon: <ShoppingBag size={26} color="#00FF9D" />,
      title: "Retail AI • International Fashion Brand",
      challenge: "High cart abandonment rates and generic customer recommendations across e-commerce storefronts.",
      solution: "Integrated autonomous recommendation engines and personalized Generative AI virtual styling assistants.",
      outcome: "32% increase in average order value and 28% boost in recurring customer retention."
    },
    {
      icon: <Radio size={26} color="#00D4FF" />,
      title: "Telecom AI • Tier-1 Global Carrier",
      challenge: "Network cell tower congestion during peak traffic events led to subscriber churn and SLA penalties.",
      solution: "Migrated to VAIOMS AI-Driven Network Intelligence for automated reinforcement learning traffic routing.",
      outcome: "99.999% network reliability during peak loads and 18% improvement in bandwidth efficiency."
    },
    {
      icon: <Building2 size={26} color="#00FF9D" />,
      title: "Smart City AI • Metropolitan Transit",
      challenge: "Severe urban gridlock and inefficient emergency vehicle dispatch routing across 500+ intersections.",
      solution: "Deployed real-time Computer Vision traffic monitoring and autonomous signal synchronization algorithms.",
      outcome: "22% reduction in average commute transit times and 45% faster emergency response arrivals."
    },
    {
      icon: <Landmark size={26} color="#00D4FF" />,
      title: "Financial AI • Multinational Investment Bank",
      challenge: "Sophisticated cross-border transaction fraud slipped past legacy rule-based detection systems.",
      solution: "Implemented deep neural network fraud anomaly detection analyzing 10,000+ transactions per second.",
      outcome: "$140M in fraudulent transactions blocked annually with 85% fewer false positive customer freezes."
    }
  ];

  return (
    <section className="section-padding" style={{ position: 'relative', background: 'rgba(10,10,14,0.4)', borderTop: '1px solid rgba(255,255,255,0.05)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
      <div className="container">
        <motion.div variants={fadeUpVariant} initial="hidden" whileInView="show" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '5rem' }}>
          <h4 style={{ color: '#00FF9D', fontSize: '0.85rem', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '1rem' }}>SECTION 14 • PROVEN EXECUTION</h4>
          <h2 className="heading-lg" style={{ marginBottom: '1.5rem' }}>
            ENTERPRISE <HighlightText text="AI" /> <span className="glow-text-emerald">CASE STUDIES</span>
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', maxWidth: '700px', margin: '0 auto', lineHeight: 1.6 }}>
            Real-world deployments demonstrating how leading global enterprises leverage our platform to transform industry challenges into competitive advantage.
          </p>
        </motion.div>

        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '2rem' }}
        >
          {caseStudies.map((cs, i) => (
            <motion.div 
              key={i} 
              variants={fadeUpVariant} 
              className="dark-card"
              style={{
                padding: '2.5rem 2rem',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                borderRadius: '20px',
                background: 'linear-gradient(145deg, rgba(20,20,26,0.7) 0%, rgba(10,10,14,0.9) 100%)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                transition: 'all 0.3s ease'
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '1.2rem' }}>
                  <div style={{ padding: '12px', background: 'rgba(255,255,255,0.03)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
                    {cs.icon}
                  </div>
                  <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#FFF', letterSpacing: '0.5px' }}>
                    <HighlightText text={cs.title} />
                  </h3>
                </div>

                <div style={{ marginBottom: '1.2rem' }}>
                  <div style={{ fontSize: '0.75rem', fontWeight: 800, color: '#FF5E00', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.4rem' }}>
                    CHALLENGE
                  </div>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.5 }}>
                    <HighlightText text={cs.challenge} />
                  </p>
                </div>

                <div style={{ marginBottom: '1.5rem' }}>
                  <div style={{ fontSize: '0.75rem', fontWeight: 800, color: '#00D4FF', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.4rem' }}>
                    SOLUTION
                  </div>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.5 }}>
                    <HighlightText text={cs.solution} />
                  </p>
                </div>
              </div>

              <div style={{ padding: '1.2rem', background: 'rgba(0, 255, 157, 0.05)', borderRadius: '12px', border: '1px solid rgba(0, 255, 157, 0.2)', display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                <CheckCircle size={20} color="#00FF9D" style={{ flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <div style={{ fontSize: '0.75rem', fontWeight: 800, color: '#00FF9D', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.2rem' }}>
                    BUSINESS OUTCOME
                  </div>
                  <div style={{ fontSize: '0.9rem', color: '#FFF', fontWeight: 600, lineHeight: 1.4 }}>
                    <HighlightText text={cs.outcome} />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default AICaseStudies;

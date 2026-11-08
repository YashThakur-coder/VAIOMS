import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Lock, Server, HeartHandshake, Sliders, Activity, Key, Headphones } from 'lucide-react';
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

const WhyVAIOMSAI: React.FC = () => {
  const reasons = [
    { icon: <ShieldCheck size={26} color="#00D4FF" />, title: "Enterprise Ready", desc: "Built from day one to integrate seamlessly into complex corporate IT architectures, legacy databases, and IAM protocols." },
    { icon: <Lock size={26} color="#00FF9D" />, title: "Private Deployment", desc: "Zero data share guarantee. Models run entirely within your VPC, on-premise servers, or sovereign air-gapped clouds." },
    { icon: <Server size={26} color="#00D4FF" />, title: "Scalable Infrastructure", desc: "Elastic Kubernetes cluster auto-scaling engineered to process billions of tokens and concurrent agent workflows without latency." },
    { icon: <HeartHandshake size={26} color="#00FF9D" />, title: "Responsible AI", desc: "Strict algorithmic governance, automated bias auditing, hallucination guardrails, and full GDPR/CCPA regulatory compliance." },
    { icon: <Sliders size={26} color="#00D4FF" />, title: "Custom AI Models", desc: "We don't just wrap public APIs. We train, prune, and fine-tune proprietary foundation models on your specific corporate IP." },
    { icon: <Activity size={26} color="#00FF9D" />, title: "High Availability", desc: "Multi-region redundant failover architecture guaranteeing 99.999% SLA uptime for mission-critical production workloads." },
    { icon: <Key size={26} color="#00D4FF" />, title: "Secure by Design", desc: "End-to-end TLS 1.3 encryption, SOC2 Type II certification, role-based access control (RBAC), and continuous threat monitoring." },
    { icon: <Headphones size={26} color="#00FF9D" />, title: "24×7 Enterprise Support", desc: "Dedicated AI solutions architects, 15-minute SLA critical escalation channels, and ongoing model drift monitoring." }
  ];

  return (
    <section className="section-padding" style={{ position: 'relative' }}>
      <div className="container">
        <motion.div variants={fadeUpVariant} initial="hidden" whileInView="show" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '5rem' }}>
          <h4 style={{ color: '#00D4FF', fontSize: '0.85rem', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '1rem' }}>SECTION 13 • THE VAIOMS ADVANTAGE</h4>
          <h2 className="heading-lg" style={{ marginBottom: '1.5rem' }}>
            WHY VAIOMS <HighlightText text="AI" />?
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', maxWidth: '700px', margin: '0 auto', lineHeight: 1.6 }}>
            We bridge the gap between theoretical AI research and deterministic, enterprise-grade business execution.
          </p>
        </motion.div>

        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}
        >
          {reasons.map((r, i) => (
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
                  {r.icon}
                </div>
                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#FFF' }}>
                  <HighlightText text={r.title} />
                </h3>
              </div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: 1.6 }}>
                <HighlightText text={r.desc} />
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default WhyVAIOMSAI;

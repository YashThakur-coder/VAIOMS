import React from 'react';
import { motion } from 'framer-motion';
import { Network, ShieldAlert, Activity, BarChart2, Cpu, Radio, Wifi, Share2 } from 'lucide-react';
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

const AINetworkIntelligence: React.FC = () => {
  const capabilities = [
    { icon: <Network size={26} color="#00D4FF" />, title: "Network Optimization", desc: "Dynamic real-time traffic shaping, routing optimization, and automated bandwidth allocation across global nodes." },
    { icon: <ShieldAlert size={26} color="#00FF9D" />, title: "Fault Prediction", desc: "Predictive AI models detect anomalous packet drops and hardware degradation before catastrophic outages occur." },
    { icon: <Activity size={26} color="#00D4FF" />, title: "Traffic Analysis", desc: "Deep packet inspection and encrypted traffic classification using neural networks with zero latency overhead." },
    { icon: <BarChart2 size={26} color="#00FF9D" />, title: "Capacity Planning", desc: "Long-term data growth forecasting and automated cloud infrastructure provisioning based on predictive demand." },
    { icon: <Cpu size={26} color="#00D4FF" />, title: "Autonomous Networks", desc: "Self-healing, zero-touch 5G/6G network orchestration capable of autonomous failover and configuration recovery." },
    { icon: <Radio size={26} color="#00FF9D" />, title: "Real-Time Monitoring", desc: "Continuous end-to-end telemetry streaming with sub-millisecond anomaly detection across edge and cloud towers." }
  ];

  return (
    <section className="section-padding" style={{ position: 'relative' }}>
      <div className="container">
        <motion.div variants={fadeUpVariant} initial="hidden" whileInView="show" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '5rem' }}>
          <h4 style={{ color: '#00D4FF', fontSize: '0.85rem', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '1rem' }}>SECTION 9 • TELECOM & INFRASTRUCTURE MIGRATION</h4>
          <h2 className="heading-lg" style={{ marginBottom: '1.5rem' }}>
            <HighlightText text="AI" />-DRIVEN NETWORK <span className="glow-text-cyan">INTELLIGENCE</span>
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', maxWidth: '750px', margin: '0 auto', lineHeight: 1.6 }}>
            Migrated from our Telecom architecture: Deploy deep reinforcement learning algorithms directly onto routing hardware to achieve self-healing, zero-touch autonomous network operations.
          </p>
        </motion.div>

        {/* Animated Network Graphics */}
        <motion.div
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          style={{
            position: 'relative',
            background: 'linear-gradient(135deg, rgba(10,15,25,0.8), rgba(5,5,10,0.95))',
            border: '1px solid rgba(0, 212, 255, 0.2)',
            borderRadius: '24px',
            padding: '3rem 2rem',
            marginBottom: '5rem',
            boxShadow: '0 0 40px rgba(0, 212, 255, 0.06)',
            display: 'flex',
            justifyContent: 'space-around',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '2rem'
          }}
        >
          <div style={{ textAlign: 'center', flex: '1 1 250px' }}>
            <div style={{ fontSize: '0.8rem', color: '#00D4FF', fontWeight: 700, letterSpacing: '2px', marginBottom: '1rem' }}>[ AUTONOMOUS CORE ]</div>
            <h3 style={{ fontSize: '1.8rem', fontWeight: 800, color: '#FFF', marginBottom: '0.5rem' }}>0.01ms</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Automated Failover Routing Speed</p>
          </div>

          {/* Animated Connecting Nodes */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', flex: '2 1 350px', justifyContent: 'center' }}>
            <motion.div 
              animate={{ scale: [1, 1.15, 1], borderColor: ['#00D4FF', '#00FF9D', '#00D4FF'] }}
              transition={{ repeat: Infinity, duration: 2 }}
              style={{ width: '70px', height: '70px', borderRadius: '50%', background: 'rgba(0, 212, 255, 0.1)', border: '2px solid #00D4FF', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            >
              <Wifi size={32} color="#00D4FF" />
            </motion.div>

            <motion.div 
              animate={{ width: ['40px', '80px', '40px'], background: ['linear-gradient(90deg, #00D4FF, #00FF9D)', 'linear-gradient(90deg, #00FF9D, #00D4FF)'] }}
              transition={{ repeat: Infinity, duration: 3 }}
              style={{ height: '3px', borderRadius: '2px' }}
            />

            <motion.div 
              animate={{ scale: [1, 1.15, 1], borderColor: ['#00FF9D', '#00D4FF', '#00FF9D'] }}
              transition={{ repeat: Infinity, duration: 2, delay: 1 }}
              style={{ width: '70px', height: '70px', borderRadius: '50%', background: 'rgba(0, 255, 157, 0.1)', border: '2px solid #00FF9D', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            >
              <Share2 size={32} color="#00FF9D" />
            </motion.div>
          </div>

          <div style={{ textAlign: 'center', flex: '1 1 250px' }}>
            <div style={{ fontSize: '0.8rem', color: '#00FF9D', fontWeight: 700, letterSpacing: '2px', marginBottom: '1rem' }}>[ PREDICTIVE SHIELD ]</div>
            <h3 style={{ fontSize: '1.8rem', fontWeight: 800, color: '#FFF', marginBottom: '0.5rem' }}>99.999%</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Proactive Anomaly Prevention Rate</p>
          </div>
        </motion.div>

        {/* 6 Capabilities Grid */}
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
                padding: '2.2rem 1.8rem',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                borderRadius: '16px',
                background: 'linear-gradient(145deg, rgba(20,20,25,0.6) 0%, rgba(10,10,12,0.8) 100%)'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.2rem' }}>
                <div style={{ padding: '10px', background: 'rgba(255,255,255,0.03)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
                  {c.icon}
                </div>
                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#FFF' }}>
                  <HighlightText text={c.title} />
                </h3>
              </div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: 1.6 }}>
                <HighlightText text={c.desc} />
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default AINetworkIntelligence;

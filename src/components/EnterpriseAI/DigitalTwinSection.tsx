import React from 'react';
import { motion } from 'framer-motion';
import { Factory, Building2, Zap, Home, Network, Cpu, Activity } from 'lucide-react';
import HighlightText from '../HighlightText';
import InteractiveVisualGallery from '../Media/InteractiveVisualGallery';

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

const DigitalTwinSection: React.FC = () => {
  const domains = [
    { icon: <Factory size={26} color="#00D4FF" />, title: "Industrial Digital Twins", desc: "Simulate assembly line robotics, mechanical stress tolerances, and automated factory output in real time." },
    { icon: <Building2 size={26} color="#00FF9D" />, title: "Smart Cities", desc: "Mirror urban traffic grids, public transportation telemetry, and municipal emergency response workflows." },
    { icon: <Cpu size={26} color="#00D4FF" />, title: "Manufacturing", desc: "Real-time virtual replicas of milling machines, CNC presses, and semiconductor fabrication equipment." },
    { icon: <Zap size={26} color="#00FF9D" />, title: "Energy Plants", desc: "Predictive thermal simulation for nuclear cooling towers, solar grid distribution, and offshore wind turbines." },
    { icon: <Home size={26} color="#00D4FF" />, title: "Smart Buildings", desc: "HVAC energy load optimization, automated elevator scheduling, and biometric building security simulation." },
    { icon: <Network size={26} color="#00FF9D" />, title: "Connected Infrastructure", desc: "End-to-end digital replicas of global logistics shipping lanes, railway networks, and airport terminals." }
  ];

  return (
    <section className="section-padding" style={{ position: 'relative', background: 'rgba(8,10,14,0.6)', borderTop: '1px solid rgba(255,255,255,0.05)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
      <div className="container">
        <motion.div variants={fadeUpVariant} initial="hidden" whileInView="show" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '5rem' }}>
          <h4 style={{ color: '#00FF9D', fontSize: '0.85rem', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '1rem' }}>SECTION 8 • CYBER-PHYSICAL SYNC</h4>
          <h2 className="heading-lg" style={{ marginBottom: '1.5rem' }}>
            DIGITAL TWIN <span className="glow-text-emerald">INTELLIGENCE</span>
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', maxWidth: '750px', margin: '0 auto', lineHeight: 1.6 }}>
            Migrated & upgraded from our core IoT platform: Enable real-time, AI-powered digital replicas of physical enterprise assets to simulate, predict failures, and autonomously optimize operations.
          </p>
        </motion.div>

        {/* Animated 3D Digital Twin Illustration */}
        <motion.div
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          style={{
            position: 'relative',
            background: 'radial-gradient(circle at 50% 50%, rgba(0, 255, 157, 0.08) 0%, rgba(10,10,15,0.9) 70%)',
            border: '1px solid rgba(0, 255, 157, 0.2)',
            borderRadius: '24px',
            padding: '4rem 2rem',
            marginBottom: '5rem',
            overflow: 'hidden',
            textAlign: 'center',
            boxShadow: '0 0 50px rgba(0, 255, 157, 0.08)'
          }}
        >
          <div style={{ position: 'absolute', top: '1.5rem', left: '2rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#00FF9D', fontSize: '0.8rem', fontWeight: 700, letterSpacing: '2px' }}>
            <Activity size={16} className="animate-pulse" /> [ 3D CYBER-PHYSICAL SIMULATION ENGINE ]
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '320px', position: 'relative' }}>
            {/* Outer Rotating Cyber Rings */}
            <motion.div
              animate={{ rotateZ: 360 }}
              transition={{ repeat: Infinity, duration: 25, ease: "linear" }}
              style={{
                position: 'absolute',
                width: '280px',
                height: '280px',
                border: '1px dashed rgba(0, 212, 255, 0.3)',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            />
            <motion.div
              animate={{ rotateZ: -360 }}
              transition={{ repeat: Infinity, duration: 35, ease: "linear" }}
              style={{
                position: 'absolute',
                width: '340px',
                height: '340px',
                border: '1px solid rgba(0, 255, 157, 0.2)',
                borderRadius: '50%',
                borderTopColor: 'transparent',
                borderBottomColor: 'transparent'
              }}
            />

            {/* Glowing Core Asset Replica */}
            <motion.div
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
              style={{
                width: '140px',
                height: '140px',
                background: 'linear-gradient(135deg, rgba(0, 212, 255, 0.2), rgba(0, 255, 157, 0.2))',
                border: '2px solid #00FF9D',
                borderRadius: '20px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 0 30px rgba(0, 255, 157, 0.4)',
                position: 'relative',
                zIndex: 2,
                backdropFilter: 'blur(10px)'
              }}
            >
              <Factory size={48} color="#00FF9D" />
              <span style={{ fontSize: '0.75rem', fontWeight: 800, color: '#FFF', marginTop: '0.5rem', letterSpacing: '1px' }}>TWIN CORE</span>
            </motion.div>

            {/* Orbiting Telemetry Nodes */}
            {[
              { label: "Telemetry Stream", angle: 0, color: "#00D4FF" },
              { label: "Predictive ML", angle: 72, color: "#00FF9D" },
              { label: "Anomalies: 0%", angle: 144, color: "#00D4FF" },
              { label: "Sync Latency: 1ms", angle: 216, color: "#00FF9D" },
              { label: "Autonomous Control", angle: 288, color: "#00D4FF" }
            ].map((node, idx) => {
              const rad = (node.angle * Math.PI) / 180;
              const x = Math.cos(rad) * 160;
              const y = Math.sin(rad) * 100;
              return (
                <motion.div
                  key={idx}
                  style={{
                    position: 'absolute',
                    transform: `translate(${x}px, ${y}px)`,
                    padding: '0.5rem 1rem',
                    background: 'rgba(15,15,22,0.9)',
                    border: `1px solid ${node.color}`,
                    borderRadius: '8px',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    color: '#FFF',
                    boxShadow: `0 0 15px ${node.color}33`,
                    zIndex: 3,
                    whiteSpace: 'nowrap'
                  }}
                  whileHover={{ scale: 1.1 }}
                >
                  <HighlightText text={node.label} />
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        <div style={{ maxWidth: '960px', margin: '0 auto 4.5rem' }}>
          <InteractiveVisualGallery
            accentColor="#00FF9D"
            height="340px"
            items={[
              { src: '/images/domains/smart-city-realestate.jpg', alt: 'Smart city digital twin infrastructure' },
              { src: '/images/iot_smart_grid.jpg', alt: 'Connected IoT energy and transit twin' },
              { src: '/images/domains/robotics-factory.jpg', alt: 'Industrial manufacturing digital twin' },
            ]}
          />
        </div>

        {/* 6 Domains Grid */}
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}
        >
          {domains.map((dom, i) => (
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
                  {dom.icon}
                </div>
                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#FFF' }}>
                  <HighlightText text={dom.title} />
                </h3>
              </div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: 1.6 }}>
                <HighlightText text={dom.desc} />
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default DigitalTwinSection;

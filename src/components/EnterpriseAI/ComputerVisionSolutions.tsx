import React from 'react';
import { motion } from 'framer-motion';
import { Eye, FileText, Scan, Video, CheckSquare, HeartPulse, Car, ShieldCheck } from 'lucide-react';
import HighlightText from '../HighlightText';
import VisualFrame from '../Media/VisualFrame';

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

const ComputerVisionSolutions: React.FC = () => {
  const visionCards = [
    { icon: <Eye size={26} color="#00D4FF" />, title: "Face Recognition", desc: "Biometric authentication and high-speed secure facility access control with liveness detection and anti-spoofing." },
    { icon: <FileText size={26} color="#00FF9D" />, title: "OCR & Document AI", desc: "Automated extraction of tables, handwriting, and invoices into structured JSON schemas with 99.9% precision." },
    { icon: <Scan size={26} color="#00D4FF" />, title: "Object Detection", desc: "Real-time spatial bounding box tracking for manufacturing robotics, autonomous driving, and inventory scanning." },
    { icon: <Video size={26} color="#00FF9D" />, title: "Video Analytics", desc: "Continuous multi-camera surveillance streaming with automated intrusion detection and crowd density analytics." },
    { icon: <CheckSquare size={26} color="#00D4FF" />, title: "Industrial Inspection", desc: "High-speed optical anomaly screening on assembly lines detecting micro-cracks and surface defects at 1000fps." },
    { icon: <HeartPulse size={26} color="#00FF9D" />, title: "Medical Imaging", desc: "Deep convolutional neural networks trained to identify cellular abnormalities in X-rays, MRIs, and CT scans." },
    { icon: <Car size={26} color="#00D4FF" />, title: "License Plate Recognition", desc: "Automated ANPR / ALPR high-speed toll booth processing and municipal parking access enforcement systems." },
    { icon: <ShieldCheck size={26} color="#00FF9D" />, title: "Quality Control", desc: "Automated verification of packaging integrity, component alignment, and labeling accuracy before shipment." }
  ];

  return (
    <section className="section-padding" style={{ position: 'relative', background: 'rgba(10,10,14,0.4)', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
      <div className="container">
        <motion.div variants={fadeUpVariant} initial="hidden" whileInView="show" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h4 style={{ color: '#00FF9D', fontSize: '0.85rem', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '1rem' }}>SECTION 10 • VISUAL PERCEPTION</h4>
          <h2 className="heading-lg" style={{ marginBottom: '1.5rem' }}>
            COMPUTER VISION <span className="glow-text-emerald">SOLUTIONS</span>
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', maxWidth: '700px', margin: '0 auto', lineHeight: 1.6 }}>
            Grant your enterprise software spatial awareness and sub-millisecond visual inspection capabilities using custom convolutional neural networks.
          </p>
        </motion.div>

        <div style={{ maxWidth: '960px', margin: '0 auto 3.5rem' }}>
          <VisualFrame
            src="/images/vaioms_ai_visual.png"
            alt="Computer vision neural perception network"
            height="280px"
            accentColor="#00FF9D"
          />
        </div>

        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}
        >
          {visionCards.map((v, i) => (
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
                  {v.icon}
                </div>
                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#FFF' }}>
                  <HighlightText text={v.title} />
                </h3>
              </div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: 1.6 }}>
                <HighlightText text={v.desc} />
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ComputerVisionSolutions;

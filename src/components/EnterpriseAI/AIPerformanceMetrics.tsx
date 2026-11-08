import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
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

const CounterItem: React.FC<{ value: string; label: string; suffix?: string; color: string }> = ({ value, label, suffix = '', color }) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [displayValue, setDisplayValue] = useState("0");

  useEffect(() => {
    if (!isInView) return;

    // Extract number from value string
    const numericPart = parseFloat(value.replace(/[^0-9.]/g, ''));
    if (isNaN(numericPart)) {
      setDisplayValue(value);
      return;
    }

    const duration = 2000;
    const steps = 60;
    const stepTime = duration / steps;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      const progress = currentStep / steps;
      // easeOutQuad
      const easeProgress = 1 - (1 - progress) * (1 - progress);
      const currentVal = numericPart * easeProgress;

      if (value.includes('.')) {
        setDisplayValue(currentVal.toFixed(1));
      } else {
        setDisplayValue(Math.floor(currentVal).toString());
      }

      if (currentStep >= steps) {
        setDisplayValue(value.replace(/[^0-9.]/g, ''));
        clearInterval(timer);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [isInView, value]);

  // Determine prefix/suffix from original string
  const prefix = value.startsWith('$') ? '$' : '';
  const endSuffix = value.replace(/^[0-9.$]+/, '') || suffix;

  return (
    <motion.div
      ref={ref}
      variants={fadeUpVariant}
      className="dark-card"
      whileHover={{ y: -6, borderColor: color }}
      style={{
        padding: '2.5rem 1.5rem',
        textAlign: 'center',
        border: '1px solid rgba(255, 255, 255, 0.08)',
        borderRadius: '20px',
        background: 'linear-gradient(145deg, rgba(20,20,28,0.7) 0%, rgba(10,10,14,0.9) 100%)',
        boxShadow: `0 10px 30px ${color}11`,
        transition: 'all 0.3s ease'
      }}
    >
      <div style={{ fontSize: '3.2rem', fontWeight: 800, color: color, fontFamily: 'Space Grotesk, sans-serif', marginBottom: '0.5rem', letterSpacing: '-1px' }}>
        {prefix}{displayValue}{endSuffix}
      </div>
      <div style={{ fontSize: '1rem', fontWeight: 700, color: '#FFF', letterSpacing: '0.5px' }}>
        <HighlightText text={label} />
      </div>
    </motion.div>
  );
};

const AIPerformanceMetrics: React.FC = () => {
  const metrics = [
    { value: "99.8%", label: "Model Accuracy", color: "#00D4FF" },
    { value: "85%", label: "Process Automation", color: "#00FF9D" },
    { value: "5X", label: "Decision Speed", color: "#00D4FF" },
    { value: "70%", label: "Operational Cost Reduction", color: "#00FF9D" },
    { value: "10M+", label: "Predictions Processed", color: "#00D4FF" }
  ];

  return (
    <section className="section-padding" style={{ position: 'relative', background: 'rgba(8,10,14,0.5)', borderTop: '1px solid rgba(255,255,255,0.05)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
      <div className="container">
        <motion.div variants={fadeUpVariant} initial="hidden" whileInView="show" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '5rem' }}>
          <h4 style={{ color: '#00FF9D', fontSize: '0.85rem', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '1rem' }}>SECTION 12 • PROVEN ROI</h4>
          <h2 className="heading-lg" style={{ marginBottom: '1.5rem' }}>
            <HighlightText text="AI" /> PERFORMANCE <span className="glow-text-emerald">METRICS</span>
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', maxWidth: '700px', margin: '0 auto', lineHeight: 1.6 }}>
            Quantifiable business impact achieved across global Fortune 500 deployments after integrating our autonomous artificial intelligence architecture.
          </p>
        </motion.div>

        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem' }}
        >
          {metrics.map((m, i) => (
            <CounterItem key={i} value={m.value} label={m.label} color={m.color} />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default AIPerformanceMetrics;

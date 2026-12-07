import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  GraduationCap, Award, BookOpen, Users, Globe, Clock, 
  Sparkles, ArrowRight, Play, CheckCircle2, Shield, Zap, Cpu
} from 'lucide-react';
import HighlightText from '../HighlightText';
import AmbientVideoHeroBackdrop from '../Media/AmbientVideoHeroBackdrop';

const fadeUpVariant = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const pulseVariant = {
  animate: {
    scale: [1, 1.05, 1],
    opacity: [0.7, 1, 0.7],
    transition: { duration: 3, repeat: Infinity }
  }
};

interface StatsProps {
  onBrowseClick: () => void;
  onExpertClick: () => void;
}

const TrainingHero: React.FC<StatsProps> = ({ onBrowseClick, onExpertClick }) => {
  const [counters, setCounters] = useState({
    courses: 0,
    paths: 0,
    technologies: 0,
    trainers: 0,
    certifications: 0,
    customers: 0,
    countries: 0,
    hours: 0
  });

  useEffect(() => {
    const duration = 2000;
    const steps = 40;
    const interval = duration / steps;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      const progress = step / steps;
      setCounters({
        courses: Math.floor(140 * progress),
        paths: Math.floor(18 * progress),
        technologies: Math.floor(35 * progress),
        trainers: Math.floor(50 * progress),
        certifications: Math.floor(24 * progress),
        customers: Math.floor(450 * progress),
        countries: Math.floor(65 * progress),
        hours: Math.floor(12500 * progress)
      });
      if (step >= steps) clearInterval(timer);
    }, interval);

    return () => clearInterval(timer);
  }, []);

  const stats = [
    { label: "Available Courses", value: `${counters.courses}+`, icon: <BookOpen size={20} color="#00D4FF" /> },
    { label: "Learning Paths", value: `${counters.paths}`, icon: <GraduationCap size={20} color="#00F5A0" /> },
    { label: "Technologies", value: `${counters.technologies}+`, icon: <Cpu size={20} color="#8A2BE2" /> },
    { label: "Expert Trainers", value: `${counters.trainers}+`, icon: <Users size={20} color="#FF007A" /> },
    { label: "Certifications", value: `${counters.certifications}`, icon: <Award size={20} color="#00D4FF" /> },
    { label: "Enterprise Customers", value: `${counters.customers}+`, icon: <Shield size={20} color="#00F5A0" /> },
    { label: "Countries Served", value: `${counters.countries}`, icon: <Globe size={20} color="#8A2BE2" /> },
    { label: "Training Hours", value: `${counters.hours.toLocaleString()}+`, icon: <Clock size={20} color="#FF007A" /> },
  ];

  return (
    <div style={{ position: 'relative', overflow: 'hidden', paddingBottom: '4rem' }}>
      {/* SECTION 1: HERO */}
      <section style={{ position: 'relative', paddingTop: '160px', paddingBottom: '80px', minHeight: '85vh', display: 'flex', alignItems: 'center', overflow: 'hidden' }}>
        <AmbientVideoHeroBackdrop
          mp4Src="/videos/domains/ai-ambient.mp4"
          webmSrc="/videos/domains/ai-ambient.webm"
          posterSrc="/images/domains/digital-infra.jpg"
          alt="VAIOMS global learning academy environment"
          accentColor="cyan"
          opacity={0.34}
        />
        <div className="grid-bg" style={{ opacity: 0.25, position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, zIndex: 0, pointerEvents: 'none' }} />
        
        {/* Floating Neon Orbs */}
        <motion.div 
          variants={pulseVariant} 
          animate="animate"
          style={{ position: 'absolute', top: '25%', left: '10%', width: '350px', height: '350px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(0,212,255,0.2) 0%, transparent 70%)', filter: 'blur(50px)', zIndex: 0, pointerEvents: 'none' }} 
        />
        <motion.div 
          variants={pulseVariant} 
          animate="animate"
          style={{ position: 'absolute', bottom: '15%', right: '10%', width: '400px', height: '400px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(0,245,160,0.15) 0%, transparent 70%)', filter: 'blur(60px)', zIndex: 0, pointerEvents: 'none' }} 
        />

        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 360px), 1fr))', gap: '4rem', alignItems: 'center' }}>
            
            {/* Left Content */}
            <motion.div variants={fadeUpVariant} initial="hidden" animate="show">
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.6rem', padding: '0.5rem 1.2rem', borderRadius: '50px', background: 'rgba(0, 212, 255, 0.08)', border: '1px solid rgba(0, 212, 255, 0.25)', marginBottom: '1.5rem', boxShadow: '0 0 20px rgba(0, 212, 255, 0.15)' }}>
                <Sparkles size={16} color="#00D4FF" />
                <span style={{ fontSize: '0.85rem', fontWeight: 600, color: '#00D4FF', letterSpacing: '1px', textTransform: 'uppercase' }}>
                  VAIOMS GLOBAL LEARNING ACADEMY
                </span>
              </div>

              <h1 className="heading-xl" style={{ fontSize: 'clamp(2.1rem, 3.8vw, 3.6rem)', lineHeight: 1.1, marginBottom: '1.5rem', fontWeight: 800 }}>
                Enterprise Training &amp; <br />
                <span style={{ background: 'linear-gradient(90deg, #00D4FF 0%, #00F5A0 50%, #8A2BE2 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', filter: 'drop-shadow(0 0 30px rgba(0,212,255,0.3))' }}>
                  Certification Platform
                </span>
              </h1>

              <p style={{ color: 'var(--text-secondary)', fontSize: '1.15rem', lineHeight: 1.8, marginBottom: '2.5rem', maxWidth: '620px' }}>
                Upskill engineers, enterprises and professionals through world-class training across <HighlightText text="AI" /> (Artificial Intelligence), Telecom, Quantum Computing and Real Estate Technologies. Built directly from carrier-grade industry specifications and FORTUNE 500 deployment standards.
              </p>

              <div style={{ display: 'flex', gap: '1.2rem', flexWrap: 'wrap', alignItems: 'center' }}>
                <button 
                  onClick={onBrowseClick}
                  className="btn-cyan-solid" 
                  style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', padding: '1rem 2.2rem', fontSize: '1rem', fontWeight: 700, borderRadius: '12px', boxShadow: '0 0 25px rgba(0,212,255,0.4)', cursor: 'pointer' }}
                >
                  <BookOpen size={18} />
                  Browse Training
                  <ArrowRight size={18} />
                </button>

                <button 
                  onClick={onExpertClick}
                  className="btn-outline-cyan" 
                  style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', padding: '1rem 2.2rem', fontSize: '1rem', fontWeight: 600, borderRadius: '12px', color: '#FFFFFF', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(0, 212, 255, 0.35)', cursor: 'pointer' }}
                >
                  <Users size={18} />
                  Talk to Expert
                </button>
              </div>

              {/* Trust Badges */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '2rem', marginTop: '3rem', paddingTop: '2rem', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#00F5A0', fontSize: '0.9rem', fontWeight: 600 }}>
                  <CheckCircle2 size={18} /> 3GPP &amp; O-RAN Aligned
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#00D4FF', fontSize: '0.9rem', fontWeight: 600 }}>
                  <CheckCircle2 size={18} /> ISO 27001 Certified Labs
                </div>
              </div>
            </motion.div>

            {/* Right Content: Animated Learning Illustration */}
            <motion.div 
              variants={fadeUpVariant} 
              initial="hidden" 
              animate="show"
              style={{ position: 'relative', display: 'flex', justifyContent: 'center' }}
            >
              <div style={{ position: 'relative', width: '100%', maxWidth: '540px', background: 'rgba(15, 18, 25, 0.7)', border: '1px solid rgba(0, 212, 255, 0.25)', borderRadius: '24px', padding: '2rem', backdropFilter: 'blur(20px)', boxShadow: '0 20px 60px rgba(0, 0, 0, 0.6), 0 0 40px rgba(0, 212, 255, 0.12)' }}>
                
                {/* Header bar */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', paddingBottom: '1rem', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                    <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#FF007A' }} />
                    <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#FFD700' }} />
                    <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#00F5A0' }} />
                    <span style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', marginLeft: '0.5rem' }}>vaioms-lms-enterprise-node.sh</span>
                  </div>
                  <span style={{ fontSize: '0.75rem', padding: '0.2rem 0.6rem', borderRadius: '20px', background: 'rgba(0, 245, 160, 0.15)', color: '#00F5A0', fontWeight: 600 }}>LIVE CLOUD LABS</span>
                </div>

                {/* Simulated Visual Pipeline */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
                  <div style={{ background: 'rgba(0, 212, 255, 0.05)', border: '1px solid rgba(0, 212, 255, 0.2)', borderRadius: '14px', padding: '1.2rem', position: 'relative', overflow: 'hidden' }}>
                    <div style={{ fontSize: '0.75rem', color: '#00D4FF', fontWeight: 700, marginBottom: '0.4rem' }}>TELECOM MASTER CLASS</div>
                    <div style={{ fontSize: '0.95rem', fontWeight: 600, color: '#fff', marginBottom: '0.8rem' }}>5G (SA) RAN Signaling &amp; Operations</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.8rem', color: '#00F5A0' }}>
                      <Play size={14} /> Active Node • 16 Hrs
                    </div>
                  </div>

                  <div style={{ background: 'rgba(138, 43, 226, 0.05)', border: '1px solid rgba(138, 43, 226, 0.2)', borderRadius: '14px', padding: '1.2rem', position: 'relative', overflow: 'hidden' }}>
                    <div style={{ fontSize: '0.75rem', color: '#8A2BE2', fontWeight: 700, marginBottom: '0.4rem' }}>AI AGENT SWARMS</div>
                    <div style={{ fontSize: '0.95rem', fontWeight: 600, color: '#fff', marginBottom: '0.8rem' }}>Enterprise RAG &amp; LLM Fine-Tuning</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.8rem', color: '#00D4FF' }}>
                      <Zap size={14} /> GPU Cluster Live
                    </div>
                  </div>
                </div>

                {/* Animated Training Pipeline Graph */}
                <div style={{ background: 'rgba(5, 5, 5, 0.8)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '16px', padding: '1.2rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Certification Pipeline Progress</span>
                    <span style={{ fontSize: '0.8rem', color: '#00F5A0', fontWeight: 600 }}>98.4% Accuracy</span>
                  </div>
                  
                  {/* Progress bars */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', marginBottom: '0.3rem', color: '#ccc' }}>
                        <span>Module 1: RF &amp; MIMO Air Interface</span>
                        <span style={{ color: '#00D4FF' }}>Completed [100%]</span>
                      </div>
                      <div style={{ width: '100%', height: '6px', background: 'rgba(255,255,255,0.1)', borderRadius: '4px', overflow: 'hidden' }}>
                        <div style={{ width: '100%', height: '100%', background: 'linear-gradient(90deg, #00D4FF, #00F5A0)' }} />
                      </div>
                    </div>

                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', marginBottom: '0.3rem', color: '#ccc' }}>
                        <span>Module 2: O-RAN Fronthaul Split 7-2x Lab</span>
                        <span style={{ color: '#00F5A0' }}>In Progress [75%]</span>
                      </div>
                      <div style={{ width: '100%', height: '6px', background: 'rgba(255,255,255,0.1)', borderRadius: '4px', overflow: 'hidden' }}>
                        <div style={{ width: '75%', height: '100%', background: 'linear-gradient(90deg, #00F5A0, #8A2BE2)' }} />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating Certificate Badge Overlay */}
                <motion.div 
                  animate={{ y: [-6, 6, -6] }} 
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  style={{ position: 'absolute', bottom: '-25px', right: '-20px', background: 'linear-gradient(135deg, #00D4FF 0%, #0055ff 100%)', padding: '1rem 1.5rem', borderRadius: '16px', boxShadow: '0 15px 30px rgba(0, 212, 255, 0.4)', display: 'flex', alignItems: 'center', gap: '0.8rem', border: '1px solid rgba(255,255,255,0.3)', zIndex: 5 }}
                >
                  <Award size={28} color="#fff" />
                  <div>
                    <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.8)', fontWeight: 600, textTransform: 'uppercase' }}>CERTIFIED CREDENTIAL</div>
                    <div style={{ fontSize: '0.95rem', color: '#fff', fontWeight: 800 }}>VAIOMS 5G / AI Architect</div>
                  </div>
                </motion.div>

              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* SECTION 2: ENTERPRISE STATISTICS */}
      <section style={{ position: 'relative', zIndex: 10 }}>
        <div className="container">
          <div style={{ background: 'rgba(255, 255, 255, 0.02)', border: '1px solid rgba(0, 212, 255, 0.2)', borderRadius: '24px', padding: '3rem 2rem', backdropFilter: 'blur(16px)', boxShadow: '0 10px 40px rgba(0,0,0,0.4)' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '2rem', textAlign: 'center' }}>
              {stats.map((item, idx) => (
                <motion.div 
                  key={idx}
                  variants={fadeUpVariant}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.05 }}
                  style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '1rem', borderRight: idx < stats.length - 1 ? '1px solid rgba(255,255,255,0.05)' : 'none' }}
                >
                  <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(255,255,255,0.04)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem', border: '1px solid rgba(255,255,255,0.1)' }}>
                    {item.icon}
                  </div>
                  <div style={{ fontSize: '2.2rem', fontWeight: 800, color: '#fff', marginBottom: '0.3rem', fontFamily: 'Space Grotesk, sans-serif' }}>
                    {item.value}
                  </div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 500 }}>
                    {item.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default TrainingHero;

import React, { useRef } from 'react';
import Layout from '../components/Layout';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Brain, ArrowRight, Sparkles } from 'lucide-react';
import HighlightText from '../components/HighlightText';
import AmbientVideoHeroBackdrop from '../components/Media/AmbientVideoHeroBackdrop';

// Import all 14 modular sections
import AIInfrastructureGrid from '../components/EnterpriseAI/AIInfrastructureGrid';
import AIIndustrySolutions from '../components/EnterpriseAI/AIIndustrySolutions';
import GenerativeAIPlatform from '../components/EnterpriseAI/GenerativeAIPlatform';
import AIAgentEcosystem from '../components/EnterpriseAI/AIAgentEcosystem';
import AIDevLifecycle from '../components/EnterpriseAI/AIDevLifecycle';
import AITechStack from '../components/EnterpriseAI/AITechStack';
import DigitalTwinSection from '../components/EnterpriseAI/DigitalTwinSection';
import AINetworkIntelligence from '../components/EnterpriseAI/AINetworkIntelligence';
import ComputerVisionSolutions from '../components/EnterpriseAI/ComputerVisionSolutions';
import AIEnterpriseAutomation from '../components/EnterpriseAI/AIEnterpriseAutomation';
import AIPerformanceMetrics from '../components/EnterpriseAI/AIPerformanceMetrics';
import WhyVAIOMSAI from '../components/EnterpriseAI/WhyVAIOMSAI';
import AICaseStudies from '../components/EnterpriseAI/AICaseStudies';
import AIArchitectureDiagram from '../components/EnterpriseAI/AIArchitectureDiagram';

const fadeUpVariant: any = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8 } }
};

const ParallaxDivider = ({ imageSrc }: { imageSrc: string }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]);

  return (
    <div ref={ref} style={{ height: '45vh', position: 'relative', overflow: 'hidden', margin: '4rem 0', borderRadius: '24px', border: '1px solid rgba(255,255,255,0.08)' }}>
      <motion.div style={{
        position: 'absolute',
        top: 0, left: 0, right: 0, bottom: '-40%',
        y,
        backgroundImage: `url(${imageSrc})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        zIndex: 0,
      }} />
      <div style={{
        position: 'absolute',
        top: 0, left: 0, right: 0, bottom: 0,
        background: 'linear-gradient(to bottom, rgba(10,10,12,0.9) 0%, rgba(10,10,12,0.4) 50%, rgba(10,10,12,0.9) 100%)',
        zIndex: 1,
      }} />
    </div>
  );
};

const EnterpriseAI: React.FC = () => {
  return (
    <Layout>
      <div style={{ backgroundColor: '#050505', color: '#FFFFFF', minHeight: '100vh', overflowX: 'hidden' }}>
        
        {/* SECTION 1: HERO SECTION */}
        <section style={{ position: 'relative', overflow: 'hidden', paddingTop: '9.5rem', paddingBottom: '2rem' }}>
          <AmbientVideoHeroBackdrop
            mp4Src="/videos/domains/ai-ambient.mp4"
            webmSrc="/videos/domains/ai-ambient.webm"
            posterSrc="/images/domains/ai-neural.jpg"
            alt="Enterprise AI neural network lattice"
            accentColor="cyan"
            opacity={0.38}
          />
          <div className="container" style={{ position: 'relative', zIndex: 1, paddingBottom: '4rem' }}>

          <motion.div 
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-50px" }}
            style={{ textAlign: 'center', marginBottom: '5rem', position: 'relative', zIndex: 1 }}
          >
            <div className="page-top-pill" style={{ color: '#00D4FF', border: '1px solid #00D4FF', display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem', padding: '0.5rem 1.2rem', borderRadius: '50px', fontSize: '0.75rem', fontWeight: 700, letterSpacing: '2px', background: 'rgba(0, 212, 255, 0.08)' }}>
              <Brain size={16} className="animate-pulse" /> ARTIFICIAL INTELLIGENCE PLATFORM
            </div>
            
            <h1 className="heading-xl" style={{ margin: '1rem 0', fontSize: 'clamp(2.5rem, 6vw, 4.8rem)', fontWeight: 900, lineHeight: 1.1 }}>
              <span>INTELLIGENCE AT</span>
              <br />
              <span className="glow-text-cyan">ENTERPRISE SCALE</span>
            </h1>
            
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem', maxWidth: '750px', margin: '1.5rem auto 3rem', lineHeight: 1.6 }}>
              From autonomous <HighlightText text="AI" /> agents to predictive models, our <HighlightText text="AI" /> platform transforms how enterprises operate, decide and scale.
            </p>

            {/* Animated AI Brain Visual / Node Network */}
            <motion.div 
              animate={{ scale: [1, 1.03, 1], filter: ['drop-shadow(0 0 20px rgba(0,212,255,0.3))', 'drop-shadow(0 0 35px rgba(0,255,157,0.5))', 'drop-shadow(0 0 20px rgba(0,212,255,0.3))'] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              style={{
                width: '120px',
                height: '120px',
                margin: '0 auto 2rem',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, rgba(0,212,255,0.15), rgba(0,255,157,0.15))',
                border: '2px solid #00D4FF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative'
              }}
            >
              <Brain size={64} color="#00D4FF" />
              
              {/* Orbiting Particles */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 12, ease: "linear" }}
                style={{ position: 'absolute', width: '160px', height: '160px', border: '1px dashed rgba(0, 255, 157, 0.4)', borderRadius: '50%' }}
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ repeat: Infinity, duration: 18, ease: "linear" }}
                style={{ position: 'absolute', width: '200px', height: '200px', border: '1px dotted rgba(0, 212, 255, 0.3)', borderRadius: '50%' }}
              />
            </motion.div>
          </motion.div>

          <ParallaxDivider imageSrc="/images/vaioms_parallax_ai.png" />
          </div>
        </section>

        {/* SECTION 2: AI INFRASTRUCTURE */}
        <AIInfrastructureGrid />

        {/* SECTION 3: AI SOLUTIONS BY INDUSTRY */}
        <AIIndustrySolutions />

        {/* SECTION 4: GENERATIVE AI PLATFORM */}
        <GenerativeAIPlatform />

        {/* SECTION 5: AI AGENT ECOSYSTEM */}
        <AIAgentEcosystem />

        {/* SECTION 6: AI DEVELOPMENT LIFECYCLE */}
        <AIDevLifecycle />

        {/* SECTION 7: AI TECHNOLOGY STACK */}
        <AITechStack />

        {/* SECTION 8: DIGITAL TWIN INTELLIGENCE (MIGRATED FROM TELECOM) */}
        <DigitalTwinSection />

        {/* SECTION 9: AI-DRIVEN NETWORK INTELLIGENCE (MIGRATED FROM TELECOM) */}
        <AINetworkIntelligence />

        {/* SECTION 10: COMPUTER VISION SOLUTIONS */}
        <ComputerVisionSolutions />

        {/* SECTION 11: ENTERPRISE AI AUTOMATION */}
        <AIEnterpriseAutomation />

        {/* SECTION 12: AI PERFORMANCE METRICS */}
        <AIPerformanceMetrics />

        {/* SECTION 13: WHY VAIOMS AI */}
        <WhyVAIOMSAI />

        {/* SECTION 14: CASE STUDIES */}
        <AICaseStudies />

        {/* SECTION 15: ENTERPRISE AI ARCHITECTURE */}
        <AIArchitectureDiagram />

        {/* SECTION 16: FINAL CTA */}
        <section className="section-padding" style={{ position: 'relative', overflow: 'hidden', background: 'linear-gradient(180deg, rgba(10,10,14,0.6) 0%, rgba(5,5,8,0.95) 100%)', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
          
          {/* Enhanced CTA Background Animation */}
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, zIndex: 0 }}>
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.15, 0.3, 0.15]
              }}
              transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
              style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                width: '80vw',
                height: '80vw',
                maxWidth: '900px',
                maxHeight: '900px',
                background: 'radial-gradient(circle, rgba(0, 212, 255, 0.25) 0%, rgba(0, 255, 157, 0.15) 40%, transparent 70%)',
                filter: 'blur(80px)',
                borderRadius: '50%'
              }}
            />
          </div>

          <div className="container" style={{ position: 'relative', zIndex: 1, textAlign: 'center', padding: '4rem 0' }}>
            <motion.div variants={fadeUpVariant} initial="hidden" whileInView="show" viewport={{ once: true }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: '#00FF9D', fontSize: '0.8rem', fontWeight: 700, letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '1.5rem' }}>
                <Sparkles size={16} /> ENTERPRISE INITIATION
              </div>
              
              <h2 className="heading-xl" style={{ fontSize: 'clamp(2rem, 4.5vw, 3.5rem)', marginBottom: '1.5rem', fontWeight: 800 }}>
                Ready to Transform Your <br />
                Enterprise with <HighlightText text="AI" />?
              </h2>

              <p style={{ color: 'var(--text-secondary)', fontSize: '1.15rem', maxWidth: '650px', margin: '0 auto 2.5rem', lineHeight: 1.6 }}>
                Connect with our senior artificial intelligence architects to evaluate your technical readiness, map sovereign LLM deployments, and engineer custom autonomous agent workflows.
              </p>

              <motion.button 
                whileHover={{ scale: 1.05, boxShadow: '0 0 35px rgba(0, 212, 255, 0.6)' }}
                whileTap={{ scale: 0.98 }}
                className="btn-cyan-solid" 
                style={{ 
                  backgroundColor: '#00D4FF', 
                  color: '#000', 
                  padding: '1.2rem 2.8rem', 
                  fontSize: '1.05rem', 
                  fontWeight: 800, 
                  borderRadius: '50px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  border: 'none',
                  cursor: 'pointer',
                  boxShadow: '0 0 25px rgba(0, 212, 255, 0.4)'
                }}
              >
                Schedule an <HighlightText text="AI" /> Consultation <ArrowRight size={20} />
              </motion.button>
            </motion.div>
          </div>
        </section>

      </div>
    </Layout>
  );
};

export default EnterpriseAI;

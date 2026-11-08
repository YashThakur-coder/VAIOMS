import React, { useRef } from 'react';
import Layout from '../components/Layout';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Cpu, Radio, Settings, ChevronRight } from 'lucide-react';
import HighlightText from '../components/HighlightText';
import { Link } from 'react-router-dom';

const staggerContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

const fadeUpVariant = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8 } }
};

const Home: React.FC = () => {
  const showcaseRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: showcaseRef,
    offset: ["start end", "end start"]
  });
  const yParallax = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]);

  return (
    <Layout>
      {/* Hero Section */}
      <section style={{ position: 'relative', height: '100vh', display: 'flex', alignItems: 'center', overflow: 'hidden' }}>
        <video 
          autoPlay 
          muted 
          loop 
          playsInline
          style={{
            position: 'absolute',
            top: '50%', 
            left: '50%', 
            transform: 'translate(-50%, -50%)',
            minWidth: '100%',
            minHeight: '100%',
            width: 'auto',
            height: 'auto',
            zIndex: -2,
            objectFit: 'cover'
          }}
          poster="/images/vaioms_hero_bg.png"
        >
          <source src="https://assets.mixkit.co/videos/preview/mixkit-abstract-technology-network-connections-background-loop-27357-large.mp4" type="video/mp4" />
        </video>
        <div style={{
          position: 'absolute',
          top: 0, left: 0, right: 0, bottom: 0,
          background: 'linear-gradient(to bottom, rgba(10,10,10,0.6) 0%, rgba(10,10,10,0.8) 100%)',
          zIndex: -1,
        }} />
        
        <div className="container" style={{ zIndex: 1 }}>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2 }}
            style={{ maxWidth: '800px' }}
          >
            <h1 className="heading-xl" style={{ marginBottom: '1.5rem', textShadow: '0 4px 20px rgba(0,0,0,0.5)' }}>
              ENGINEERING THE <span className="glow-text-cyan">FUTURE</span> OF <HighlightText text="AI" />, TELECOM & ROBOTICS
            </h1>
            <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', marginBottom: '3rem', maxWidth: '600px', lineHeight: 1.6 }}>
              Building intelligent, scalable infrastructure for next-generation industries.
            </p>
            <Link to="/ai" className="btn-cyan-solid">
              Explore Solutions
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Industries Section */}
      <section className="section-padding" style={{ position: 'relative' }}>
        <div className="glow-green" style={{ top: '20%', right: '10%' }} />
        <div className="container">
          <motion.div 
            initial="hidden" whileInView="show" viewport={{ once: true, margin: "-100px" }}
            variants={fadeUpVariant}
            style={{ textAlign: 'center', marginBottom: '4rem' }}
          >
            <h2 className="heading-lg">Core Industries</h2>
          </motion.div>
          
          <motion.div 
            variants={staggerContainer}
            initial="hidden" whileInView="show" viewport={{ once: true, margin: "-100px" }}
            style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}
          >
            <motion.div variants={fadeUpVariant}>
              <Link to="/ai">
                <motion.div whileHover={{ scale: 1.03 }} transition={{ type: "spring", stiffness: 400, damping: 25 }} className="glass-panel" style={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', cursor: 'pointer' }}>
                  <div style={{ padding: '1.5rem', borderRadius: '50%', backgroundColor: 'rgba(0, 212, 255, 0.1)', marginBottom: '1.5rem' }}>
                    <Cpu size={40} color="#00D4FF" />
                  </div>
                  <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}><HighlightText text="AI" /></h3>
                  <p style={{ color: 'var(--text-secondary)' }}>Intelligent systems & automation</p>
                </motion.div>
              </Link>
            </motion.div>

            <motion.div variants={fadeUpVariant}>
              <Link to="/telecom">
                <motion.div whileHover={{ scale: 1.03 }} transition={{ type: "spring", stiffness: 400, damping: 25 }} className="glass-panel" style={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', cursor: 'pointer' }}>
                  <div style={{ padding: '1.5rem', borderRadius: '50%', backgroundColor: 'rgba(0, 255, 157, 0.1)', marginBottom: '1.5rem' }}>
                    <Radio size={40} color="#00FF9D" />
                  </div>
                  <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Telecom</h3>
                  <p style={{ color: 'var(--text-secondary)' }}>Next-gen connectivity solutions</p>
                </motion.div>
              </Link>
            </motion.div>

            <motion.div variants={fadeUpVariant}>
              <Link to="/robotics">
                <motion.div whileHover={{ scale: 1.03 }} transition={{ type: "spring", stiffness: 400, damping: 25 }} className="glass-panel" style={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', cursor: 'pointer' }}>
                  <div style={{ padding: '1.5rem', borderRadius: '50%', backgroundColor: 'rgba(255, 94, 0, 0.1)', marginBottom: '1.5rem' }}>
                    <Settings size={40} color="#FF5E00" />
                  </div>
                  <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Robotics</h3>
                  <p style={{ color: 'var(--text-secondary)' }}>Autonomous systems & Industrial <HighlightText text="AI" /></p>
                </motion.div>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Telecom Preview Section */}
      <section className="section-padding" style={{ backgroundColor: 'rgba(25, 25, 25, 0.2)', borderTop: '1px solid var(--panel-border)', borderBottom: '1px solid var(--panel-border)' }}>
        <div className="container">
          <motion.div 
            initial="hidden" whileInView="show" viewport={{ once: true }}
            variants={fadeUpVariant}
            style={{ textAlign: 'center', marginBottom: '4rem' }}
          >
            <h2 className="heading-md" style={{ marginBottom: '1rem' }}>Next-Generation Infrastructure</h2>
            <p style={{ color: 'var(--text-secondary)' }}>Connecting the future, today.</p>
          </motion.div>

          <motion.div 
            variants={staggerContainer}
            initial="hidden" whileInView="show" viewport={{ once: true }}
            style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '1.5rem' }}
          >
            {['6G', '5G', '4G', 'WiFi', 'UBR'].map((tech) => (
              <motion.div key={tech} variants={fadeUpVariant} whileHover={{ scale: 1.05 }} className="dark-card" style={{ flex: '1 1 180px', maxWidth: '220px', textAlign: 'center', padding: '2rem 1.5rem', cursor: 'default' }}>
                <h4 style={{ fontSize: '1.8rem', color: '#00FF9D', marginBottom: '1rem', fontWeight: 700 }}>{tech}</h4>
                <div style={{ width: '40px', height: '2px', backgroundColor: 'rgba(255,255,255,0.1)', margin: '0 auto 1.5rem' }} />
                <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '1px' }}>Advanced Protocol</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Visual Showcase Section (Parallax) */}
      <section ref={showcaseRef} style={{ position: 'relative', height: '70vh', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
        <motion.div style={{
          position: 'absolute',
          top: '-20%', left: 0, right: 0, bottom: '-20%',
          y: yParallax,
          backgroundImage: 'url(/images/vaioms_parallax_home.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          zIndex: -2,
        }} />
        <div style={{
          position: 'absolute',
          top: 0, left: 0, right: 0, bottom: 0,
          background: 'linear-gradient(to right, rgba(10,10,10,0.9) 0%, rgba(10,10,10,0.5) 50%, rgba(10,10,10,0.9) 100%)',
          zIndex: -1,
        }} />
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <h2 className="heading-lg" style={{ textAlign: 'center', letterSpacing: '4px', zIndex: 1, lineHeight: 1.4 }}>
            GLOBAL TECHNOLOGY.<br />
            <span className="glow-text-cyan">INFINITE POSSIBILITIES.</span>
          </h2>
        </motion.div>
      </section>

      {/* Global Presence Preview */}
      <section className="section-padding" style={{ backgroundColor: 'rgba(10, 10, 10, 0.95)' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <motion.div variants={fadeUpVariant} initial="hidden" whileInView="show" viewport={{ once: true }}>
            <h4 style={{ color: '#00FF9D', fontSize: '0.8rem', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '1rem' }}>GLOBAL FOOTPRINT</h4>
            <h2 className="heading-md" style={{ marginBottom: '2rem' }}>ENTERPRISE ECOSYSTEM</h2>
            <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto 3rem', lineHeight: 1.6 }}>
              Operating across major global hubs to deliver cutting-edge technology and infrastructure solutions worldwide.
            </p>
          </motion.div>

          <motion.div 
            variants={fadeUpVariant} initial="hidden" whileInView="show" viewport={{ once: true }}
            style={{ position: 'relative', width: '100%', maxWidth: '800px', margin: '0 auto', height: '300px', background: 'rgba(255,255,255,0.02)', borderRadius: '16px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.05)', marginBottom: '3rem' }}
          >
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, opacity: 0.2, backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 1000 500\'%3E%3Cpath fill=\'%23ffffff\' d=\'M100,100 Q150,50 200,100 T300,100 T400,150 T500,100 T600,150 T700,100 T800,150 T900,100\'/%3E%3C/svg%3E")', backgroundSize: 'cover' }} />
            
            {[
              { top: '30%', left: '20%' }, { top: '35%', left: '28%' }, { top: '25%', left: '48%' }, 
              { top: '28%', left: '52%' }, { top: '45%', left: '62%' }, { top: '55%', left: '78%' }, { top: '35%', left: '85%' }
            ].map((loc, i) => (
              <div key={i} style={{ position: 'absolute', top: loc.top, left: loc.left }}>
                <div className="ping-dot" style={{ backgroundColor: '#00D4FF' }} />
              </div>
            ))}
          </motion.div>

          <Link to="/company" className="btn-secondary" style={{ borderColor: '#00FF9D', color: '#00FF9D' }}>
            Explore Global Presence
          </Link>
        </div>
      </section>

      {/* Offerings Section */}
      <section className="section-padding">
        <div className="container">
          <motion.div variants={fadeUpVariant} initial="hidden" whileInView="show" viewport={{ once: true }}>
            <h2 className="heading-md" style={{ marginBottom: '3rem' }}>Our Offerings</h2>
          </motion.div>
          <motion.div 
            variants={staggerContainer}
            initial="hidden" whileInView="show" viewport={{ once: true }}
            style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem' }}
          >
            {['Products', 'Services', 'Consultancy', 'Benchmarking', 'Advisory'].map((item) => (
              <motion.div key={item} variants={fadeUpVariant} whileHover={{ scale: 1.02, x: 5 }} style={{ 
                padding: '2rem 1.5rem', 
                border: '1px solid rgba(255,255,255,0.05)', 
                background: 'rgba(25,25,25,0.3)',
                borderRadius: '8px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                cursor: 'pointer'
              }}
              >
                <span style={{ fontFamily: 'Space Grotesk', fontWeight: 600, fontSize: '1.2rem' }}><HighlightText text={item} /></span>
                <ChevronRight size={20} color="#00D4FF" />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding" style={{ textAlign: 'center', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <motion.div variants={fadeUpVariant} initial="hidden" whileInView="show" viewport={{ once: true }} className="container">
          <h2 className="heading-md" style={{ marginBottom: '2rem' }}>Ready to Partner with VAIOMS?</h2>
          <Link to="/contact" className="btn-cyan-solid">
            Start a Conversation
          </Link>
        </motion.div>
      </section>

    </Layout>
  );
};

export default Home;

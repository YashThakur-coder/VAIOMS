import React, { useRef, useState, useEffect } from 'react';
import Layout from '../components/Layout';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { Cpu, Radio, Settings, ChevronRight, ChevronDown, ArrowRight } from 'lucide-react';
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
  const heroRef = useRef<HTMLElement | null>(null);
  const showcaseRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const [videoReady, setVideoReady] = useState(false);
  const [isMobileViewport, setIsMobileViewport] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );
  const [shouldLoadVideo, setShouldLoadVideo] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobileViewport(window.innerWidth < 768);
    };
    window.addEventListener('resize', handleResize, { passive: true });
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Lazy-activate hero video once hero section is in view and motion is allowed
  useEffect(() => {
    if (prefersReducedMotion) {
      return;
    }

    const el = heroRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      const id = window.requestAnimationFrame(() => setShouldLoadVideo(true));
      return () => window.cancelAnimationFrame(id);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoadVideo(true);
          observer.disconnect();
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [prefersReducedMotion]);

  const { scrollYProgress: heroScrollProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroMediaY = useTransform(heroScrollProgress, [0, 1], ['0%', '18%']);
  const heroContentOpacity = useTransform(heroScrollProgress, [0, 0.75], [1, 0.2]);

  const { scrollYProgress } = useScroll({
    target: showcaseRef,
    offset: ["start end", "end start"]
  });
  const yParallax = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]);

  const scrollToIndustries = () => {
    const el = document.getElementById('industries');
    if (el) {
      el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <Layout>
      {/* SpaceX-Inspired Cinematic Hero Section */}
      <section ref={heroRef} className="vaimos-hero">
        {/* Background Media Layer with Subtle Parallax */}
        <motion.div
          className="vaimos-hero-media"
          style={prefersReducedMotion ? undefined : { y: heroMediaY }}
        >
          {/* Visually consistent high-res fallback poster while video loads or when reduced motion is preferred */}
          <img
            src="/images/vaioms_hero_poster.jpg"
            alt="VAIMOS global digital infrastructure and connected orbital network"
            className="vaimos-hero-poster"
          />

          {!prefersReducedMotion && shouldLoadVideo && (
            <video
              key={isMobileViewport ? 'mobile-video' : 'desktop-video'}
              autoPlay
              muted
              loop
              playsInline
              preload={isMobileViewport ? 'metadata' : 'auto'}
              poster="/images/vaioms_hero_poster.jpg"
              onCanPlay={() => setVideoReady(true)}
              onLoadedData={() => setVideoReady(true)}
              className={`vaimos-hero-video ${videoReady ? 'is-ready' : ''}`}
              aria-hidden="true"
            >
              {isMobileViewport ? (
                <source src="/videos/vaimos-hero-mobile.mp4" type="video/mp4" />
              ) : (
                <>
                  <source src="/videos/vaimos-hero.webm" type="video/webm" />
                  <source src="/videos/vaimos-hero.mp4" type="video/mp4" />
                </>
              )}
            </video>
          )}
        </motion.div>

        {/* Cinematic Dark Overlays & Subtle Cyan Ambient Glow */}
        <div className="vaimos-hero-scrim" aria-hidden="true" />
        <div className="vaimos-hero-vignette" aria-hidden="true" />
        <div className="vaimos-hero-glow" aria-hidden="true" />

        <motion.div
          className="container vaimos-hero-container"
          style={prefersReducedMotion ? undefined : { opacity: heroContentOpacity }}
        >
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="vaimos-hero-content"
          >
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.7, delay: 0.1 }}
              className="vaimos-hero-kicker"
            >
              <span className="vaimos-hero-kicker-dot" aria-hidden="true" />
              QUANTUM · AI · TELECOM · SECURITY · REAL ESTATE
            </motion.div>

            <motion.h1
              initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.85, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="heading-xl vaimos-hero-title"
            >
              ENGINEERING THE <span className="glow-text-cyan">FUTURE</span> OF{' '}
              <HighlightText text="AI" />, TELECOM &amp; ROBOTICS
            </motion.h1>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.8, delay: 0.35 }}
              className="vaimos-hero-subtitle"
            >
              Building intelligent, scalable infrastructure for next-generation industries.
            </motion.p>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.8, delay: 0.48 }}
              className="vaimos-hero-actions"
            >
              <Link to="/solutions" className="btn-cyan-solid vaimos-hero-btn">
                Explore Our Solutions
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link to="/products" className="btn-secondary vaimos-hero-btn-secondary">
                Discover Our Technologies
              </Link>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Scroll Down Cue */}
        <motion.button
          type="button"
          onClick={scrollToIndustries}
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: prefersReducedMotion ? 0 : 1, delay: 0.75 }}
          className="vaimos-hero-scroll-cue"
          aria-label="Scroll to Core Industries"
        >
          <span>Scroll</span>
          <ChevronDown size={18} className="vaimos-hero-scroll-icon" aria-hidden="true" />
        </motion.button>
      </section>

      {/* Industries Section */}
      <section id="industries" className="section-padding" style={{ position: 'relative', scrollMarginTop: '124px' }}>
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
                <motion.div whileHover={{ scale: 1.03 }} transition={{ type: "spring", stiffness: 400, damping: 25 }} className="glass-panel vaimos-industry-card" style={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', cursor: 'pointer', position: 'relative', overflow: 'hidden' }}>
                  <img src="/images/domains/ai-neural.jpg" alt="" loading="lazy" className="vaimos-industry-card-bg" aria-hidden="true" />
                  <div className="vaimos-industry-card-scrim" aria-hidden="true" />
                  <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <div style={{ padding: '1.5rem', borderRadius: '50%', backgroundColor: 'rgba(0, 212, 255, 0.14)', border: '1px solid rgba(0, 212, 255, 0.25)', marginBottom: '1.5rem' }}>
                      <Cpu size={40} color="#00D4FF" />
                    </div>
                    <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}><HighlightText text="AI" /></h3>
                    <p style={{ color: 'var(--text-secondary)' }}>Intelligent systems & automation</p>
                  </div>
                </motion.div>
              </Link>
            </motion.div>

            <motion.div variants={fadeUpVariant}>
              <Link to="/telecom">
                <motion.div whileHover={{ scale: 1.03 }} transition={{ type: "spring", stiffness: 400, damping: 25 }} className="glass-panel vaimos-industry-card" style={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', cursor: 'pointer', position: 'relative', overflow: 'hidden' }}>
                  <img src="/images/domains/global-telecom.jpg" alt="" loading="lazy" className="vaimos-industry-card-bg" aria-hidden="true" />
                  <div className="vaimos-industry-card-scrim" aria-hidden="true" />
                  <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <div style={{ padding: '1.5rem', borderRadius: '50%', backgroundColor: 'rgba(0, 255, 157, 0.14)', border: '1px solid rgba(0, 255, 157, 0.25)', marginBottom: '1.5rem' }}>
                      <Radio size={40} color="#00FF9D" />
                    </div>
                    <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Telecom</h3>
                    <p style={{ color: 'var(--text-secondary)' }}>Next-gen connectivity solutions</p>
                  </div>
                </motion.div>
              </Link>
            </motion.div>

            <motion.div variants={fadeUpVariant}>
              <Link to="/robotics">
                <motion.div whileHover={{ scale: 1.03 }} transition={{ type: "spring", stiffness: 400, damping: 25 }} className="glass-panel vaimos-industry-card" style={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', cursor: 'pointer', position: 'relative', overflow: 'hidden' }}>
                  <img src="/images/domains/robotics-factory.jpg" alt="" loading="lazy" className="vaimos-industry-card-bg" aria-hidden="true" />
                  <div className="vaimos-industry-card-scrim" aria-hidden="true" />
                  <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <div style={{ padding: '1.5rem', borderRadius: '50%', backgroundColor: 'rgba(255, 94, 0, 0.14)', border: '1px solid rgba(255, 94, 0, 0.25)', marginBottom: '1.5rem' }}>
                      <Settings size={40} color="#FF5E00" />
                    </div>
                    <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Robotics</h3>
                    <p style={{ color: 'var(--text-secondary)' }}>Autonomous systems & Industrial <HighlightText text="AI" /></p>
                  </div>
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
            style={{ position: 'relative', width: '100%', maxWidth: '800px', margin: '0 auto', height: '300px', background: 'rgba(255,255,255,0.02)', borderRadius: '16px', overflow: 'hidden', border: '1px solid rgba(0,212,255,0.18)', boxShadow: '0 20px 50px rgba(0,0,0,0.5)', marginBottom: '3rem' }}
          >
            <img
              src="/images/domains/global-telecom.jpg"
              alt="Global connected enterprise ecosystem"
              loading="lazy"
              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.45 }}
            />
            <div aria-hidden="true" style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at center, rgba(10,12,18,0.15) 0%, rgba(10,10,12,0.8) 100%)' }} />
            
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

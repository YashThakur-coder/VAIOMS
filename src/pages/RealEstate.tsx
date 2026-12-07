import { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Building, Map, Home, Search, ShieldCheck, 
  Video, LineChart, Key, Bell, X, CheckCircle
} from 'lucide-react';
import HighlightText from '../components/HighlightText';
import AmbientVideoHeroBackdrop from '../components/Media/AmbientVideoHeroBackdrop';
import InteractiveVisualGallery from '../components/Media/InteractiveVisualGallery';

const fadeUpVariant = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.15 } }
};

const features = [
  { icon: <Home size={28} color="#00D4FF" />, title: 'Luxury Property Listings', desc: 'Discover exclusive, high-end residential estates globally.' },
  { icon: <Key size={28} color="#00D4FF" />, title: 'Buy & Sell Properties', desc: 'A seamless, secure marketplace for property transactions.' },
  { icon: <Building size={28} color="#00D4FF" />, title: 'Commercial Spaces', desc: 'Premium office spaces and retail locations for enterprise.' },
  { icon: <Search size={28} color="#00D4FF" />, title: 'Smart Property Search', desc: 'AI-driven algorithms to find your exact match instantly.' },
  { icon: <Map size={28} color="#00D4FF" />, title: 'Interactive Maps', desc: 'Explore neighborhoods and amenities with 3D map data.' },
  { icon: <ShieldCheck size={28} color="#00D4FF" />, title: 'Verified Builders & Agents', desc: 'Strict vetting processes ensure total trust and security.' },
  { icon: <Video size={28} color="#00D4FF" />, title: 'Virtual Property Tours', desc: 'Immersive VR/AR walkthroughs from anywhere in the world.' },
  { icon: <LineChart size={28} color="#00D4FF" />, title: 'Investment Analytics', desc: 'Real-time market insights and ROI forecasting.' }
];

const RealEstate = () => {
  const [modalOpen, setModalOpen] = useState(false);
  
  // Prevent scrolling when modal is open
  useEffect(() => {
    if (modalOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [modalOpen]);

  return (
    <Layout>
      {/* Hero Section */}
      <div style={{ position: 'relative', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', paddingTop: '124px', overflow: 'hidden' }}>
        <AmbientVideoHeroBackdrop
          mp4Src="/videos/domains/realestate-ambient.mp4"
          webmSrc="/videos/domains/realestate-ambient.webm"
          posterSrc="/images/domains/smart-city-realestate.jpg"
          alt="Smart cities and futuristic real estate architecture"
          accentColor="cyan"
          opacity={0.55}
        />
        
        <div className="container" style={{ textAlign: 'center', zIndex: 1, paddingBottom: '4rem' }}>
          <motion.div variants={staggerContainer} initial="hidden" animate="show" style={{ maxWidth: '900px', margin: '0 auto' }}>
            <motion.div variants={fadeUpVariant} style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', padding: '0.5rem 1.5rem', background: 'rgba(0, 212, 255, 0.1)', border: '1px solid rgba(0, 212, 255, 0.3)', borderRadius: '30px', color: '#00D4FF', fontSize: '0.85rem', fontWeight: 700, letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '2rem' }}>
              <span className="pulse-dot" style={{ width: '8px', height: '8px', background: '#00D4FF', borderRadius: '50%', display: 'inline-block' }}></span>
              Platform in Development
            </motion.div>
            
            <motion.h1 variants={fadeUpVariant} className="heading-xl" style={{ fontSize: 'clamp(2.1rem, 5.5vw, 4.5rem)', marginBottom: '1.5rem', lineHeight: 1.1 }}>
              <span style={{ fontSize: '3rem', verticalAlign: 'middle', marginRight: '10px' }}>🏡</span> Real Estate is<br/>Coming Soon
            </motion.h1>
            
            <motion.p variants={fadeUpVariant} style={{ color: 'var(--text-secondary)', fontSize: '1.25rem', lineHeight: 1.6, marginBottom: '3rem', maxWidth: '750px', margin: '0 auto 3rem' }}>
              We're building a premium real estate platform where you can discover luxury homes, commercial spaces, investment opportunities, and smart property solutions. Stay tuned for an exceptional experience.
            </motion.p>
            
            <motion.div variants={fadeUpVariant}>
              <button 
                className="btn-cyan-solid" 
                style={{ padding: '1rem 2.5rem', fontSize: '1.1rem', boxShadow: '0 0 30px rgba(0, 212, 255, 0.4)' }}
                onClick={() => setModalOpen(true)}
              >
                <Bell size={20} style={{ marginRight: '10px' }} /> Notify Me
              </button>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Development Status Section */}
      <div className="container" style={{ padding: '4rem 1.5rem', overflowX: 'hidden' }}>
        <motion.div 
          variants={fadeUpVariant} initial="hidden" whileInView="show" viewport={{ once: true }}
          style={{ background: 'rgba(15, 15, 20, 0.6)', border: '1px solid rgba(255, 255, 255, 0.05)', borderRadius: '24px', padding: '3rem', maxWidth: '800px', margin: '-100px auto 4rem', position: 'relative', zIndex: 10, backdropFilter: 'blur(12px)', textAlign: 'center' }}
        >
          <h3 style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '1.5rem' }}>Development Progress</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', lineHeight: 1.6, marginBottom: '2rem' }}>
            Our team is crafting a seamless real estate experience with powerful search, modern design, and intelligent property discovery.
          </p>
          
          <div style={{ marginBottom: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
            <span style={{ color: '#00D4FF', fontSize: '0.85rem', fontWeight: 700, letterSpacing: '1px' }}>SYSTEM ARCHITECTURE</span>
            <span style={{ color: 'white', fontSize: '1.2rem', fontWeight: 700 }}>80% Complete</span>
          </div>
          
          <div className="re-progress-container">
            <motion.div 
              className="re-progress-bar"
              initial={{ width: 0 }}
              whileInView={{ width: '80%' }}
              transition={{ duration: 1.5, delay: 0.2, ease: "easeOut" }}
              viewport={{ once: true }}
            />
          </div>
          
          <div style={{ marginTop: '2.5rem', display: 'inline-flex', gap: '1rem', background: 'rgba(0,0,0,0.3)', padding: '1rem 2rem', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '1.5rem', fontWeight: 700, color: 'white' }}>LAUNCHING</div>
              <div style={{ fontSize: '0.8rem', color: '#00D4FF', letterSpacing: '2px' }}>SOON</div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* What's Coming Section */}
      <div className="container" style={{ paddingBottom: '8rem', overflowX: 'hidden' }}>
        <div style={{ maxWidth: '960px', margin: '0 auto 5rem' }}>
          <InteractiveVisualGallery
            accentColor="#00D4FF"
            height="360px"
            items={[
              { src: '/images/domains/smart-city-realestate.jpg', alt: 'Smart city and architectural real estate digital twin' },
              { src: '/images/iot_smart_grid.jpg', alt: 'Connected smart city infrastructure grid' },
              { src: '/images/domains/digital-infra.jpg', alt: 'Smart building cloud infrastructure core' },
            ]}
          />
        </div>

        <motion.div variants={fadeUpVariant} initial="hidden" whileInView="show" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h2 className="heading-lg">WHAT'S COMING</h2>
          <div style={{ width: '60px', height: '4px', background: 'linear-gradient(90deg, transparent, #00D4FF, #0066FF, transparent)', margin: '1.5rem auto 0' }} />
        </motion.div>
        
        <motion.div 
          variants={staggerContainer} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-50px" }}
          style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}
        >
          {features.map((feature, idx) => (
            <motion.div key={idx} variants={fadeUpVariant} className="re-feature-card">
              <div style={{ position: 'absolute', top: '1.5rem', right: '1.5rem', background: 'rgba(255,255,255,0.1)', padding: '0.3rem 0.6rem', borderRadius: '20px', fontSize: '0.65rem', fontWeight: 700, letterSpacing: '1px', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>
                Coming Soon
              </div>
              <div style={{ width: '60px', height: '60px', borderRadius: '12px', background: 'rgba(0, 212, 255, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem' }}>
                {feature.icon}
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '1rem', color: 'white' }}><HighlightText text={feature.title} /></h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.6, flex: 1 }}><HighlightText text={feature.desc} /></p>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div 
            className="re-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModalOpen(false)}
          >
            <motion.div 
              className="re-modal"
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                onClick={() => setModalOpen(false)}
                style={{ position: 'absolute', top: '1.5rem', right: '1.5rem', background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}
              >
                <X size={24} />
              </button>
              
              <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'rgba(0, 212, 255, 0.1)', margin: '0 auto 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <CheckCircle size={40} color="#00D4FF" />
              </div>
              
              <h3 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '1rem' }}>Thank You!</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', lineHeight: 1.6, marginBottom: '2rem' }}>
                Thank you for your interest! Real Estate is launching soon. We'll notify you once it becomes available.
              </p>
              
              <button 
                className="btn-cyan-solid"
                style={{ width: '100%', padding: '1rem' }}
                onClick={() => setModalOpen(false)}
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Layout>
  );
};

export default RealEstate;

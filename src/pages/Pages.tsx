import { useRef } from 'react';
import Layout from '../components/Layout';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { 
  Brain, Radio, Globe, MapPin, Bot, Settings, Factory, Workflow, 
  Mail, Phone, Send, Target, Lightbulb, Handshake, Eye, 
  Network, Database, Server, Shield, Component, Layers, Zap,
  ArrowRight, Atom, Building
} from 'lucide-react';
import HighlightText from '../components/HighlightText';
import TelecomIoT from '../components/TelecomIoT';
import EnterpriseAI from './EnterpriseAI';
import AmbientVideoHeroBackdrop from '../components/Media/AmbientVideoHeroBackdrop';
import InteractiveVisualGallery from '../components/Media/InteractiveVisualGallery';
import VisualFrame from '../components/Media/VisualFrame';

// Animation Variants
const staggerContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
};

const fadeUpVariant = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8 } }
};

const ParallaxDivider = ({ imageSrc }: { imageSrc: string }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  
  // Parallax effect: background moves slower than scroll
  const y = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]);

  return (
    <div ref={ref} style={{ height: '50vh', position: 'relative', overflow: 'hidden', margin: '4rem 0' }}>
      <motion.div style={{
        position: 'absolute',
        top: 0, left: 0, right: 0, bottom: '-40%',
        y,
        backgroundImage: `url(${imageSrc})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        zIndex: -2,
      }} />
      <div style={{
        position: 'absolute',
        top: 0, left: 0, right: 0, bottom: 0,
        background: 'linear-gradient(to bottom, rgba(10,10,10,1) 0%, rgba(10,10,10,0.5) 50%, rgba(10,10,10,1) 100%)',
        zIndex: -1,
      }} />
    </div>
  );
};

const PageHeader = ({ pillText, pillColor, titleLine1, titleLine2, titleColorClass, subtext }: any) => (
  <motion.div 
    variants={fadeUpVariant}
    initial="hidden"
    whileInView="show"
    viewport={{ once: true, margin: "-100px" }}
    style={{ textAlign: 'center', marginBottom: '4rem', paddingTop: '4rem' }}
  >
    {pillText && (
      <div className="page-top-pill" style={{ color: pillColor, border: `1px solid ${pillColor}` }}>
        {pillText}
      </div>
    )}
    <h1 className="heading-xl" style={{ margin: '1rem 0', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <span>{titleLine1}</span>
      <span className={titleColorClass}>{titleLine2}</span>
    </h1>
    <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', maxWidth: '700px', margin: '0 auto', lineHeight: 1.6 }}>
      {subtext}
    </p>
  </motion.div>
);

const CTASection = ({ title, btnText, btnColor = '#00D4FF' }: any) => (
  <motion.div 
    variants={fadeUpVariant}
    initial="hidden"
    whileInView="show"
    viewport={{ once: true }}
    style={{ textAlign: 'center', marginTop: '6rem', marginBottom: '2rem' }}
  >
    <h2 className="heading-md" style={{ marginBottom: '2rem' }}>{title}</h2>
    <button className="btn-cyan-solid" style={{ backgroundColor: btnColor }}>
      {btnText} <span style={{ marginLeft: '4px' }}>→</span>
    </button>
  </motion.div>
);

// ==========================================
// AI PAGE
// ==========================================
const AI = EnterpriseAI;

// ==========================================
// TELECOM PAGE
// ==========================================
const Telecom = () => {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const yParallax = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const opacityParallax = useTransform(scrollYProgress, [0, 1], [1, 0]);

  const metrics = [
    { value: '150+', label: 'GLOBAL NETWORK DEPLOYMENTS', suffix: '' },
    { value: '99.999', label: 'NETWORK RELIABILITY (UPTIME)', suffix: '%' },
    { value: '45', label: '<HighlightText text="AI" />-DRIVEN ORCHESTRATION CLUSTERS', suffix: '' },
    { value: '500', label: 'MILLION CONNECTED ENDPOINTS', suffix: 'M+' }
  ];

  const solutions = [
    { name: '4G Infrastructure Suite', desc: 'Robust LTE advanced core networking solutions for global carrier connectivity.', tags: ['LTE-A PRO', 'CARRIER GRADE'], glow: 'glow-telecom' },
    { name: '5G Intelligent Networks', desc: 'Cloud-native 5G core orchestration supporting network slicing and edge computing.', tags: ['NETWORK SLICING', 'EDGE COMPUTE'], glow: 'glow-telecom' },
    { name: '6G Innovation Systems', desc: 'Early access frameworks for terahertz communication and holographic MIMO testing.', tags: ['TERAHERTZ', 'HOLOGRAPHIC MIMO'], glow: 'glow-ai' },
    { name: 'NTN Connectivity', desc: 'Non-terrestrial network integration for true global enterprise coverage.', tags: ['SATELLITE', 'HAPS'], glow: 'glow-telecom' },
    { name: 'Private Enterprise Networks', desc: 'Dedicated cellular networks built for high-security campus and manufacturing environments.', tags: ['ZERO-TRUST', 'IIOT'], glow: 'glow-security' },
    { name: 'AI Telecom Automation', desc: 'Autonomous network healing and intelligent traffic routing.', tags: ['AIOps', 'HEALING'], glow: 'glow-ai' },
    { name: 'OSS/BSS Platforms', desc: 'Next-generation billing, orchestration, and service assurance platforms.', tags: ['TM FORUM', 'OPEN API'], glow: 'glow-quantum' },
    { name: 'Intelligent Orchestration', desc: 'End-to-end service orchestration across multi-vendor hybrid cloud environments.', tags: ['MULTI-VENDOR', 'CLOUD-NATIVE'], glow: 'glow-quantum' },
  ];

  const capabilities = [
    { title: 'Zero-Touch Automation', desc: 'Automated network lifecycle management reducing operational overhead by 70%.' },
    { title: 'Extreme Scalability', desc: 'Cloud-native microservices architecture designed to scale seamlessly with demand.' },
    { title: 'Vendor Neutrality', desc: 'Open API compliance ensuring seamless integration with existing multi-vendor infrastructure.' },
    { title: 'Real-Time Telemetry', desc: 'Sub-millisecond data streaming for intelligent network visualization and predictive healing.' }
  ];

  return (
    <Layout>
      {/* 1. HERO SECTION */}
      <section ref={heroRef} style={{ position: 'relative', minHeight: '90vh', display: 'flex', alignItems: 'center', paddingTop: '9rem', overflow: 'hidden' }}>
        <AmbientVideoHeroBackdrop
          mp4Src="/videos/domains/telecom-ambient.mp4"
          webmSrc="/videos/domains/telecom-ambient.webm"
          posterSrc="/images/domains/global-telecom.jpg"
          alt="Global 5G and 6G orbital telecommunications infrastructure"
          accentColor="emerald"
          opacity={0.44}
        />
        <div className="particles-bg" style={{ backgroundImage: 'radial-gradient(ellipse at 50% 50%, rgba(0, 255, 157, 0.1) 0%, transparent 60%)', zIndex: 1 }} />
        <div style={{ position: 'absolute', top: '20%', left: '10%', right: '10%', bottom: '20%', pointerEvents: 'none' }}>
          <div className="signal-ring" style={{ top: '50%', left: '50%', width: '300px', height: '300px', margin: '-150px 0 0 -150px', animationDelay: '0s' }} />
          <div className="signal-ring" style={{ top: '50%', left: '50%', width: '500px', height: '500px', margin: '-250px 0 0 -250px', animationDelay: '1s' }} />
          <div className="signal-ring" style={{ top: '50%', left: '50%', width: '700px', height: '700px', margin: '-350px 0 0 -350px', animationDelay: '2s' }} />
        </div>

        <motion.div style={{ y: yParallax, opacity: opacityParallax, width: '100%', zIndex: 1 }}>
          <div className="container" style={{ textAlign: 'center', maxWidth: '1000px' }}>
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}>
              <div className="page-top-pill" style={{ color: '#00FF9D', border: '1px solid #00FF9D', marginBottom: '2rem' }}>
                <Radio size={14} /> FUTURE-READY CONNECTIVITY
              </div>
              <h1 className="heading-xl" style={{ marginBottom: '1.5rem', textShadow: '0 4px 20px rgba(0,0,0,0.8)' }}>
                INTELLIGENT TELECOM <span className="glow-text-green">INFRASTRUCTURE</span>
              </h1>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1.25rem', lineHeight: 1.6, marginBottom: '3rem', maxWidth: '800px', margin: '0 auto 3rem' }}>
                Empowering enterprises and telecom ecosystems with <HighlightText text="AI" />-driven OSS/BSS systems, intelligent automation, scalable connectivity, and future-ready telecom infrastructure.
              </p>
              <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                <button className="btn-cyan-solid" style={{ backgroundColor: '#00FF9D', color: '#000', boxShadow: '0 0 15px rgba(0, 255, 157, 0.3)' }} onClick={() => document.getElementById('telecom-solutions')?.scrollIntoView({ behavior: 'smooth' })}>
                  Explore Telecom Solutions
                </button>
                <button className="btn-secondary" style={{ borderColor: '#00FF9D', color: '#00FF9D' }} onClick={() => document.getElementById('consultation')?.scrollIntoView({ behavior: 'smooth' })}>
                  Talk to a Telecom Expert
                </button>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* 2. INFRASTRUCTURE INTRODUCTION */}
      <section className="section-padding" style={{ background: 'rgba(10,10,12,0.8)' }}>
        <div className="container">
          <motion.div 
            initial="hidden" whileInView="show" viewport={{ once: true, margin: "-100px" }}
            variants={{ hidden: { opacity: 0, y: 50 }, show: { opacity: 1, y: 0, transition: { duration: 0.8 } } }}
            style={{ display: 'flex', flexWrap: 'wrap', gap: '4rem', alignItems: 'center' }}
          >
            <div style={{ flex: '1 1 400px' }}>
              <h4 style={{ color: '#00FF9D', fontSize: '0.8rem', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '1rem' }}>ENTERPRISE ORCHESTRATION</h4>
              <h2 style={{ fontSize: '2.5rem', fontWeight: 700, marginBottom: '1.5rem', lineHeight: 1.2 }}>THE BACKBONE OF THE DIGITAL ECONOMY</h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', lineHeight: 1.7, marginBottom: '2rem' }}>
                Modern telecommunications require more than just bandwidth; they demand intelligent orchestration. We architect cloud-native ecosystems that unify edge compute, 5G slicing, and AI-driven OSS/BSS platforms into a single, cohesive pane of glass.
              </p>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {['<HighlightText text="AI" />-Driven Network Orchestration', 'Real-Time Predictive Analytics', 'Scalable Hybrid Cloud Deployments'].map((item, i) => (
                  <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: '#E0E0E0' }}>
                    <div style={{ width: '8px', height: '8px', background: '#00FF9D', borderRadius: '50%', boxShadow: '0 0 10px rgba(0,255,157,0.5)' }} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div style={{ flex: '1 1 400px', position: 'relative' }}>
              <div style={{ padding: '1rem', background: 'rgba(255,255,255,0.02)', borderRadius: '24px', border: '1px solid rgba(255,255,255,0.05)' }}>
                <div style={{ width: '100%', height: '500px', borderRadius: '16px', backgroundImage: 'url(/images/vaioms_parallax_telecom.png)', backgroundSize: 'cover', backgroundPosition: 'center', boxShadow: 'inset 0 0 60px rgba(10,10,12,0.8)' }} />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. ENTERPRISE METRICS */}
      <section className="section-padding" style={{ position: 'relative', borderTop: '1px solid rgba(255,255,255,0.05)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="container">
          <motion.div variants={staggerContainer} initial="hidden" whileInView="show" viewport={{ once: true }} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '2rem' }}>
            {metrics.map((metric, i) => (
              <motion.div key={i} variants={fadeUpVariant} className="stat-card">
                <div style={{ fontSize: '3rem', fontWeight: 700, color: '#00FF9D', marginBottom: '0.5rem', fontFamily: 'Space Grotesk' }}>
                  {metric.value}<span style={{ fontSize: '1.5rem', verticalAlign: 'top' }}>{metric.suffix}</span>
                </div>
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', letterSpacing: '1px', textTransform: 'uppercase', fontWeight: 600 }}>
                  {metric.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 4. TELECOM SOLUTIONS SHOWCASE */}
      <section id="telecom-solutions" className="section-padding">
        <div className="container">
          <motion.div variants={fadeUpVariant} initial="hidden" whileInView="show" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <h4 style={{ color: '#00D4FF', fontSize: '0.8rem', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '1rem' }}>INFRASTRUCTURE MODULES</h4>
            <h2 className="heading-md">TELECOM SOLUTIONS</h2>
          </motion.div>
          
          <motion.div 
            variants={fadeUpVariant} initial="hidden" whileInView="show" viewport={{ once: true }}
            style={{ 
              display: 'flex', flexWrap: 'wrap', gap: '3rem', alignItems: 'center', 
              background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(0,255,157,0.15)', 
              borderRadius: '24px', padding: '2.5rem', marginBottom: '3.5rem',
              boxShadow: '0 10px 30px rgba(0,255,157,0.05)'
            }}
          >
            <div style={{ flex: '1 1 400px' }}>
              <div className="tag-pill" style={{ borderColor: '#00FF9D', color: '#00FF9D', marginBottom: '1rem', display: 'inline-block' }}>FLAGSHIP PLATFORM</div>
              <h3 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '1rem', color: '#fff' }}>5G & 6G Intelligent Network Hub</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', lineHeight: 1.7, marginBottom: '1.5rem' }}>
                Experience ultra-low latency, autonomous routing, and dynamic network slicing powered by our enterprise core orchestration engine. Engineered for global carriers and defense-grade private networks.
              </p>
              <div style={{ display: 'flex', gap: '1.5rem', color: '#00FF9D', fontWeight: 600, fontSize: '0.9rem' }}>
                <span>✓ Sub-millisecond Latency</span>
                <span>✓ <HighlightText text="AI" /> Core Assurance</span>
              </div>
            </div>
            <div style={{ flex: '1 1 400px', position: 'relative' }}>
              <div style={{ width: '100%', height: '280px', borderRadius: '16px', backgroundImage: 'url(/images/telecom_network_hub.jpg)', backgroundSize: 'cover', backgroundPosition: 'center', border: '1px solid rgba(0,255,157,0.2)', boxShadow: '0 0 30px rgba(0,255,157,0.15)' }} />
            </div>
          </motion.div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '2rem' }}>
            {solutions.map((sol, i) => (
              <motion.div key={i} variants={fadeUpVariant} initial="hidden" whileInView="show" viewport={{ once: true }} custom={i} style={{ height: '100%' }}>
                <div className={`product-card ${sol.glow}`}>
                  <h3 style={{ fontSize: '1.3rem', marginBottom: '1rem', fontWeight: 700, letterSpacing: '0.5px' }}>{sol.name}</h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.6, flexGrow: 1, marginBottom: '2rem' }}><HighlightText text={sol.desc} /></p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                      {sol.tags.map(tag => <span key={tag} className="tag-pill">{tag}</span>)}
                    </div>
                    <div className="product-arrow"><ArrowRight size={20} color="var(--text-secondary)" /></div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* NEW IOT EXPANSION SECTION */}
      <TelecomIoT />

      {/* 5. ARCHITECTURE & OSS/BSS */}
      <section className="section-padding" style={{ background: 'rgba(15,15,18,0.9)', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="container">
          <motion.div variants={fadeUpVariant} initial="hidden" whileInView="show" viewport={{ once: true }} style={{ marginBottom: '4rem' }}>
            <h4 style={{ color: '#8A2BE2', fontSize: '0.8rem', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '1rem' }}>SYSTEM DESIGN</h4>
            <h2 className="heading-md">OSS/BSS ARCHITECTURE</h2>
          </motion.div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2rem' }}>
            <motion.div variants={fadeUpVariant} initial="hidden" whileInView="show" viewport={{ once: true }} className="dashboard-panel">
              <Network size={32} color="#00D4FF" style={{ marginBottom: '1.5rem' }} />
              <h3 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '1rem' }}>TM Forum Open APIs</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', lineHeight: 1.6 }}>Standardized, intent-based APIs that decouple complex monolithic systems into agile, composable business services ready for the 5G era.</p>
            </motion.div>
            
            <motion.div variants={fadeUpVariant} initial="hidden" whileInView="show" viewport={{ once: true }} className="dashboard-panel" style={{ borderColor: 'rgba(0, 255, 157, 0.1)' }}>
              <Component size={32} color="#00FF9D" style={{ marginBottom: '1.5rem' }} />
              <h3 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '1rem' }}>Cloud-Native Orchestration</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', lineHeight: 1.6 }}>Containerized microservices running on Kubernetes grids, providing elastic scalability and extreme resilience for core network functions.</p>
            </motion.div>

            <motion.div variants={fadeUpVariant} initial="hidden" whileInView="show" viewport={{ once: true }} className="dashboard-panel" style={{ borderColor: 'rgba(138, 43, 226, 0.1)', gridColumn: '1 / -1' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '3rem', alignItems: 'center' }}>
                <div style={{ flex: '1 1 350px' }}>
                  <Database size={32} color="#8A2BE2" style={{ marginBottom: '1.5rem' }} />
                  <h3 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '1rem' }}>Unified Data Lake & Analytics</h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', lineHeight: 1.6, marginBottom: '1.5rem' }}>Centralized, high-throughput data ingestion pipelines processing millions of events per second to feed real-time <HighlightText text="AI" /> assurance models.</p>
                  <button className="btn-secondary" style={{ padding: '0.6rem 1.2rem', fontSize: '0.85rem' }}>Explore Architecture</button>
                </div>
                <div style={{ flex: '1 1 450px', height: '280px', borderRadius: '16px', backgroundImage: 'url(/images/oss_bss_diagram.jpg)', backgroundSize: 'cover', backgroundPosition: 'center', border: '1px solid rgba(138,43,226,0.3)', boxShadow: '0 0 30px rgba(138,43,226,0.15)', position: 'relative', overflow: 'hidden' }}>
                  <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '1rem 1.5rem', background: 'linear-gradient(to top, rgba(10,10,12,0.9), transparent)' }}>
                    <span style={{ color: '#8A2BE2', fontSize: '0.8rem', fontWeight: 700, letterSpacing: '1px' }}>ENTERPRISE ORCHESTRATION ENGINE</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 6. OPERATIONAL EXCELLENCE */}
      <section className="section-padding">
        <div className="container">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4rem' }}>
            <div style={{ flex: '1 1 300px' }}>
              <motion.div variants={fadeUpVariant} initial="hidden" whileInView="show" viewport={{ once: true }}>
                <h4 style={{ color: '#00D4FF', fontSize: '0.8rem', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '1rem' }}>CAPABILITIES</h4>
                <h2 className="heading-md" style={{ marginBottom: '2rem' }}>OPERATIONAL EXCELLENCE</h2>
                <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', lineHeight: 1.6, marginBottom: '2rem' }}>
                  We engineer platforms that remove friction from network management. From automated provisioning to proactive fault resolution, our systems are built for massive scale.
                </p>
                <div style={{ width: '100%', height: '220px', borderRadius: '16px', backgroundImage: 'url(/images/vaioms_telecom_visual.png)', backgroundSize: 'cover', backgroundPosition: 'center', border: '1px solid rgba(0, 212, 255, 0.2)', boxShadow: '0 0 25px rgba(0, 212, 255, 0.1)' }} />
              </motion.div>
            </div>
            <div style={{ flex: '2 1 500px' }}>
              <motion.div variants={fadeUpVariant} initial="hidden" whileInView="show" viewport={{ once: true }} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
                {capabilities.map((cap, i) => (
                  <motion.div key={i} variants={fadeUpVariant} className="dark-card" style={{ padding: '1.5rem' }}>
                    <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '0.75rem', color: '#00FF9D' }}>{cap.title}</h3>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.5 }}>{cap.desc}</p>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      
      {/* 7. ENTERPRISE CONSULTATION FORM */}
      <section id="consultation" className="section-padding" style={{ borderTop: '1px solid rgba(255,255,255,0.05)', background: 'rgba(10,10,10,0.5)' }}>
        <div className="container">
          <motion.div 
            variants={staggerContainer} initial="hidden" whileInView="show" viewport={{ once: true }}
            style={{ display: 'flex', flexWrap: 'wrap', gap: '4rem', background: 'rgba(15,15,15,0.6)', borderRadius: '24px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.05)' }}
          >
            <div style={{ flex: '1 1 400px', position: 'relative', minHeight: '300px', backgroundImage: 'url(/images/vaioms_parallax_telecom.png)', backgroundSize: 'cover', backgroundPosition: 'center' }}>
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'linear-gradient(to right, rgba(10,10,10,0.8), rgba(10,10,10,0.2))' }} />
              <div style={{ position: 'absolute', bottom: '3rem', left: '3rem', right: '3rem' }}>
                <h2 className="heading-md" style={{ marginBottom: '1rem' }}>TELECOM STRATEGY</h2>
                <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>Partner with our telecom architects to map your next-generation infrastructure deployment.</p>
              </div>
            </div>

            <div style={{ flex: '1 1 400px', padding: '4rem 3rem' }}>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '2rem', fontWeight: 700, fontFamily: 'Space Grotesk' }}>INITIATE CONSULTATION</h3>
              <form onSubmit={e => e.preventDefault()} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div style={{ display: 'flex', gap: '1.5rem' }}>
                  <div style={{ flex: 1 }}>
                    <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.5rem' }}>FULL NAME</label>
                    <input type="text" className="form-input" placeholder="Enter your name" />
                  </div>
                  <div style={{ flex: 1 }}>
                    <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.5rem' }}>WORK EMAIL</label>
                    <input type="email" className="form-input" placeholder="name@company.com" />
                  </div>
                </div>
                
                <div style={{ display: 'flex', gap: '1.5rem' }}>
                  <div style={{ flex: 1 }}>
                    <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.5rem' }}>ENTERPRISE</label>
                    <input type="text" className="form-input" placeholder="Company name" />
                  </div>
                  <div style={{ flex: 1 }}>
                    <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.5rem' }}>TELECOM INTEREST</label>
                    <select className="form-input" style={{ appearance: 'none' }}>
                      <option>5G/6G Core Networks</option>
                      <option>OSS/BSS Transformation</option>
                      <option>Private Enterprise Networks</option>
                      <option value="AI Network Automation">AI Network Automation</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.5rem' }}>PROJECT SCOPE</label>
                  <textarea rows={4} className="form-input" placeholder="Describe your network requirements..." style={{ resize: 'vertical' }} />
                </div>

                <div style={{ marginTop: '1rem' }}>
                  <button className="btn-cyan-solid" style={{ width: '100%', backgroundColor: '#00FF9D', color: '#000', boxShadow: '0 0 15px rgba(0, 255, 157, 0.3)' }}>
                    SUBMIT INQUIRY <ArrowRight size={18} style={{ marginLeft: '8px' }} />
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

// ==========================================
// QUANTUM ROADMAP COMPONENT
// ==========================================
const QuantumRoadmap = () => {
  const milestones = [
    { id: 1, year: '2019', title: 'Beyond classical', pQubits: '54', lQError: '-', 
      svg: <path d="M50 10 A40 40 0 1 1 49.9 10 Z M50 10 L50 90 M10 50 L90 50 M22 22 L78 78" /> },
    { id: 2, year: '2023', title: 'Quantum error correction', pQubits: '10²', lQError: '10⁻²',
      svg: <g><rect x="20" y="40" width="60" height="40" transform="skewX(-30)"/><circle cx="40" cy="50" r="4"/><circle cx="55" cy="50" r="4"/><circle cx="70" cy="50" r="4"/><circle cx="40" cy="65" r="4"/><circle cx="55" cy="65" r="4"/><circle cx="70" cy="65" r="4"/></g> },
    { id: 3, year: '', title: 'Building a long-lived logical qubit', pQubits: '10³', lQError: '10⁻⁶',
      svg: <g><rect x="10" y="30" width="80" height="60" transform="skewX(-30)"/><path d="M30 45 L80 45 M30 60 L80 60 M30 75 L80 75" strokeDasharray="2,2"/></g> },
    { id: 4, year: '', title: 'Creating a logical gate', pQubits: '10⁴', lQError: '10⁻⁶',
      svg: <g><rect x="5" y="30" width="40" height="40" transform="skewX(-30)"/><rect x="55" y="30" width="40" height="40" transform="skewX(-30)"/><path d="M45 50 L55 50" strokeWidth="2"/></g> },
    { id: 5, year: '', title: 'Engineering scale up', pQubits: '10⁵', lQError: '10⁻⁶',
      svg: <g><rect x="5" y="20" width="90" height="70" transform="skewX(-30)"/><path d="M20 30 L90 30 M20 45 L90 45 M20 60 L90 60 M20 75 L90 75" strokeDasharray="1,3"/></g> },
    { id: 6, year: '', title: 'Large error-corrected quantum computer', pQubits: '10⁶', lQError: '10⁻¹³',
      svg: <g><path d="M10 50 A40 40 0 0 0 90 50 L90 20 L10 20 Z" /><rect x="45" y="10" width="10" height="80" /><path d="M60 40 L60 20" /></g> }
  ];

  return (
    <div style={{ padding: '8rem 0', background: 'linear-gradient(to bottom, transparent, rgba(0, 30, 80, 0.1), transparent)', position: 'relative' }}>
      {/* Background Cinematic Particles */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundImage: 'radial-gradient(circle at 50% 50%, rgba(0, 102, 255, 0.05) 0%, transparent 70%)', zIndex: -1 }} />

      <div className="container">
        <motion.div variants={fadeUpVariant} initial="hidden" whileInView="show" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '6rem' }}>
          <h2 className="heading-xl" style={{ fontSize: '3.5rem', marginBottom: '1.5rem', lineHeight: 1.1 }}>
            OUR QUANTUM<br/>COMPUTING ROADMAP
          </h2>
          <div style={{ width: '60px', height: '4px', background: 'linear-gradient(90deg, transparent, #00D4FF, #0066FF, transparent)', margin: '0 auto 2rem' }} />
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', maxWidth: '800px', margin: '0 auto', lineHeight: 1.8 }}>
            Our focus is to unlock the full potential of quantum computing by developing a large-scale computer capable of complex, error-corrected computations. We're guided by a roadmap featuring six milestones that will lead us toward top-quality quantum computing hardware and software for meaningful applications.
          </p>
        </motion.div>

        {/* Roadmap Grid */}
        <div style={{ position: 'relative', paddingBottom: '2rem' }}>
          {/* Horizontal Track */}
          <div className="quantum-track" />

          <motion.div 
            variants={staggerContainer} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-50px" }}
            style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem', position: 'relative', zIndex: 2 }}
          >
            {milestones.map((m) => (
              <motion.div key={m.id} variants={fadeUpVariant} className="quantum-milestone-card">
                <div className="wireframe-placeholder">
                  <svg viewBox="0 0 100 100">
                    {m.svg}
                  </svg>
                </div>
                
                <div style={{ color: '#0066FF', fontSize: '0.75rem', fontWeight: 700, letterSpacing: '2px', marginBottom: '1rem' }}>
                  MILESTONE {m.id}
                </div>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '2rem', height: '3em', display: 'flex', alignItems: 'flex-start' }}>
                  {m.title}
                </h3>
                
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', lineHeight: 1.6 }}>
                  <div>Physical Qubits: {m.pQubits}</div>
                  <div>Logical Qubit Error Rate: {m.lQError}</div>
                </div>

                {/* The glowing node on the timeline track */}
                <div className="quantum-node"></div>
                {m.year && (
                  <div style={{ position: 'absolute', bottom: '-35px', left: '50%', transform: 'translateX(-50%)', color: m.year === '2023' ? '#00D4FF' : 'var(--text-secondary)', fontSize: '0.85rem', fontWeight: 600 }}>
                    {m.year}
                  </div>
                )}
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Building the Quantum Future Box */}
        <motion.div 
          variants={fadeUpVariant} initial="hidden" whileInView="show" viewport={{ once: true }}
          style={{ marginTop: '8rem', display: 'flex', flexWrap: 'wrap', background: 'rgba(10, 15, 25, 0.8)', border: '1px solid rgba(0, 102, 255, 0.2)', borderRadius: '16px', overflow: 'hidden', backdropFilter: 'blur(10px)' }}
        >
          <div style={{ flex: '1 1 300px', backgroundImage: 'url(/images/domains/digital-infra.jpg)', backgroundSize: 'cover', backgroundPosition: 'center', minHeight: '250px', position: 'relative' }}>
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'linear-gradient(to right, rgba(10,15,25,0.1), rgba(10,15,25,1))' }} />
          </div>
          <div style={{ flex: '2 1 500px', padding: '3rem' }}>
            <h3 style={{ fontSize: '1.8rem', fontWeight: 600, marginBottom: '1rem' }}>Building the quantum future</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', lineHeight: 1.6, marginBottom: '2rem', maxWidth: '600px' }}>
              Our roadmap is more than a technical journey—it's our commitment to solving real-world challenges with quantum advantage. From foundational research to large-scale systems, we are building tomorrow's infrastructure today.
            </p>
            <button className="btn-secondary" style={{ borderColor: 'rgba(0, 102, 255, 0.4)', color: '#00D4FF', padding: '0.8rem 1.5rem', display: 'inline-flex', alignItems: 'center', gap: '10px' }}>
              Explore Our Quantum Solutions <ArrowRight size={16} />
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

// ==========================================
// QUANTUM PAGE
// ==========================================
const Quantum = () => {
  return (
    <Layout>
      <section style={{ position: 'relative', overflow: 'hidden', paddingTop: '9.5rem', paddingBottom: '2rem' }}>
        <AmbientVideoHeroBackdrop
          mp4Src="/videos/domains/quantum-ambient.mp4"
          webmSrc="/videos/domains/quantum-ambient.webm"
          posterSrc="/images/domains/quantum-core.jpg"
          alt="Quantum computing cryogenic processor core"
          accentColor="orange"
          opacity={0.42}
        />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <PageHeader 
            pillText={<><Zap size={14} /> QUANTUM COMPUTING</>}
            pillColor="#FF5E00"
            titleLine1="BEYOND CLASSICAL"
            titleLine2="LIMITATIONS"
            titleColorClass="glow-text-orange"
            subtext="Unlocking exponential computational power for cryptography, material science, and complex system simulation."
          />
        </div>
      </section>

      <div className="container" style={{ paddingTop: '2rem', paddingBottom: '6rem' }}>

        {/* Horizontal Timeline Section */}
        <div style={{ margin: '6rem 0', position: 'relative', textAlign: 'center' }}>
          <h4 style={{ color: '#FF5E00', fontSize: '0.8rem', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
            <span style={{ width: '30px', height: '1px', background: 'rgba(255,94,0,0.5)' }}></span>
            OUR QUANTUM ROADMAP
            <span style={{ width: '30px', height: '1px', background: 'rgba(255,94,0,0.5)' }}></span>
          </h4>
          <h2 className="heading-lg" style={{ marginBottom: '1.5rem', fontSize: '3rem' }}>BUILDING THE QUANTUM FUTURE</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', maxWidth: '800px', margin: '0 auto 6rem', lineHeight: 1.6 }}>
            Our step-by-step roadmap drives breakthrough innovations in quantum infrastructure, security, networking, and enterprise systems — powering the next era of computing.
          </p>

          <div style={{ position: 'relative', paddingTop: '1rem' }}>
            {/* The continuous orange horizontal track */}
            <div className="quantum-orange-track" />
            
            <motion.div 
              variants={staggerContainer} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-50px" }}
              style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '2rem', position: 'relative', zIndex: 2 }}
            >
              {[
                { year: "2024", title: "QUANTUM INFRASTRUCTURE", desc: "Laying the foundation for stable qubit environments and cryogenic control systems.", icon: <Atom size={24} color="#FF5E00" /> },
                { year: "2026", title: "QUANTUM SECURITY", desc: "Deploying post-quantum cryptography protocols across enterprise networks.", icon: <Shield size={24} color="#FF5E00" /> },
                { year: "2028", title: "QUANTUM NETWORKING", desc: "Establishing entangled communication links for instantaneous, unhackable data transfer.", icon: <Network size={24} color="#FF5E00" /> },
                { year: "2030+", title: "ENTERPRISE SYSTEMS", desc: "Commercial quantum supremacy applied to logistics, pharma, and financial modeling.", icon: <Building size={24} color="#FF5E00" /> }
              ].map((item) => (
                <motion.div key={item.year} variants={fadeUpVariant} className="quantum-orange-card">
                  {/* Glowing node on the track */}
                  <div className="quantum-orange-node" />
                  
                  {/* Floating Icon Badge */}
                  <div className="quantum-badge">
                    {item.icon}
                  </div>
                  
                  <div style={{ color: '#FF5E00', fontSize: '1.5rem', fontWeight: 700, fontFamily: 'Space Grotesk', marginBottom: '0.5rem' }}>{item.year}</div>
                  <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem', fontWeight: 700, height: '2.5em' }}><HighlightText text={item.title} /></h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.6 }}><HighlightText text={item.desc} /></p>
                  
                  <div className="quantum-bottom-node" />
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Engineering Tomorrow's Quantum Advantage */}
        <motion.div 
          variants={fadeUpVariant} initial="hidden" whileInView="show" viewport={{ once: true }}
          style={{ marginBottom: '6rem', display: 'flex', flexWrap: 'wrap', background: 'rgba(15, 15, 20, 0.6)', border: '1px solid rgba(255, 255, 255, 0.05)', borderRadius: '16px', overflow: 'hidden', backdropFilter: 'blur(10px)' }}
        >
          <div style={{ flex: '1 1 350px', backgroundImage: 'url(/images/domains/quantum-core.jpg)', backgroundSize: 'cover', backgroundPosition: 'center', minHeight: '300px', position: 'relative' }}>
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'linear-gradient(to right, rgba(15,15,20,0.1), rgba(15,15,20,1))' }} />
          </div>
          <div style={{ flex: '2 1 450px', padding: '3.5rem 3rem' }}>
            <h3 style={{ fontSize: '1.8rem', fontWeight: 600, marginBottom: '1rem' }}>Engineering Tomorrow's Quantum Advantage</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', lineHeight: 1.6, marginBottom: '2.5rem', maxWidth: '600px' }}>
              From robust qubit control to enterprise-ready quantum systems, VAIOMS is committed to transforming complex possibilities into real-world impact through research, innovation, and strategic partnerships.
            </p>
            <button className="btn-secondary" style={{ borderColor: 'rgba(255, 94, 0, 0.3)', color: '#FF5E00', padding: '0.8rem 1.5rem', display: 'inline-flex', alignItems: 'center', gap: '10px' }}>
              Explore Quantum Solutions <ArrowRight size={16} />
            </button>
          </div>
        </motion.div>

        <CTASection title="EXPLORE QUANTUM RESEARCH" btnText="LEARN MORE" btnColor="#FF5E00" />
      </div>

      {/* New Interactive Enterprise Roadmap */}
      <QuantumRoadmap />
      
    </Layout>
  );
};

// ==========================================
// SECURITY PAGE
// ==========================================
const Security = () => {
  const areas = [
    { icon: <Shield size={32} color="#00D4FF" />, title: "CYBERSECURITY", desc: "Zero-trust architectures protecting endpoints, data centers, and perimeters against advanced persistent threats.", img: "/images/domains/cybersecurity-shield.jpg" },
    { icon: <Radio size={32} color="#00FF9D" />, title: "TELECOM SECURITY", desc: "Securing 5G/6G core networks and edge infrastructure from intrusion and signaling attacks.", img: "/images/telecom_network_hub.jpg" },
    { icon: <Brain size={32} color="#FF5E00" />, title: "AI SECURITY", desc: "Defending machine learning models against adversarial attacks, data poisoning, and model inversion.", img: "/images/domains/ai-neural.jpg" },
    { icon: <Server size={32} color="#00D4FF" />, title: "CLOUD SECURITY", desc: "Continuous compliance and posture management for multi-cloud and hybrid environments.", img: "/images/domains/digital-infra.jpg" },
    { icon: <Layers size={32} color="#00FF9D" />, title: "INFRASTRUCTURE PROTECTION", desc: "Physical and logical security convergence for critical infrastructure and smart city grids.", img: "/images/domains/smart-city-realestate.jpg" }
  ];

  return (
    <Layout>
      <section style={{ position: 'relative', overflow: 'hidden', paddingTop: '9.5rem', paddingBottom: '2rem' }}>
        <AmbientVideoHeroBackdrop
          mp4Src="/videos/domains/security-ambient.mp4"
          webmSrc="/videos/domains/security-ambient.webm"
          posterSrc="/images/domains/cybersecurity-shield.jpg"
          alt="Zero-trust cryptographic defense perimeter"
          accentColor="cyan"
          opacity={0.44}
        />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <PageHeader 
            pillText={<><Shield size={14} /> ENTERPRISE SECURITY</>}
            pillColor="#00D4FF"
            titleLine1="UNCOMPROMISING"
            titleLine2="PROTECTION"
            titleColorClass="glow-text-cyan"
            subtext="Military-grade security protocols engineered for modern AI, Telecom, and Quantum infrastructure."
          />
        </div>
      </section>

      <div className="container" style={{ paddingTop: '2rem', paddingBottom: '6rem' }}>
        <div style={{ maxWidth: '960px', margin: '0 auto 4rem' }}>
          <InteractiveVisualGallery
            accentColor="#00D4FF"
            height="340px"
            items={[
              { src: '/images/domains/cybersecurity-shield.jpg', alt: 'Zero-trust hexagonal cryptographic shield' },
              { src: '/images/domains/digital-infra.jpg', alt: 'Secured hyperscale cloud corridor' },
              { src: '/images/domains/global-telecom.jpg', alt: 'Protected global telecommunications mesh' },
            ]}
          />
        </div>

        <div style={{ position: 'relative', padding: '2rem 0 4rem' }}>
          {/* Cyber Grid Background */}
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundImage: 'linear-gradient(rgba(0, 212, 255, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 212, 255, 0.05) 1px, transparent 1px)', backgroundSize: '40px 40px', zIndex: -1, maskImage: 'radial-gradient(ellipse at center, black 40%, transparent 80%)', WebkitMaskImage: 'radial-gradient(ellipse at center, black 40%, transparent 80%)' }} />

          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}
          >
            {areas.map((area, i) => (
              <motion.div key={i} variants={fadeUpVariant} className="dark-card" style={{ background: 'rgba(10,10,10,0.8)', backdropFilter: 'blur(10px)', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <VisualFrame src={area.img} alt={area.title} height="150px" borderRadius="10px" overlayOpacity={0.35} />
                <div style={{ background: 'rgba(255,255,255,0.03)', width: '56px', height: '56px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '12px' }}>
                  {area.icon}
                </div>
                <h3 style={{ fontSize: '1.2rem', marginBottom: '0.25rem', fontWeight: 700, letterSpacing: '1px' }}><HighlightText text={area.title} /></h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.6 }}><HighlightText text={area.desc} /></p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        <CTASection title="SECURE YOUR ENTERPRISE" btnText="CONTACT SECURITY TEAM" />
      </div>
    </Layout>
  );
};


// ==========================================
// ROBOTICS PAGE
// ==========================================
const Robotics = () => {
  const stats = [
    { val: "99.7%", label: "PRECISION RATE" },
    { val: "24/7", label: "AUTONOMOUS OPERATION" },
    { val: "50+", label: "INDUSTRY DEPLOYMENTS" },
    { val: "<1ms", label: "RESPONSE TIME" }
  ];

  const cards = [
    { icon: <Bot size={28} color="#FF5E00" />, title: "AI-POWERED ROBOTICS", desc: "Intelligent robotic systems that learn from their environment, adapt to new tasks, and operate with unprecedented precision and autonomy.", tags: ["COMPUTER VISION", "REINFORCEMENT LEARNING", "NATURAL LANGUAGE COMMANDS", "SELF-OPTIMIZATION"], img: "/images/domains/robotics-factory.jpg" },
    { icon: <Factory size={28} color="#00D4FF" />, title: "SMART FACTORIES", desc: "Complete Industry 4.0 solutions combining IoT sensors, AI analytics, and robotic automation for fully autonomous manufacturing.", tags: ["DIGITAL TWINS", "PREDICTIVE MAINTENANCE", "QUALITY CONTROL AI", "SUPPLY CHAIN OPTIMIZATION"], img: "/images/vaioms_parallax_robotics.png" },
    { icon: <Eye size={28} color="#00FF9D" />, title: "AUTONOMOUS SYSTEMS", desc: "Self-driving machines, drones, and robotic platforms engineered for logistics, surveillance, agriculture, and exploration.", tags: ["SLAM NAVIGATION", "MULTI-AGENT COORDINATION", "EDGE AI PROCESSING", "FAILSAFE PROTOCOLS"], img: "/images/iot_smart_grid.jpg" }
  ];

  return (
    <Layout>
      <section style={{ position: 'relative', overflow: 'hidden', paddingTop: '9.5rem', paddingBottom: '2rem' }}>
        <AmbientVideoHeroBackdrop
          mp4Src="/videos/domains/robotics-ambient.mp4"
          webmSrc="/videos/domains/robotics-ambient.webm"
          posterSrc="/images/domains/robotics-factory.jpg"
          alt="Autonomous robotics and smart factory floor"
          accentColor="orange"
          opacity={0.4}
        />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <PageHeader 
            pillText={<><Settings size={14} /> ROBOTICS & AUTOMATION</>}
            pillColor="#FF5E00"
            titleLine1="INTELLIGENT"
            titleLine2="AUTOMATION"
            titleColorClass="glow-text-orange"
            subtext="From smart factories to autonomous systems, our robotics solutions redefine what machines can achieve."
          />
        </div>
      </section>

      <div className="container" style={{ paddingTop: '2rem', paddingBottom: '6rem' }}>

        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          style={{ display: 'flex', justifyContent: 'center', gap: '4rem', flexWrap: 'wrap', margin: '4rem 0 5rem' }}
        >
          {stats.map((s, i) => (
            <motion.div key={i} variants={fadeUpVariant} style={{ textAlign: 'center' }}>
              <div style={{ color: '#FF5E00', fontSize: '2.5rem', fontWeight: 700, fontFamily: 'Space Grotesk' }}>{s.val}</div>
              <div style={{ color: 'var(--text-secondary)', fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '2px', marginTop: '0.5rem' }}>{s.label}</div>
            </motion.div>
          ))}
        </motion.div>

        <ParallaxDivider imageSrc="/images/vaioms_parallax_robotics.png" />

        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          style={{ display: 'flex', flexDirection: 'column', gap: '2rem', maxWidth: '960px', margin: '0 auto' }}
        >
          {cards.map((c, i) => (
            <motion.div key={i} variants={fadeUpVariant} className="dark-card" style={{ display: 'flex', flexWrap: 'wrap', gap: '2rem', alignItems: 'center' }}>
              <div style={{ flex: '1 1 420px', display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
                <div style={{ 
                  minWidth: '60px', height: '60px', 
                  display: 'flex', alignItems: 'center', justifyContent: 'center', 
                  border: `1px solid rgba(255,255,255,0.05)`, 
                  borderRadius: '8px',
                  backgroundColor: 'rgba(0,0,0,0.3)'
                }}>
                  {c.icon}
                </div>
                <div>
                  <h3 style={{ fontSize: '1.2rem', marginBottom: '0.8rem', fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase' }}><HighlightText text={c.title} /></h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.6, marginBottom: '1.5rem' }}><HighlightText text={c.desc} /></p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                    {c.tags.map(tag => <span key={tag} className="tag-pill">{tag}</span>)}
                  </div>
                </div>
              </div>
              <div style={{ flex: '0 1 280px', minWidth: '240px', width: '100%' }}>
                <VisualFrame src={c.img} alt={c.title} height="190px" accentColor="#FF5E00" borderRadius="12px" />
              </div>
            </motion.div>
          ))}
        </motion.div>

        <CTASection title="AUTOMATE YOUR FUTURE" btnText="EXPLORE ROBOTICS" btnColor="#00D4FF" />
      </div>
    </Layout>
  );
};

// ==========================================
// COMPANY & GLOBAL PRESENCE PAGE
// ==========================================
const Company = () => {
  const drives = [
    { icon: <Target size={24} color="#00D4FF" />, title: "VISION", desc: "To be the global catalyst for technological transformation, shaping industries through AI, connectivity, and intelligent automation." },
    { icon: <Lightbulb size={24} color="#00FF9D" />, title: "MISSION", desc: "Deliver enterprise-grade technology solutions that empower organizations to operate at the frontier of innovation." },
    { icon: <Globe size={24} color="#FF5E00" />, title: "INNOVATION STRATEGY", desc: "Invest in R&D across AI, 6G, and robotics. Partner with research institutions. Ship fast, iterate faster." },
    { icon: <Handshake size={24} color="#00D4FF" />, title: "PARTNERSHIPS", desc: "Strategic collaborations with Fortune 500 enterprises, governments, and research organizations across 30+ countries." }
  ];

  const mapLocations = [
    { top: '30%', left: '20%', city: 'San Francisco' },
    { top: '35%', left: '28%', city: 'New York' },
    { top: '25%', left: '48%', city: 'London' },
    { top: '28%', left: '52%', city: 'Berlin' },
    { top: '45%', left: '62%', city: 'Dubai' },
    { top: '55%', left: '78%', city: 'Singapore' },
    { top: '35%', left: '85%', city: 'Tokyo' }
  ];

  return (
    <Layout>
      <section style={{ position: 'relative', overflow: 'hidden', paddingTop: '9.5rem', paddingBottom: '2rem' }}>
        <AmbientVideoHeroBackdrop
          mp4Src="/videos/domains/telecom-ambient.mp4"
          webmSrc="/videos/domains/telecom-ambient.webm"
          posterSrc="/images/vaioms_parallax_company.png"
          alt="VAIOMS global technology network operations"
          accentColor="cyan"
          opacity={0.34}
        />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <PageHeader 
            pillText={<><Globe size={14} /> ABOUT VAIOMS</>}
            pillColor="#A0A0A0"
            titleLine1="GLOBAL SCALE."
            titleLine2="INFINITE AMBITION."
            titleColorClass="glow-text-cyan"
            subtext="VAIOMS Global operates at the intersection of AI, telecommunications, and robotics — engineering solutions that define the next era of technology."
          />
        </div>
      </section>

      <div className="container" style={{ paddingTop: '2rem', paddingBottom: '6rem' }}>
        {/* Global Presence Map Section */}
        <div style={{ margin: '4rem 0 6rem', textAlign: 'center' }}>
          <motion.div variants={fadeUpVariant} initial="hidden" whileInView="show" viewport={{ once: true }}>
            <h4 style={{ color: '#00FF9D', fontSize: '0.8rem', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '1rem' }}>WORLDWIDE OPERATIONS</h4>
            <h2 className="heading-md" style={{ marginBottom: '3rem' }}>GLOBAL TECHNOLOGY ECOSYSTEM</h2>
          </motion.div>
          
          <div style={{ position: 'relative', width: '100%', maxWidth: '1000px', margin: '0 auto', height: '500px', background: 'rgba(255,255,255,0.02)', borderRadius: '16px', overflow: 'hidden', border: '1px solid rgba(0,212,255,0.18)', boxShadow: '0 24px 60px rgba(0,0,0,0.5)' }}>
            {/* Global Network Background */}
            <img
              src="/images/domains/global-telecom.jpg"
              alt="Global technology ecosystem hubs"
              loading="lazy"
              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.45 }}
            />
            <div aria-hidden="true" style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at center, rgba(10,12,18,0.2) 0%, rgba(10,10,12,0.82) 100%)' }} />
            
            {/* Map Dots */}
            {mapLocations.map((loc, i) => (
              <div key={i} style={{ position: 'absolute', top: loc.top, left: loc.left }}>
                <div className="ping-dot" />
                <div style={{ position: 'absolute', top: '15px', left: '50%', transform: 'translateX(-50%)', fontSize: '0.75rem', fontWeight: 600, color: '#fff', whiteSpace: 'nowrap', textShadow: '0 2px 4px rgba(0,0,0,0.8)' }}>
                  {loc.city}
                </div>
              </div>
            ))}

            {/* Connection Lines (SVG) */}
            <svg style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
              <path d="M20% 30% Q34% 20% 48% 25%" fill="none" stroke="rgba(0, 212, 255, 0.2)" strokeWidth="2" strokeDasharray="5,5" />
              <path d="M48% 25% Q55% 40% 62% 45%" fill="none" stroke="rgba(0, 212, 255, 0.2)" strokeWidth="2" strokeDasharray="5,5" />
              <path d="M62% 45% Q70% 60% 78% 55%" fill="none" stroke="rgba(0, 212, 255, 0.2)" strokeWidth="2" strokeDasharray="5,5" />
              <path d="M78% 55% Q82% 40% 85% 35%" fill="none" stroke="rgba(0, 212, 255, 0.2)" strokeWidth="2" strokeDasharray="5,5" />
            </svg>
          </div>
        </div>

        <ParallaxDivider imageSrc="/images/vaioms_parallax_company.png" />

        <div style={{ maxWidth: '1000px', margin: '6rem auto 0' }}>
          <motion.div variants={fadeUpVariant} initial="hidden" whileInView="show" viewport={{ once: true }}>
            <h4 style={{ color: '#00D4FF', fontSize: '0.8rem', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '1rem' }}>OUR FOUNDATION</h4>
            <h2 className="heading-md" style={{ marginBottom: '3rem' }}>WHAT DRIVES US</h2>
          </motion.div>
          
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '2rem', marginBottom: '6rem' }}
          >
            {drives.map((d, i) => (
              <motion.div key={i} variants={fadeUpVariant} className="dark-card">
                <div style={{ marginBottom: '1.5rem' }}>{d.icon}</div>
                <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem', fontWeight: 700, letterSpacing: '1px' }}><HighlightText text={d.title} /></h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.6 }}><HighlightText text={d.desc} /></p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </Layout>
  );
};

// ==========================================
// PLACEHOLDER PAGES
// ==========================================

const Services = () => {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const yParallax = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const opacityParallax = useTransform(scrollYProgress, [0, 1], [1, 0]);

  const services = [
    {
      title: 'DIGITAL TRANSFORMATION & ENABLEMENT',
      desc: 'Partner with our strategic engineering teams to architect your transition from legacy monolithic systems to intelligent, AI-driven digital ecosystems.',
      highlights: ['Enterprise Modernization', 'AI Transformation', 'Infrastructure Evolution', 'Intelligent Automation'],
      img: '/images/domains/digital-infra.jpg',
      glow: 'glow-ai',
      iconColor: '#00D4FF'
    },
    {
      title: 'END-TO-END DELIVERY',
      desc: 'Seamless execution and global deployment of advanced technology infrastructure. From initial provisioning to final cutover, we manage the entire lifecycle.',
      highlights: ['Global Deployment Services', 'Telecom Infrastructure Rollout', 'AI System Implementation', 'Network Transformation'],
      img: '/images/domains/global-telecom.jpg',
      glow: 'glow-telecom',
      iconColor: '#00FF9D'
    },
    {
      title: 'ADVANCED INTEGRATIONS',
      desc: 'Ensure seamless operability across hybrid environments. We architect complex APIs connecting your core infrastructure with next-generation edge systems.',
      highlights: ['API Integrations', 'Enterprise Connectivity', 'AI Workflow Orchestration', 'Hybrid Cloud Networking'],
      img: '/images/oss_bss_diagram.jpg',
      glow: 'glow-quantum',
      iconColor: '#8A2BE2'
    },
    {
      title: 'DEVOPS EXCELLENCE',
      desc: 'Accelerate your delivery pipelines with intelligent automation. We build resilient, cloud-native CI/CD systems that ensure high availability and rapid scaling.',
      highlights: ['CI/CD Systems', 'Cloud-Native Deployment', 'Infrastructure Automation', 'High-Availability Architectures'],
      img: '/images/domains/ai-neural.jpg',
      glow: 'glow-ai',
      iconColor: '#00D4FF'
    },
    {
      title: 'MANAGED SERVICES',
      desc: 'Offload operational complexity to our global Network Operations Centers (NOC). We provide 24/7 intelligent monitoring and proactive incident resolution.',
      highlights: ['Enterprise Support', 'Infrastructure Monitoring', 'AIOps Management', 'Telecom Operations Support'],
      img: '/images/vaioms_parallax_company.png',
      glow: 'glow-telecom',
      iconColor: '#00FF9D'
    },
    {
      title: 'SUPPORT SERVICES',
      desc: 'Dedicated technical assistance engineered for enterprise scale. Our tier-3 engineers are available globally to maintain your critical infrastructure.',
      highlights: ['Tier-3 Technical Support', 'Infrastructure Maintenance', 'AI Platform Support', 'Global Assistance'],
      img: '/images/telecom_network_hub.jpg',
      glow: 'glow-quantum',
      iconColor: '#8A2BE2'
    },
    {
      title: 'SECURITY & REGULATORY ASSURANCE',
      desc: 'Fortify your digital perimeter with our zero-trust compliance frameworks. We ensure your global infrastructure meets strict international regulatory standards.',
      highlights: ['Cybersecurity Compliance', 'Telecom Security', 'Infrastructure Protection', 'AI Governance Frameworks'],
      img: '/images/domains/cybersecurity-shield.jpg',
      glow: 'glow-security',
      iconColor: '#FF5E00'
    }
  ];

  return (
    <Layout>
      {/* 1. HERO SECTION */}
      <section ref={heroRef} style={{ position: 'relative', minHeight: '85vh', display: 'flex', alignItems: 'center', paddingTop: '9rem', overflow: 'hidden' }}>
        <AmbientVideoHeroBackdrop
          mp4Src="/videos/domains/infra-ambient.mp4"
          webmSrc="/videos/domains/infra-ambient.webm"
          posterSrc="/images/vaioms_parallax_company.png"
          alt="Enterprise technology services and global network operations center"
          accentColor="cyan"
          opacity={0.38}
        />
        <div className="particles-bg" style={{ backgroundImage: 'radial-gradient(circle at 50% 50%, rgba(0, 212, 255, 0.05) 0%, transparent 60%)', zIndex: 1 }} />
        <motion.div style={{ y: yParallax, opacity: opacityParallax, width: '100%', position: 'relative', zIndex: 1 }}>
          <div className="container" style={{ textAlign: 'center', maxWidth: '900px' }}>
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}>
              <div className="page-top-pill" style={{ color: '#00D4FF', border: '1px solid #00D4FF', marginBottom: '2rem' }}>
                <Server size={14} /> ENTERPRISE ENABLEMENT
              </div>
              <h1 className="heading-xl" style={{ marginBottom: '1.5rem', textShadow: '0 4px 20px rgba(0,0,0,0.8)' }}>
                TECHNOLOGY SERVICES FOR THE <span className="glow-text-cyan">DIGITAL FUTURE</span>
              </h1>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1.25rem', lineHeight: 1.6, marginBottom: '3rem' }}>
                Delivering scalable <HighlightText text="AI" />, Telecom, Security, and Infrastructure services designed for enterprise transformation and intelligent operations.
              </p>
              <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                <button className="btn-cyan-solid" onClick={() => document.getElementById('services-showcase')?.scrollIntoView({ behavior: 'smooth' })}>
                  Explore Services
                </button>
                <button className="btn-secondary" onClick={() => document.getElementById('consultation')?.scrollIntoView({ behavior: 'smooth' })}>
                  Talk to an Expert
                </button>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* 2. SERVICES SHOWCASE (ALTERNATING LAYOUT) */}
      <section id="services-showcase" style={{ padding: '6rem 0' }}>
        <div className="container">
          {services.map((service, index) => {
            const isEven = index % 2 === 0;
            return (
              <motion.div 
                key={index}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-100px" }}
                variants={{
                  hidden: { opacity: 0, y: 50 },
                  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
                }}
                style={{ 
                  display: 'flex', 
                  flexDirection: isEven ? 'row' : 'row-reverse', 
                  flexWrap: 'wrap', 
                  gap: '4rem', 
                  alignItems: 'center', 
                  marginBottom: index === services.length - 1 ? '0' : '8rem' 
                }}
              >
                {/* Visual Side */}
                <div style={{ flex: '1 1 400px', position: 'relative' }}>
                  <div className={`dark-card ${service.glow}`} style={{ padding: '1rem', height: '400px', display: 'flex' }}>
                    <div style={{ 
                      width: '100%', 
                      height: '100%', 
                      backgroundImage: `url(${service.img})`, 
                      backgroundSize: 'cover', 
                      backgroundPosition: 'center', 
                      borderRadius: '12px',
                      boxShadow: `inset 0 0 50px rgba(10,10,10,0.8)`
                    }}>
                      <div style={{ width: '100%', height: '100%', background: 'linear-gradient(45deg, rgba(10,10,10,0.6) 0%, rgba(10,10,10,0.1) 100%)' }} />
                    </div>
                  </div>
                </div>

                {/* Content Side */}
                <div style={{ flex: '1 1 400px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                    <div style={{ width: '40px', height: '2px', backgroundColor: service.iconColor }} />
                    <span style={{ fontSize: '0.8rem', fontWeight: 600, color: service.iconColor, letterSpacing: '2px', textTransform: 'uppercase' }}>MODULE 0{index + 1}</span>
                  </div>
                  <h2 style={{ fontSize: '2.5rem', fontWeight: 700, marginBottom: '1.5rem', lineHeight: 1.1 }}>{service.title}</h2>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', lineHeight: 1.6, marginBottom: '2.5rem' }}>
                    {service.desc}
                  </p>
                  
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '2.5rem' }}>
                    {service.highlights.map((highlight, i) => (
                      <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: service.iconColor }} />
                        <span style={{ fontSize: '0.95rem', color: '#E0E0E0' }}>{highlight}</span>
                      </div>
                    ))}
                  </div>

                  <button className="btn-secondary" style={{ padding: '0.8rem 1.5rem', fontSize: '0.9rem', borderColor: 'rgba(255,255,255,0.1)' }}>
                    Learn More <ArrowRight size={16} style={{ marginLeft: '8px' }} />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* 3. CONSULTATION FORM */}
      <section id="consultation" className="section-padding" style={{ borderTop: '1px solid rgba(255,255,255,0.05)', background: 'rgba(10,10,10,0.3)' }}>
        <div className="container">
          <motion.div 
            variants={staggerContainer} initial="hidden" whileInView="show" viewport={{ once: true }}
            style={{ display: 'flex', flexWrap: 'wrap', gap: '4rem', background: 'rgba(15,15,15,0.6)', borderRadius: '24px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.05)' }}
          >
            {/* Left Visual Side */}
            <div style={{ flex: '1 1 400px', position: 'relative', minHeight: '300px', backgroundImage: 'url(/images/domains/smart-city-realestate.jpg)', backgroundSize: 'cover', backgroundPosition: 'center' }}>
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'linear-gradient(to right, rgba(10,10,10,0.8), rgba(10,10,10,0.2))' }} />
              <div style={{ position: 'absolute', bottom: '3rem', left: '3rem', right: '3rem' }}>
                <h2 className="heading-md" style={{ marginBottom: '1rem' }}>ENTERPRISE CONSULTING</h2>
                <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>Partner with our architectural consulting team to map your enterprise service requirements.</p>
              </div>
            </div>

            {/* Right Form Side */}
            <div style={{ flex: '1 1 400px', padding: '4rem 3rem' }}>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '2rem', fontWeight: 700, fontFamily: 'Space Grotesk' }}>REQUEST SERVICE PROPOSAL</h3>
              <form onSubmit={e => e.preventDefault()} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div style={{ display: 'flex', gap: '1.5rem' }}>
                  <div style={{ flex: 1 }}>
                    <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.5rem' }}>FULL NAME</label>
                    <input type="text" className="form-input" placeholder="Enter your name" />
                  </div>
                  <div style={{ flex: 1 }}>
                    <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.5rem' }}>WORK EMAIL</label>
                    <input type="email" className="form-input" placeholder="name@company.com" />
                  </div>
                </div>
                
                <div style={{ display: 'flex', gap: '1.5rem' }}>
                  <div style={{ flex: 1 }}>
                    <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.5rem' }}>ENTERPRISE</label>
                    <input type="text" className="form-input" placeholder="Company name" />
                  </div>
                  <div style={{ flex: 1 }}>
                    <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.5rem' }}>SERVICE INTEREST</label>
                    <select className="form-input" style={{ appearance: 'none' }}>
                      <option>Digital Transformation</option>
                      <option>End-to-End Delivery</option>
                      <option>DevOps & Automation</option>
                      <option>Managed Services</option>
                      <option>Security Assurance</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.5rem' }}>PROJECT SCOPE</label>
                  <textarea rows={4} className="form-input" placeholder="Describe your service requirements..." style={{ resize: 'vertical' }} />
                </div>

                <div style={{ marginTop: '1rem' }}>
                  <button className="btn-cyan-solid" style={{ width: '100%' }}>
                    SUBMIT INQUIRY <ArrowRight size={18} style={{ marginLeft: '8px' }} />
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

const Solutions = () => {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const yParallax = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const opacityParallax = useTransform(scrollYProgress, [0, 1], [1, 0]);

  const solutions = [
    { name: 'Autonomous AI Operations', desc: 'Deploy intelligent agents to automate complex multi-step enterprise workflows.', tags: ['AIOps', 'Automation'], glow: 'glow-ai' },
    { name: 'Smart Network Orchestration', desc: 'Cloud-native 5G/6G core orchestration enabling seamless edge computing.', tags: ['5G Core', 'Edge'], glow: 'glow-telecom' },
    { name: 'Quantum Infrastructure Platforms', desc: 'Stable environments built for next-generation quantum algorithm execution.', tags: ['Qubits', 'Cryogenics'], glow: 'glow-quantum' },
    { name: 'Cyber Defense Architecture', desc: 'Zero-trust global perimeters defending against advanced persistent threats.', tags: ['Zero-Trust', 'Defense'], glow: 'glow-security' },
    { name: 'Predictive Intelligence Systems', desc: 'Deep learning systems forecasting market shifts and operational bottlenecks.', tags: ['Deep Learning', 'Analytics'], glow: 'glow-ai' },
    { name: 'NTN Connectivity Solutions', desc: 'Non-terrestrial network integration for truly global enterprise coverage.', tags: ['Satellite', 'NTN'], glow: 'glow-telecom' },
  ];

  const timeline = [
    { stage: 'LEGACY INFRASTRUCTURE', desc: 'Assessment and decoupling of monolithic architectures.', year: 'PHASE 1' },
    { stage: 'CLOUD NATIVE', desc: 'Migration to scalable, microservices-based hybrid environments.', year: 'PHASE 2' },
    { stage: 'AI-DRIVEN OPERATIONS', desc: 'Integration of predictive models and autonomous automation.', year: 'PHASE 3' },
    { stage: 'QUANTUM-READY ENTERPRISE', desc: 'Implementation of post-quantum cryptography and advanced computing layers.', year: 'FUTURE' }
  ];

  const industries = [
    { title: 'TELECOMMUNICATIONS', img: '/images/telecom_network_hub.jpg', impact: 'Modernizing core networks for 5G slicing and edge deployment.' },
    { title: 'SMART INFRASTRUCTURE', img: '/images/domains/smart-city-realestate.jpg', impact: 'Building resilient, AI-powered smart city ecosystems.' },
    { title: 'FINANCIAL SERVICES', img: '/images/domains/cybersecurity-shield.jpg', impact: 'Securing global transactions with zero-trust cyber grids.' },
  ];

  return (
    <Layout>
      {/* 1. HERO SECTION */}
      <section ref={heroRef} style={{ position: 'relative', minHeight: '85vh', display: 'flex', alignItems: 'center', paddingTop: '9rem', overflow: 'hidden' }}>
        <AmbientVideoHeroBackdrop
          mp4Src="/videos/domains/telecom-ambient.mp4"
          webmSrc="/videos/domains/telecom-ambient.webm"
          posterSrc="/images/domains/global-telecom.jpg"
          alt="Enterprise transformation and connected industry solutions"
          accentColor="emerald"
          opacity={0.4}
        />
        <div className="particles-bg" style={{ backgroundImage: 'radial-gradient(circle at 15% 50%, rgba(0, 255, 157, 0.08) 0%, transparent 50%), radial-gradient(circle at 85% 30%, rgba(0, 212, 255, 0.05) 0%, transparent 50%)', zIndex: 1 }} />
        <motion.div style={{ y: yParallax, opacity: opacityParallax, width: '100%', position: 'relative', zIndex: 1 }}>
          <div className="container" style={{ textAlign: 'center', maxWidth: '900px' }}>
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}>
              <div className="page-top-pill" style={{ color: '#00FF9D', border: '1px solid #00FF9D', marginBottom: '2rem' }}>
                <Workflow size={14} /> STRATEGIC TRANSFORMATION
              </div>
              <h1 className="heading-xl" style={{ marginBottom: '1.5rem', textShadow: '0 4px 20px rgba(0,0,0,0.8)' }}>
                BUILT FOR NEXT-GENERATION <span className="glow-text-green">ENTERPRISES</span>
              </h1>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1.25rem', lineHeight: 1.6, marginBottom: '3rem' }}>
                Delivering scalable <HighlightText text="AI" />, Telecom, Quantum, and Security solutions designed to accelerate transformation, optimize operations, and enable intelligent digital ecosystems.
              </p>
              <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                <button className="btn-cyan-solid" style={{ backgroundColor: '#00FF9D', color: '#0A0A0A', boxShadow: '0 0 15px rgba(0, 255, 157, 0.3)' }} onClick={() => document.getElementById('solutions-grid')?.scrollIntoView({ behavior: 'smooth' })}>
                  Explore Solutions
                </button>
                <button className="btn-secondary" style={{ borderColor: '#00FF9D', color: '#00FF9D' }} onClick={() => document.getElementById('consultation')?.scrollIntoView({ behavior: 'smooth' })}>
                  Speak with an Expert
                </button>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* 2. SOLUTIONS GRID */}
      <section id="solutions-grid" className="section-padding" style={{ position: 'relative' }}>
        <div className="container">
          <motion.div variants={fadeUpVariant} initial="hidden" whileInView="show" viewport={{ once: true }}>
            <h4 style={{ color: '#00D4FF', fontSize: '0.8rem', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '1rem' }}>CAPABILITIES</h4>
            <h2 className="heading-md" style={{ marginBottom: '3rem' }}>ENTERPRISE SOLUTIONS</h2>
          </motion.div>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '2rem' }}>
            {solutions.map((sol, i) => (
              <motion.div 
                key={i}
                variants={fadeUpVariant}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                custom={i}
                style={{ height: '100%' }}
              >
                <div className={`product-card ${sol.glow}`}>
                  <h3 style={{ fontSize: '1.4rem', marginBottom: '1rem', fontWeight: 700, letterSpacing: '0.5px' }}>{sol.name}</h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.6, flexGrow: 1, marginBottom: '2rem' }}><HighlightText text={sol.desc} /></p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      {sol.tags.map(tag => <span key={tag} className="tag-pill">{tag}</span>)}
                    </div>
                    <div className="product-arrow"><ArrowRight size={20} color="var(--text-secondary)" /></div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. TRANSFORMATION TIMELINE */}
      <section className="section-padding" style={{ background: 'rgba(15,15,15,0.8)', borderTop: '1px solid rgba(255,255,255,0.05)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="container">
          <motion.div variants={fadeUpVariant} initial="hidden" whileInView="show" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '5rem' }}>
            <h4 style={{ color: '#FF5E00', fontSize: '0.8rem', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '1rem' }}>ENTERPRISE EVOLUTION</h4>
            <h2 className="heading-md">THE TRANSFORMATION JOURNEY</h2>
          </motion.div>

          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <div className="timeline-container">
              <div className="timeline-line" />
              {timeline.map((item, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  style={{ position: 'relative', paddingLeft: '3rem', marginBottom: index === timeline.length - 1 ? '0' : '4rem' }}
                >
                  <div className="timeline-node" style={{ background: index === timeline.length - 1 ? '#FF5E00' : index > 1 ? '#00FF9D' : '#00D4FF', boxShadow: `0 0 15px ${index === timeline.length - 1 ? 'rgba(255,94,0,0.8)' : index > 1 ? 'rgba(0,255,157,0.8)' : 'rgba(0,212,255,0.8)'}` }} />
                  <div style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', fontWeight: 700, letterSpacing: '2px', marginBottom: '0.5rem' }}>{item.year}</div>
                  <h3 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '0.5rem', color: '#FFF' }}>{item.stage}</h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', lineHeight: 1.6 }}><HighlightText text={item.desc} /></p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. INDUSTRY USE CASES */}
      <section className="section-padding">
        <div className="container">
          <motion.div variants={fadeUpVariant} initial="hidden" whileInView="show" viewport={{ once: true }} style={{ marginBottom: '4rem' }}>
            <h4 style={{ color: '#00D4FF', fontSize: '0.8rem', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '1rem' }}>GLOBAL IMPACT</h4>
            <h2 className="heading-md">INDUSTRY APPLICATIONS</h2>
          </motion.div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            {industries.map((ind, i) => (
              <motion.div key={i} variants={fadeUpVariant} initial="hidden" whileInView="show" viewport={{ once: true }} custom={i}>
                <div className="industry-card">
                  <div className="industry-card-bg" style={{ backgroundImage: `url(${ind.img})` }} />
                  <div className="industry-card-overlay" />
                  <div className="industry-card-content">
                    <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '0.5rem', letterSpacing: '1px' }}><HighlightText text={ind.title} /></h3>
                    <p style={{ color: '#E0E0E0', fontSize: '0.9rem', lineHeight: 1.5 }}>{ind.impact}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CONSULTATION FORM */}
      <section id="consultation" className="section-padding" style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="container">
          <motion.div 
            variants={staggerContainer} initial="hidden" whileInView="show" viewport={{ once: true }}
            style={{ display: 'flex', flexWrap: 'wrap', gap: '4rem', background: 'rgba(15,15,15,0.6)', borderRadius: '24px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.05)' }}
          >
            {/* Left Visual Side */}
            <div style={{ flex: '1 1 400px', position: 'relative', minHeight: '300px', backgroundImage: 'url(/images/domains/ai-neural.jpg)', backgroundSize: 'cover', backgroundPosition: 'center' }}>
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'linear-gradient(to right, rgba(10,10,10,0.8), rgba(10,10,10,0.2))' }} />
              <div style={{ position: 'absolute', bottom: '3rem', left: '3rem', right: '3rem' }}>
                <h2 className="heading-md" style={{ marginBottom: '1rem' }}>STRATEGIC PARTNERSHIP</h2>
                <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>Engage with our architectural consulting team to map your enterprise transformation journey.</p>
              </div>
            </div>

            {/* Right Form Side */}
            <div style={{ flex: '1 1 400px', padding: '4rem 3rem' }}>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '2rem', fontWeight: 700, fontFamily: 'Space Grotesk' }}>INITIATE CONSULTATION</h3>
              <form onSubmit={e => e.preventDefault()} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div style={{ display: 'flex', gap: '1.5rem' }}>
                  <div style={{ flex: 1 }}>
                    <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.5rem' }}>FULL NAME</label>
                    <input type="text" className="form-input" placeholder="Enter your name" />
                  </div>
                  <div style={{ flex: 1 }}>
                    <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.5rem' }}>WORK EMAIL</label>
                    <input type="email" className="form-input" placeholder="name@company.com" />
                  </div>
                </div>
                
                <div style={{ display: 'flex', gap: '1.5rem' }}>
                  <div style={{ flex: 1 }}>
                    <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.5rem' }}>ENTERPRISE</label>
                    <input type="text" className="form-input" placeholder="Company name" />
                  </div>
                  <div style={{ flex: 1 }}>
                    <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.5rem' }}>INDUSTRY</label>
                    <input type="text" className="form-input" placeholder="E.g. Telecom" />
                  </div>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.5rem' }}>STRATEGIC OBJECTIVES</label>
                  <textarea rows={4} className="form-input" placeholder="Describe your transformation goals..." style={{ resize: 'vertical' }} />
                </div>

                <div style={{ marginTop: '1rem' }}>
                  <button className="btn-cyan-solid" style={{ width: '100%', backgroundColor: '#00FF9D', color: '#000', boxShadow: '0 0 15px rgba(0, 255, 157, 0.3)' }}>
                    SUBMIT INQUIRY <ArrowRight size={18} style={{ marginLeft: '8px' }} />
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

const Products = () => {
  const productsData = [
    { id: 1, name: 'AI Connect', category: 'AI', type: 'Platform', desc: 'Seamlessly integrate predictive modeling into your existing enterprise infrastructure.', tags: ['PREDICTIVE AI', 'ENTERPRISE API'], glow: 'glow-ai' },
    { id: 2, name: 'AI Automation Platform', category: 'AI', type: 'Software', desc: 'End-to-end operational automation driven by fine-tuned foundational models.', tags: ['AUTONOMOUS AGENTS', 'WORKFLOWS'], glow: 'glow-ai' },
    { id: 3, name: 'Predictive Intelligence Engine', category: 'AI', type: 'Core', desc: 'Deep learning systems that forecast market shifts and optimize supply chains.', tags: ['DEEP LEARNING', 'ANALYTICS'], glow: 'glow-ai' },
    { id: 4, name: '4G Infrastructure Suite', category: 'Telecom', type: 'Hardware/Software', desc: 'Robust LTE advanced core networking solutions for global carrier connectivity.', tags: ['LTE-A PRO', 'CARRIER GRADE'], glow: 'glow-telecom' },
    { id: 5, name: '5G Orchestration Platform', category: 'Telecom', type: 'Platform', desc: 'Cloud-native 5G core orchestration supporting network slicing and edge computing.', tags: ['NETWORK SLICING', 'EDGE COMPUTE'], glow: 'glow-telecom' },
    { id: 6, name: '6G Innovation Framework', category: 'Telecom', type: 'R&D', desc: 'Early access frameworks for terahertz communication and holographic MIMO testing.', tags: ['TERAHERTZ', 'HOLOGRAPHIC MIMO'], glow: 'glow-telecom' },
    { id: 7, name: 'Quantum Infrastructure', category: 'Quantum', type: 'Hardware', desc: 'Stable, scalable qubit environments tailored for enterprise research labs.', tags: ['CRYOGENIC', 'STABLE QUBITS'], glow: 'glow-quantum' },
    { id: 8, name: 'Quantum Security Systems', category: 'Quantum', type: 'Software', desc: 'Post-quantum cryptographic protocols to future-proof data transmission.', tags: ['PQC', 'ENTANGLEMENT'], glow: 'glow-quantum' },
    { id: 9, name: 'Cyber Defense Grid', category: 'Security', type: 'Platform', desc: 'AI-driven zero-trust architecture protecting global enterprise perimeters.', tags: ['ZERO-TRUST', 'AI DEFENSE'], glow: 'glow-security' },
    { id: 10, name: 'Secure Cloud Gateway', category: 'Security', type: 'Service', desc: 'Multi-cloud posture management and continuous compliance monitoring.', tags: ['CSPM', 'HYBRID CLOUD'], glow: 'glow-security' },
  ];

  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const yParallax = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const opacityParallax = useTransform(scrollYProgress, [0, 1], [1, 0]);

  const categoryVisuals: Record<string, string> = {
    AI: '/images/domains/ai-neural.jpg',
    Telecom: '/images/telecom_network_hub.jpg',
    Quantum: '/images/domains/quantum-core.jpg',
    Security: '/images/domains/cybersecurity-shield.jpg',
  };

  return (
    <Layout>
      {/* 1. HERO SECTION */}
      <section ref={heroRef} style={{ position: 'relative', minHeight: '85vh', display: 'flex', alignItems: 'center', paddingTop: '9rem', overflow: 'hidden' }}>
        <AmbientVideoHeroBackdrop
          mp4Src="/videos/domains/infra-ambient.mp4"
          webmSrc="/videos/domains/infra-ambient.webm"
          posterSrc="/images/domains/digital-infra.jpg"
          alt="VAIMOS enterprise technology products and infrastructure"
          accentColor="cyan"
          opacity={0.42}
        />
        <div className="particles-bg" style={{ zIndex: 1 }} />
        <motion.div style={{ y: yParallax, opacity: opacityParallax, width: '100%', position: 'relative', zIndex: 1 }}>
          <div className="container" style={{ textAlign: 'center', maxWidth: '900px' }}>
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}>
              <div className="page-top-pill" style={{ color: '#00D4FF', border: '1px solid #00D4FF', marginBottom: '2rem' }}>
                <Layers size={14} /> VAIOMS PLATFORM
              </div>
              <h1 className="heading-xl" style={{ marginBottom: '1.5rem', textShadow: '0 4px 20px rgba(0,0,0,0.8)' }}>
                INTELLIGENT ENTERPRISE <span className="glow-text-cyan">TECHNOLOGY PRODUCTS</span>
              </h1>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1.25rem', lineHeight: 1.6, marginBottom: '3rem' }}>
                Delivering <HighlightText text="AI" />-driven, telecom-grade, and enterprise-ready technology solutions designed for scalable digital transformation.
              </p>
              <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                <button className="btn-cyan-solid" onClick={() => document.getElementById('product-grid')?.scrollIntoView({ behavior: 'smooth' })}>
                  Explore Products
                </button>
                <button className="btn-secondary" onClick={() => document.getElementById('consultation')?.scrollIntoView({ behavior: 'smooth' })}>
                  Talk to an Expert
                </button>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* 2. PRODUCT GRID */}
      <section id="product-grid" className="section-padding" style={{ minHeight: '80vh' }}>
        <div className="container">
          <div style={{ maxWidth: '1020px', margin: '0 auto 4rem' }}>
            <InteractiveVisualGallery
              accentColor="#00D4FF"
              height="360px"
              items={[
                { src: '/images/domains/digital-infra.jpg', alt: 'Hyperscale digital infrastructure core' },
                { src: '/images/domains/ai-neural.jpg', alt: 'Enterprise AI intelligence platform' },
                { src: '/images/telecom_network_hub.jpg', alt: '5G and 6G telecom orchestration hub' },
                { src: '/images/domains/quantum-core.jpg', alt: 'Quantum infrastructure platform' },
                { src: '/images/domains/cybersecurity-shield.jpg', alt: 'Cyber defense zero-trust architecture' },
              ]}
            />
          </div>

          <motion.div layout style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '2rem' }}>
            <AnimatePresence>
              {productsData.map(product => (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4, type: 'spring', bounce: 0.2 }}
                >
                  <div className={`product-card ${product.glow}`}>
                    <div style={{ margin: '-2.5rem -2rem 1.5rem -2rem', height: '130px', overflow: 'hidden', position: 'relative', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                      <img
                        src={categoryVisuals[product.category] || '/images/domains/digital-infra.jpg'}
                        alt=""
                        loading="lazy"
                        style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.72 }}
                      />
                      <div aria-hidden="true" style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(15,15,15,0.1) 0%, rgba(15,15,15,0.88) 100%)' }} />
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
                      <span style={{ fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', color: 'var(--text-secondary)', letterSpacing: '1px' }}>
                        {product.type}
                      </span>
                      <div className="product-arrow">
                        <ArrowRight size={20} color="var(--text-secondary)" />
                      </div>
                    </div>
                    <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', fontWeight: 700, letterSpacing: '0.5px' }}>
                      {product.name}
                    </h3>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.6, flexGrow: 1, marginBottom: '2rem' }}>
                      {product.desc}
                    </p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                      {product.tags.map(tag => (
                        <span key={tag} className="tag-pill">{tag}</span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* 4. CASE STUDIES / PRODUCTS IN ACTION */}
      <section className="section-padding" style={{ background: 'rgba(20,20,20,0.5)', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="container">
          <motion.div variants={fadeUpVariant} initial="hidden" whileInView="show" viewport={{ once: true }}>
            <h4 style={{ color: '#00FF9D', fontSize: '0.8rem', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '1rem' }}>ENTERPRISE SUCCESS</h4>
            <h2 className="heading-md" style={{ marginBottom: '3rem' }}>PRODUCTS IN ACTION</h2>
          </motion.div>

          <div style={{ display: 'flex', gap: '2rem', overflowX: 'auto', paddingBottom: '2rem', scrollbarWidth: 'none' }}>
            {[
              { img: '/images/telecom_network_hub.jpg', title: 'Global Telecom Orchestration', industry: 'TELECOMMUNICATIONS', desc: 'Deploying the 5G Orchestration Platform across 12 countries to unify network slicing.' },
              { img: '/images/domains/robotics-factory.jpg', title: 'Autonomous Manufacturing', industry: 'SMART INFRASTRUCTURE', desc: 'Integrating AI Agents to predict supply chain disruptions with 99.8% accuracy.' },
              { img: '/images/domains/cybersecurity-shield.jpg', title: 'Zero-Trust Financial Grid', industry: 'BANKING & FINANCE', desc: 'Implementing Cyber Defense Grid to secure cross-border transactions globally.' }
            ].map((caseStudy, i) => (
              <motion.div 
                key={i} 
                whileHover={{ y: -5 }}
                style={{ minWidth: '350px', flex: '0 0 350px', background: 'rgba(25,25,25,0.8)', borderRadius: '12px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.05)', cursor: 'pointer' }}
              >
                <div style={{ height: '200px', backgroundImage: `url(${caseStudy.img})`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
                <div style={{ padding: '2rem' }}>
                  <div style={{ color: '#FF5E00', fontSize: '0.7rem', fontWeight: 600, letterSpacing: '1px', marginBottom: '0.5rem' }}>{caseStudy.industry}</div>
                  <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem', fontWeight: 700 }}><HighlightText text={caseStudy.title} /></h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.5 }}><HighlightText text={caseStudy.desc} /></p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CONSULTATION FORM */}
      <section id="consultation" className="section-padding">
        <div className="container">
          <motion.div 
            variants={staggerContainer} initial="hidden" whileInView="show" viewport={{ once: true }}
            style={{ display: 'flex', flexWrap: 'wrap', gap: '4rem', background: 'rgba(15,15,15,0.6)', borderRadius: '24px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.05)' }}
          >
            {/* Left Visual Side */}
            <div style={{ flex: '1 1 400px', position: 'relative', minHeight: '300px', backgroundImage: 'url(/images/domains/digital-infra.jpg)', backgroundSize: 'cover', backgroundPosition: 'center' }}>
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'linear-gradient(to right, rgba(10,10,10,0.8), rgba(10,10,10,0.2))' }} />
              <div style={{ position: 'absolute', bottom: '3rem', left: '3rem', right: '3rem' }}>
                <h2 className="heading-md" style={{ marginBottom: '1rem' }}>ENTERPRISE DEPLOYMENT</h2>
                <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>Partner with our engineering teams to architect and deploy VAIOMS technology in your enterprise environment.</p>
              </div>
            </div>

            {/* Right Form Side */}
            <div style={{ flex: '1 1 400px', padding: '4rem 3rem' }}>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '2rem', fontWeight: 700, fontFamily: 'Space Grotesk' }}>REQUEST CONSULTATION</h3>
              <form onSubmit={e => e.preventDefault()} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div style={{ display: 'flex', gap: '1.5rem' }}>
                  <div style={{ flex: 1 }}>
                    <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.5rem' }}>FULL NAME</label>
                    <input type="text" className="form-input" placeholder="Enter your name" />
                  </div>
                  <div style={{ flex: 1 }}>
                    <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.5rem' }}>WORK EMAIL</label>
                    <input type="email" className="form-input" placeholder="name@company.com" />
                  </div>
                </div>
                
                <div style={{ display: 'flex', gap: '1.5rem' }}>
                  <div style={{ flex: 1 }}>
                    <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.5rem' }}>COMPANY</label>
                    <input type="text" className="form-input" placeholder="Enterprise name" />
                  </div>
                  <div style={{ flex: 1 }}>
                    <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.5rem' }}>TECHNOLOGY INTEREST</label>
                    <select className="form-input" style={{ appearance: 'none' }}>
                      <option value="AI Solutions">AI Solutions</option>
                      <option>Telecom Infrastructure</option>
                      <option>Quantum Systems</option>
                      <option>Security Architectures</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.5rem' }}>PROJECT DETAILS</label>
                  <textarea rows={4} className="form-input" placeholder="Tell us about your technical requirements..." style={{ resize: 'vertical' }} />
                </div>

                <div style={{ marginTop: '1rem' }}>
                  <button className="btn-cyan-solid" style={{ width: '100%' }}>
                    SUBMIT INQUIRY <ArrowRight size={18} style={{ marginLeft: '8px' }} />
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
        </div>
      </section>

    </Layout>
  );
};

// ==========================================
// CONTACT PAGE
// ==========================================
const Contact = () => {
  return (
    <Layout>
      <div style={{ position: 'relative', overflow: 'hidden' }}>
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: 'url(/images/vaioms_parallax_company.png)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            opacity: 0.18,
            pointerEvents: 'none',
            zIndex: 0,
          }}
        />
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            background: 'radial-gradient(circle at 50% 20%, rgba(10,12,18,0.6) 0%, rgba(10,10,10,0.96) 75%)',
            pointerEvents: 'none',
            zIndex: 0,
          }}
        />
        <div className="container" style={{ paddingTop: '9.5rem', paddingBottom: '6rem', position: 'relative', zIndex: 1 }}>
        <PageHeader 
          titleLine1="LET'S BUILD"
          titleLine2="TOGETHER"
          titleColorClass="glow-text-cyan"
          subtext="Ready to transform your enterprise with cutting-edge technology? Get in touch."
        />

        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          style={{ display: 'flex', flexWrap: 'wrap', gap: '4rem', maxWidth: '1000px', margin: '4rem auto 0' }}
        >
          
          {/* Left Form */}
          <motion.div variants={fadeUpVariant} className="dark-card" style={{ flex: '1 1 500px', padding: '3rem' }}>
            <form onSubmit={e => e.preventDefault()} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div style={{ display: 'flex', gap: '1.5rem' }}>
                <div style={{ flex: 1 }}>
                  <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.5rem' }}>NAME</label>
                  <input type="text" className="form-input" placeholder="Your name" />
                </div>
                <div style={{ flex: 1 }}>
                  <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.5rem' }}>EMAIL</label>
                  <input type="email" className="form-input" placeholder="your@email.com" />
                </div>
              </div>
              
              <div>
                <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.5rem' }}>COMPANY</label>
                <input type="text" className="form-input" placeholder="Company name" />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.5rem' }}>MESSAGE</label>
                <textarea rows={5} className="form-input" placeholder="Tell us about your project..." style={{ resize: 'vertical' }} />
              </div>

              <div style={{ marginTop: '1rem' }}>
                <button className="btn-cyan-solid">
                  <Send size={18} /> SEND MESSAGE
                </button>
              </div>
            </form>
          </motion.div>

          {/* Right Info Cards */}
          <motion.div variants={staggerContainer} style={{ flex: '1 1 300px', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <motion.div variants={fadeUpVariant} className="dark-card" style={{ padding: '1.5rem 2rem', display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
              <MapPin size={24} color="#00D4FF" />
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.85rem', letterSpacing: '1px', marginBottom: '0.3rem' }}>HEADQUARTERS</div>
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>San Francisco, CA, USA</div>
              </div>
            </motion.div>

            <motion.div variants={fadeUpVariant} className="dark-card" style={{ padding: '1.5rem 2rem', display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
              <Mail size={24} color="#00FF9D" />
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.85rem', letterSpacing: '1px', marginBottom: '0.3rem' }}>EMAIL</div>
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>contact@vaioms.com</div>
              </div>
            </motion.div>

            <motion.div variants={fadeUpVariant} className="dark-card" style={{ padding: '1.5rem 2rem', display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
              <Phone size={24} color="#FF5E00" />
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.85rem', letterSpacing: '1px', marginBottom: '0.3rem' }}>PHONE</div>
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>+1 (555) 000-0000</div>
              </div>
            </motion.div>

            <motion.div variants={fadeUpVariant} className="dark-card" style={{ padding: '1.5rem 2rem', display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
              <div style={{ width: '24px' }}></div>
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.85rem', letterSpacing: '1px', marginBottom: '0.3rem' }}>OFFICE HOURS</div>
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.5 }}>Monday - Friday<br/>9:00 AM - 6:00 PM PST</div>
              </div>
            </motion.div>
          </motion.div>

        </motion.div>
      </div>
      </div>
    </Layout>
  );
};

export { AI, Telecom, Robotics, Company, Contact, Quantum, Security, Services, Solutions, Products };

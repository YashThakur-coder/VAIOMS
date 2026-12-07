import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Network, Radio, Building2, ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import HighlightText from '../HighlightText';

const fadeUpVariant = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

interface OfferingsProps {
  onSelectOffering: (offering: string) => void;
  onSelectTech: (tech: string) => void;
  selectedOffering: string;
  selectedTech: string;
}

const TrainingOfferings: React.FC<OfferingsProps> = ({
  onSelectOffering,
  onSelectTech,
  selectedOffering,
  selectedTech
}) => {
  const pillars = [
    {
      title: "Telecom",
      subtitle: "PRIMARY AUTHORITATIVE CATALOG",
      desc: "Comprehensive carrier-grade curriculum extracted directly from global wireless network specifications. Master 5G RAN, LTE/VoLTE, O-RAN fronthaul disaggregation, transport protocols, and autonomous NOC operations.",
      icon: <Network size={32} color="#00FF9D" />,
      color: "#00FF9D",
      glow: "rgba(0, 255, 157, 0.15)",
      img: "/images/telecom_network_hub.jpg",
      courseCount: "133 Courses",
      technologies: ["4G", "LTE / VoLTE", "5G NR", "6G", "O-RAN", "Cloud RAN", "OSS/BSS", "AI & Network Automation", "Private Networks", "Transport & Fiber", "Signaling & Protocols"]
    },
    {
      title: "Artificial Intelligence",
      subtitle: "ENTERPRISE AI ARCHITECTURE",
      desc: "Future-proof engineering curriculums covering foundation models, large language models (LLMs), retrieval-augmented generation (RAG), and multi-agent autonomous swarms for enterprise automation.",
      icon: <Cpu size={32} color="#00D4FF" />,
      color: "#00D4FF",
      glow: "rgba(0, 212, 255, 0.15)",
      img: "/images/domains/ai-neural.jpg",
      courseCount: "12+ Courses",
      technologies: ["Machine Learning", "Deep Learning", "Generative AI", "LLMs", "Prompt Engineering", "Computer Vision", "NLP", "AI Agents", "RAG", "Fine Tuning", "Vector Databases"]
    },
    {
      title: "Quantum Computing",
      subtitle: "POST-QUANTUM RESILIENCE",
      desc: "Prepare enterprise R&D teams for post-quantum computational disruption. Dive deep into qubit mechanics, Qiskit programming, variational algorithms, and NIST post-quantum cryptography standards.",
      icon: <Radio size={32} color="#8A2BE2" />,
      color: "#8A2BE2",
      glow: "rgba(138, 43, 226, 0.15)",
      img: "/images/domains/quantum-core.jpg",
      courseCount: "8+ Courses",
      technologies: ["Quantum Computing", "Quantum Networking", "Quantum Cryptography", "Quantum Algorithms", "Quantum Communication"]
    },
    {
      title: "Real Estate",
      subtitle: "PROPTECH & SMART BUILDINGS",
      desc: "Unify architectural BIM models with real-time IoT sensor telemetry to engineer predictive 3D digital twins. Master autonomous HVAC curtailment and municipal smart city infrastructure.",
      icon: <Building2 size={32} color="#FF007A" />,
      color: "#FF007A",
      glow: "rgba(255, 0, 122, 0.15)",
      img: "/images/domains/smart-city-realestate.jpg",
      courseCount: "6+ Courses",
      technologies: ["Smart Buildings", "Digital Twins", "IoT Buildings", "Smart Cities", "PropTech", "BIM"]
    }
  ];

  return (
    <div style={{ padding: '5rem 0', background: 'radial-gradient(circle at 50% 50%, rgba(0, 212, 255, 0.03) 0%, transparent 70%)' }}>
      
      {/* SECTION 4: TRAINING OFFERINGS (THE 4 PILLARS) */}
      <section style={{ marginBottom: '6rem' }}>
        <div className="container">
          
          <motion.div variants={fadeUpVariant} initial="hidden" whileInView="show" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '4rem', maxWidth: '800px', margin: '0 auto 4rem auto' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: '#00F5A0', fontSize: '0.85rem', fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '0.8rem' }}>
              <Sparkles size={16} /> FOUNDATIONAL PILLARS
            </div>
            <h2 className="heading-lg" style={{ fontSize: '2.6rem', marginBottom: '1.2rem' }}>
              Training Offerings
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', lineHeight: 1.7 }}>
              Organized into four authoritative technology pillars. Select an offering below to explore dedicated curriculums, enterprise learning paths, and verified certification roadmaps.
            </p>
          </motion.div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
            {pillars.map((pillar, idx) => {
              const isSelected = selectedOffering === pillar.title;
              return (
                <motion.div
                  key={pillar.title}
                  variants={fadeUpVariant}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  style={{
                    background: isSelected ? 'rgba(255,255,255,0.05)' : 'rgba(255,255,255,0.02)',
                    border: isSelected ? `2px solid ${pillar.color}` : '1px solid rgba(255,255,255,0.08)',
                    borderRadius: '24px',
                    padding: '2.5rem 2rem',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    position: 'relative',
                    overflow: 'hidden',
                    boxShadow: isSelected ? `0 0 35px ${pillar.glow}` : '0 10px 30px rgba(0,0,0,0.3)',
                    transition: 'all 0.3s ease'
                  }}
                  whileHover={{ y: -6, borderColor: pillar.color }}
                >
                  {/* Background Glow */}
                  <div style={{ position: 'absolute', top: 0, right: 0, width: '150px', height: '150px', background: `radial-gradient(circle, ${pillar.glow} 0%, transparent 70%)`, filter: 'blur(30px)', zIndex: 0 }} />

                  <div style={{ position: 'relative', zIndex: 1 }}>
                    <div style={{ margin: '-2.5rem -2rem 1.5rem -2rem', height: '130px', overflow: 'hidden', position: 'relative', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
                      <img
                        src={pillar.img}
                        alt=""
                        loading="lazy"
                        style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.72 }}
                      />
                      <div aria-hidden="true" style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(10,12,18,0.12) 0%, rgba(10,12,18,0.88) 100%)' }} />
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
                      <div style={{ width: '64px', height: '64px', borderRadius: '16px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        {pillar.icon}
                      </div>
                      <span style={{ fontSize: '0.8rem', padding: '0.3rem 0.8rem', borderRadius: '20px', background: 'rgba(255,255,255,0.06)', color: pillar.color, fontWeight: 700 }}>
                        {pillar.courseCount}
                      </span>
                    </div>

                    <div style={{ fontSize: '0.75rem', color: pillar.color, fontWeight: 700, letterSpacing: '1px', marginBottom: '0.4rem', textTransform: 'uppercase' }}>
                      {pillar.subtitle}
                    </div>
                    
                    <h3 style={{ fontSize: '1.6rem', color: '#fff', fontWeight: 800, marginBottom: '1rem' }}>
                      {pillar.title === "Artificial Intelligence" ? <HighlightText text="Artificial Intelligence" /> : pillar.title}
                    </h3>

                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.7, marginBottom: '1.5rem' }}>
                      {pillar.desc}
                    </p>
                  </div>

                  <div style={{ position: 'relative', zIndex: 1, paddingTop: '1.5rem', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                    <button
                      onClick={() => {
                        onSelectOffering(pillar.title);
                        const el = document.getElementById('search-section');
                        if (el) el.scrollIntoView({ behavior: 'smooth' });
                      }}
                      style={{
                        width: '100%',
                        padding: '1rem',
                        borderRadius: '12px',
                        background: isSelected ? pillar.color : 'rgba(255,255,255,0.04)',
                        border: isSelected ? 'none' : '1px solid rgba(255,255,255,0.15)',
                        color: isSelected ? '#000' : '#fff',
                        fontSize: '0.95rem',
                        fontWeight: 700,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '0.6rem',
                        cursor: 'pointer',
                        transition: 'all 0.2s ease',
                        boxShadow: isSelected ? `0 0 20px ${pillar.glow}` : 'none'
                      }}
                    >
                      <span>Explore {pillar.title}</span>
                      <ArrowRight size={18} />
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>
      </section>

      {/* SECTION 5: TECHNOLOGY CATEGORIES */}
      <section>
        <div className="container">
          
          <motion.div variants={fadeUpVariant} initial="hidden" whileInView="show" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2 className="heading-md" style={{ fontSize: '2.2rem', marginBottom: '0.8rem' }}>
              Technology Categories
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', maxWidth: '700px', margin: '0 auto' }}>
              Click any technology badge below to instantly filter the course catalog to specialized enterprise domains.
            </p>
          </motion.div>

          {/* Render technology grids by pillar */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
            {pillars.map((pillar) => (
              <div key={pillar.title} style={{ background: 'rgba(255,255,255,0.015)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '20px', padding: '2rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '1.5rem', borderBottom: '1px solid rgba(255,255,255,0.06)', paddingBottom: '1rem' }}>
                  <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: pillar.color }} />
                  <h3 style={{ fontSize: '1.2rem', color: '#fff', fontWeight: 700, margin: 0 }}>
                    {pillar.title === "Artificial Intelligence" ? <HighlightText text="AI" /> : pillar.title} Specialized Domains
                  </h3>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.8rem' }}>
                  {pillar.technologies.map((tech) => {
                    const isTechSelected = selectedTech === tech && (selectedOffering === pillar.title || selectedOffering === "All");
                    return (
                      <button
                        key={tech}
                        onClick={() => {
                          onSelectOffering(pillar.title);
                          onSelectTech(tech);
                          const el = document.getElementById('catalog-section');
                          if (el) el.scrollIntoView({ behavior: 'smooth' });
                        }}
                        style={{
                          padding: '0.6rem 1.2rem',
                          borderRadius: '30px',
                          background: isTechSelected ? pillar.color : 'rgba(255,255,255,0.04)',
                          border: isTechSelected ? 'none' : '1px solid rgba(255,255,255,0.12)',
                          color: isTechSelected ? '#000' : 'var(--text-secondary)',
                          fontSize: '0.85rem',
                          fontWeight: isTechSelected ? 700 : 500,
                          cursor: 'pointer',
                          transition: 'all 0.2s ease',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.4rem',
                          boxShadow: isTechSelected ? `0 0 15px ${pillar.glow}` : 'none'
                        }}
                        onMouseOver={(e) => {
                          if (!isTechSelected) {
                            e.currentTarget.style.background = 'rgba(255,255,255,0.1)';
                            e.currentTarget.style.color = '#fff';
                          }
                        }}
                        onMouseOut={(e) => {
                          if (!isTechSelected) {
                            e.currentTarget.style.background = 'rgba(255,255,255,0.04)';
                            e.currentTarget.style.color = 'var(--text-secondary)';
                          }
                        }}
                      >
                        {isTechSelected && <CheckCircle2 size={14} />}
                        <span>{tech === "AI & Network Automation" || tech === "Generative AI" || tech === "AI Agents" ? <HighlightText text={tech} /> : tech}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

    </div>
  );
};

export default TrainingOfferings;

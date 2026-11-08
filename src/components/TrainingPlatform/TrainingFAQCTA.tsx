import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { HelpCircle, ChevronDown, ChevronUp, ArrowRight, Sparkles, BookOpen, Users } from 'lucide-react';
import HighlightText from '../HighlightText';

const fadeUpVariant = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

interface FAQCTAProps {
  onBrowseClick: () => void;
  onExpertClick: () => void;
}

const TrainingFAQCTA: React.FC<FAQCTAProps> = ({ onBrowseClick, onExpertClick }) => {
  const [openFAQ, setOpenFAQ] = useState<number | null>(0);

  const faqs = [
    {
      q: "How does VAIOMS corporate team licensing and seat allocation work?",
      a: "We offer centralized enterprise licensing packages with tiered seat bundles (10, 50, 100, or 500+ seats). Corporate training managers receive dedicated admin dashboards to assign learning pathways, monitor completion KPIs, and download verification certificates for team members."
    },
    {
      q: "Can VAIOMS customize a private workshop curriculum specifically for our network architecture?",
      a: "Yes. Our principal curriculum architects can tailor course outlines, custom cloud lab environments, and proprietary case studies to match your organization's exact vendor equipment (Ericsson, Nokia, Samsung, Cisco) and deployment roadmap (5G SA, O-RAN, Private Networks)."
    },
    {
      q: "What is included in the sandboxed cloud lab environments?",
      a: "Every enrollment includes access to our 24/7 browser-based cloud labs. Learners gain direct terminal access to pre-provisioned Kubernetes clusters, Near-RT RIC simulators, Wireshark packet capture repositories, and GPU clusters for AI agent swarm execution without needing local installation."
    },
    {
      q: "Are VAIOMS certifications recognized globally across the telecommunications industry?",
      a: "Absolutely. Our certification badges are aligned with 3GPP standards, O-RAN Alliance specifications, and TM Forum best practices. Each certificate includes a verifiable blockchain digital signature that can be instantly authenticated by employers and clients worldwide."
    },
    {
      q: "What is the difference between Self-Paced On-Demand and Instructor-Led Live bootcamps?",
      a: "Self-Paced On-Demand provides 12-month access to recorded high-definition modules and cloud labs, allowing engineers to learn at their own speed. Instructor-Led Live bootcamps are structured 2 to 5-day intensive live cohorts taught by principal architects with real-time lab troubleshooting and collaborative Q&A."
    },
    {
      q: "How do we renew our digital certifications or access curriculum updates?",
      a: "VAIOMS certifications remain valid for 3 years. Active enterprise subscription holders receive automatic, lifetime access to all new course modules, emerging 3GPP Release updates (Release 18/19), and AI model upgrades at no additional cost."
    }
  ];

  return (
    <div style={{ paddingBottom: '8rem' }}>
      
      {/* SECTION 15: FREQUENTLY ASKED QUESTIONS */}
      <section style={{ marginBottom: '8rem' }}>
        <div className="container">
          
          <motion.div variants={fadeUpVariant} initial="hidden" whileInView="show" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: '#00D4FF', fontSize: '0.85rem', fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '0.8rem' }}>
              <HelpCircle size={16} /> CLEARING YOUR QUERIES
            </div>
            <h2 className="heading-lg" style={{ fontSize: '2.6rem', marginBottom: '1rem' }}>
              Frequently Asked Questions
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', maxWidth: '700px', margin: '0 auto' }}>
              Everything you need to know about enterprise licensing, custom bootcamps, and cloud lab environments.
            </p>
          </motion.div>

          <div style={{ maxWidth: '850px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {faqs.map((faq, idx) => {
              const isOpen = openFAQ === idx;
              return (
                <motion.div
                  key={idx}
                  variants={fadeUpVariant}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.05 }}
                  style={{
                    background: isOpen ? 'rgba(0, 212, 255, 0.04)' : 'rgba(255,255,255,0.02)',
                    border: isOpen ? '1px solid rgba(0, 212, 255, 0.4)' : '1px solid rgba(255,255,255,0.08)',
                    borderRadius: '20px',
                    overflow: 'hidden',
                    transition: 'all 0.3s ease'
                  }}
                >
                  <div
                    onClick={() => setOpenFAQ(isOpen ? null : idx)}
                    style={{
                      padding: '1.6rem 2rem',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      cursor: 'pointer',
                      gap: '1rem'
                    }}
                  >
                    <span style={{ fontSize: '1.15rem', color: '#fff', fontWeight: 700, lineHeight: 1.4 }}>
                      {faq.q}
                    </span>
                    <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: isOpen ? '#00D4FF' : 'rgba(255,255,255,0.06)', color: isOpen ? '#000' : '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, transition: 'all 0.2s ease' }}>
                      {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                    </div>
                  </div>

                  {isOpen && (
                    <div style={{ padding: '0 2rem 1.6rem 2rem', color: 'var(--text-secondary)', fontSize: '1.02rem', lineHeight: 1.7, borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '1rem' }}>
                      {faq.a}
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>

        </div>
      </section>

      {/* SECTION 16: CALL TO ACTION BANNER */}
      <section>
        <div className="container">
          <motion.div
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            style={{
              position: 'relative',
              borderRadius: '32px',
              padding: '4.5rem 3rem',
              background: 'linear-gradient(135deg, rgba(0, 212, 255, 0.15) 0%, rgba(138, 43, 226, 0.15) 50%, rgba(0, 245, 160, 0.1) 100%)',
              border: '1px solid rgba(0, 212, 255, 0.3)',
              textAlign: 'center',
              overflow: 'hidden',
              boxShadow: '0 25px 80px rgba(0,0,0,0.8), 0 0 60px rgba(0, 212, 255, 0.15)'
            }}
          >
            {/* Background floating elements */}
            <div style={{ position: 'absolute', top: '-100px', right: '-100px', width: '300px', height: '300px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(0,212,255,0.25) 0%, transparent 70%)', filter: 'blur(50px)', zIndex: 0 }} />
            <div style={{ position: 'absolute', bottom: '-100px', left: '-100px', width: '300px', height: '300px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(0,245,160,0.2) 0%, transparent 70%)', filter: 'blur(50px)', zIndex: 0 }} />

            <div style={{ position: 'relative', zIndex: 1, maxWidth: '800px', margin: '0 auto' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.6rem', padding: '0.5rem 1.2rem', borderRadius: '50px', background: 'rgba(0, 212, 255, 0.12)', color: '#00D4FF', fontSize: '0.85rem', fontWeight: 700, textTransform: 'uppercase', marginBottom: '1.5rem', border: '1px solid rgba(0, 212, 255, 0.3)' }}>
                <Sparkles size={16} /> ACCELERATE YOUR ENTERPRISE
              </div>

              <h2 style={{ fontSize: 'clamp(2.2rem, 5vw, 3.6rem)', color: '#fff', fontWeight: 800, marginBottom: '1.5rem', lineHeight: 1.2 }}>
                Start Your Enterprise Learning Journey Today
              </h2>

              <p style={{ color: 'var(--text-secondary)', fontSize: '1.15rem', lineHeight: 1.7, marginBottom: '2.5rem' }}>
                Equip your engineering teams with world-class skills across <HighlightText text="AI" />, Telecom, and Quantum Computing. Schedule a consultation with our principal curriculum architects or explore our on-demand catalog.
              </p>

              <div style={{ display: 'flex', justifyContent: 'center', gap: '1.2rem', flexWrap: 'wrap' }}>
                <button
                  onClick={onBrowseClick}
                  className="btn-cyan-solid"
                  style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', padding: '1.1rem 2.5rem', fontSize: '1.05rem', fontWeight: 700, borderRadius: '14px', boxShadow: '0 0 35px rgba(0, 212, 255, 0.5)', cursor: 'pointer' }}
                >
                  <BookOpen size={20} />
                  <span>Browse Course Catalog</span>
                  <ArrowRight size={18} />
                </button>

                <button
                  onClick={onExpertClick}
                  style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', padding: '1.1rem 2.5rem', fontSize: '1.05rem', fontWeight: 700, borderRadius: '14px', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.25)', color: '#fff', cursor: 'pointer', transition: 'all 0.2s ease' }}
                  onMouseOver={(e) => (e.currentTarget.style.background = 'rgba(255,255,255,0.12)')}
                  onMouseOut={(e) => (e.currentTarget.style.background = 'rgba(255,255,255,0.06)')}
                >
                  <Users size={20} />
                  <span>Request Enterprise Demo</span>
                </button>
              </div>

              <div style={{ marginTop: '2.5rem', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                No credit card required to browse • Custom corporate seat pricing available
              </div>
            </div>

          </motion.div>
        </div>
      </section>

    </div>
  );
};

export default TrainingFAQCTA;

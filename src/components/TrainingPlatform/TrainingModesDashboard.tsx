import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Monitor, Users, Briefcase, Award, Clock, Globe, Shield, 
  CheckCircle2, Sparkles, LayoutDashboard, Bookmark, 
  BarChart3, Calendar, Zap, Laptop, Building
} from 'lucide-react';
import HighlightText from '../HighlightText';

const fadeUpVariant = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const TrainingModesDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'progress' | 'bookmarks' | 'schedule'>('progress');

  const modes = [
    { title: "Self-Paced On-Demand", desc: "24/7 access to recorded high-definition lectures, cloud lab testbeds, and interactive protocol analyzers.", icon: <Monitor size={28} color="#00D4FF" />, color: "#00D4FF" },
    { title: "Instructor-Led Live", desc: "Interactive virtual classroom sessions led by principal carrier architects with real-time Q&A.", icon: <Users size={28} color="#00F5A0" />, color: "#00F5A0" },
    { title: "Enterprise Workshop", desc: "Customized 3-5 day private engineering workshops tailored specifically to your company's network roadmap.", icon: <Briefcase size={28} color="#FFD700" />, color: "#FFD700" },
    { title: "Corporate Bootcamp", desc: "Intensive, immersive upskilling programs designed to rapidly certify engineering swarms in new tech.", icon: <Zap size={28} color="#8A2BE2" />, color: "#8A2BE2" },
    { title: "Virtual Classroom", desc: "Cloud-native collaborative learning environments featuring live breakout labs and terminal sharing.", icon: <Laptop size={28} color="#FF007A" />, color: "#FF007A" },
    { title: "On-Site Training", desc: "Our principal trainers travel directly to your headquarters or regional NOC for classified hands-on training.", icon: <Building size={28} color="#00D4FF" />, color: "#00D4FF" }
  ];

  const benefits = [
    { title: "Carrier-Grade Instructors", desc: "Taught by principal architects with 20+ years deploying global 5G networks and enterprise AI systems.", icon: <Users size={22} color="#00D4FF" /> },
    { title: "Sandboxed Cloud Labs", desc: "Instant access to pre-configured Kubernetes clusters, RIC emulators, and RF propagation tools.", icon: <Laptop size={22} color="#00F5A0" /> },
    { title: "Enterprise Ready", desc: "Curriculums aligned directly with 3GPP, O-RAN Alliance, and NIST corporate security guidelines.", icon: <Shield size={22} color="#FFD700" /> },
    { title: "Verified Credentials", desc: "Digital badges and certificates verified on the blockchain for seamless professional verification.", icon: <Award size={22} color="#8A2BE2" /> },
    { title: "Flexible Delivery", desc: "Switch seamlessly between on-demand self-paced learning and live instructor-led sessions.", icon: <Clock size={22} color="#FF007A" /> },
    { title: "Corporate Seat Licensing", desc: "Simplified centralized billing, team progress tracking, and assigned learning pathways.", icon: <Briefcase size={22} color="#00D4FF" /> },
    { title: "Continuous Curriculum Updates", desc: "Course material is continuously updated to reflect emerging 6G standards and AI model releases.", icon: <Sparkles size={22} color="#00F5A0" /> },
    { title: "Practical Operational Knowledge", desc: "Focuses on real-world troubleshooting, fault isolation, and KPI optimization rather than dry theory.", icon: <CheckCircle2 size={22} color="#FFD700" /> },
    { title: "Dedicated 24/7 Support", desc: "Direct access to lab mentors and technical support engineers to resolve configuration issues.", icon: <Globe size={22} color="#8A2BE2" /> }
  ];

  return (
    <div style={{ padding: '6rem 0' }}>
      
      {/* SECTION 12: TRAINING MODES */}
      <section style={{ marginBottom: '8rem' }}>
        <div className="container">
          
          <motion.div variants={fadeUpVariant} initial="hidden" whileInView="show" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: '#00D4FF', fontSize: '0.85rem', fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '0.8rem' }}>
              <Clock size={16} /> FLEXIBLE LEARNING MODELS
            </div>
            <h2 className="heading-lg" style={{ fontSize: '2.6rem', marginBottom: '1rem' }}>
              Training Delivery Modes
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', maxWidth: '700px', margin: '0 auto' }}>
              Choose the delivery format that best fits your team's operational schedule and learning style.
            </p>
          </motion.div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}>
            {modes.map((mode, idx) => (
              <motion.div
                key={mode.title}
                variants={fadeUpVariant}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08 }}
                style={{
                  background: 'rgba(255,255,255,0.02)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: '24px',
                  padding: '2.2rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '1rem',
                  transition: 'all 0.3s ease'
                }}
                whileHover={{ y: -6, borderColor: mode.color, boxShadow: `0 10px 30px rgba(0,0,0,0.5), 0 0 25px ${mode.color}20` }}
              >
                <div style={{ width: '56px', height: '56px', borderRadius: '16px', background: 'rgba(255,255,255,0.04)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid rgba(255,255,255,0.1)' }}>
                  {mode.icon}
                </div>
                <h3 style={{ fontSize: '1.4rem', color: '#fff', fontWeight: 700, margin: 0 }}>{mode.title}</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.6, margin: 0 }}>
                  {mode.desc}
                </p>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* SECTION 13: ENTERPRISE DASHBOARD DEMO */}
      <section style={{ marginBottom: '8rem' }}>
        <div className="container">
          
          <motion.div variants={fadeUpVariant} initial="hidden" whileInView="show" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: '#00F5A0', fontSize: '0.85rem', fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '0.8rem' }}>
              <LayoutDashboard size={16} /> INTERACTIVE LEARNER EXPERIENCE
            </div>
            <h2 className="heading-lg" style={{ fontSize: '2.6rem', marginBottom: '1rem' }}>
              Enterprise Learning Dashboard
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', maxWidth: '750px', margin: '0 auto' }}>
              Experience the clean, intuitive corporate dashboard provided to every student and team manager to track course completion, lab hours, and certified competencies.
            </p>
          </motion.div>

          {/* Dashboard Container */}
          <div style={{ background: 'rgba(11, 14, 22, 0.95)', border: '1px solid rgba(0, 212, 255, 0.3)', borderRadius: '28px', padding: '2.5rem', boxShadow: '0 25px 80px rgba(0,0,0,0.7), 0 0 40px rgba(0, 212, 255, 0.1)' }}>
            
            {/* Top Bar */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem', borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'linear-gradient(135deg, #00D4FF, #00F5A0)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, color: '#000', fontSize: '1.2rem' }}>
                  MV
                </div>
                <div>
                  <div style={{ color: '#fff', fontWeight: 700, fontSize: '1.1rem' }}>Marcus Vance • Senior 5G RAN Engineer</div>
                  <div style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Global Telecom Enterprise Swarm • Seat ID: #VAI-88219</div>
                </div>
              </div>

              {/* Quick stats in header */}
              <div style={{ display: 'flex', gap: '2rem' }}>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#00F5A0' }}>42.5 Hrs</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Lab Time Logged</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#00D4FF' }}>3 Badges</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Active Certifications</div>
                </div>
              </div>
            </div>

            {/* Dashboard Tabs */}
            <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', borderBottom: '1px solid rgba(255,255,255,0.06)', paddingBottom: '1rem' }}>
              {[
                { id: 'progress', label: 'Active Learning Progress', icon: <BarChart3 size={18} /> },
                { id: 'bookmarks', label: 'Saved Courses & Bookmarks', icon: <Bookmark size={18} /> },
                { id: 'schedule', label: 'Upcoming Live Workshops', icon: <Calendar size={18} /> }
              ].map((tab) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      padding: '0.7rem 1.4rem',
                      borderRadius: '12px',
                      background: active ? 'rgba(0, 212, 255, 0.15)' : 'transparent',
                      color: active ? '#00D4FF' : 'var(--text-secondary)',
                      fontSize: '0.9rem',
                      fontWeight: active ? 700 : 500,
                      border: active ? '1px solid rgba(0, 212, 255, 0.4)' : 'none',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease'
                    }}
                  >
                    {tab.icon}
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Tab 1: Progress */}
            {activeTab === 'progress' && (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem' }}>
                <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '20px', padding: '1.8rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.8rem' }}>
                    <span style={{ fontSize: '0.75rem', color: '#00D4FF', fontWeight: 700 }}>5G NR DOMAIN</span>
                    <span style={{ fontSize: '0.85rem', color: '#00F5A0', fontWeight: 700 }}>75% Completed</span>
                  </div>
                  <h4 style={{ fontSize: '1.2rem', color: '#fff', fontWeight: 700, marginBottom: '1rem' }}>Welcome to MIMO and Beamforming in 5G</h4>
                  <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.1)', borderRadius: '4px', overflow: 'hidden', marginBottom: '1.2rem' }}>
                    <div style={{ width: '75%', height: '100%', background: 'linear-gradient(90deg, #00D4FF, #00F5A0)' }} />
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                    <span>Next: Module 4 • Hybrid Beamforming</span>
                    <span style={{ color: '#00D4FF', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.3rem', cursor: 'pointer' }}>Resume Lab &rarr;</span>
                  </div>
                </div>

                <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '20px', padding: '1.8rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.8rem' }}>
                    <span style={{ fontSize: '0.75rem', color: '#8A2BE2', fontWeight: 700 }}>ENTERPRISE <HighlightText text="AI" /></span>
                    <span style={{ fontSize: '0.85rem', color: '#FFD700', fontWeight: 700 }}>40% Completed</span>
                  </div>
                  <h4 style={{ fontSize: '1.2rem', color: '#fff', fontWeight: 700, marginBottom: '1rem' }}>Enterprise Generative <HighlightText text="AI" /> &amp; LLMs</h4>
                  <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.1)', borderRadius: '4px', overflow: 'hidden', marginBottom: '1.2rem' }}>
                    <div style={{ width: '40%', height: '100%', background: 'linear-gradient(90deg, #8A2BE2, #FF007A)' }} />
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                    <span>Next: Module 2 • Vector DB Re-ranking</span>
                    <span style={{ color: '#8A2BE2', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.3rem', cursor: 'pointer' }}>Resume Lab &rarr;</span>
                  </div>
                </div>
              </div>
            )}

            {/* Tab 2: Bookmarks */}
            {activeTab === 'bookmarks' && (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
                <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '20px', padding: '1.5rem' }}>
                  <span style={{ fontSize: '0.75rem', color: '#00F5A0', fontWeight: 700 }}>O-RAN SPECIALIZATION</span>
                  <h4 style={{ fontSize: '1.1rem', color: '#fff', fontWeight: 700, margin: '0.5rem 0' }}>O-RAN Fronthaul Disaggregation &amp; Split 7-2x</h4>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1rem', fontSize: '0.85rem', color: '#00D4FF', fontWeight: 600 }}>
                    <span>2 Days (16 Hrs)</span>
                    <span>Enroll Now &rarr;</span>
                  </div>
                </div>

                <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '20px', padding: '1.5rem' }}>
                  <span style={{ fontSize: '0.75rem', color: '#FF007A', fontWeight: 700 }}>QUANTUM COMPUTING</span>
                  <h4 style={{ fontSize: '1.1rem', color: '#fff', fontWeight: 700, margin: '0.5rem 0' }}>Post-Quantum Cryptography &amp; QKD Links</h4>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1rem', fontSize: '0.85rem', color: '#00D4FF', fontWeight: 600 }}>
                    <span>1 Day (8 Hrs)</span>
                    <span>Enroll Now &rarr;</span>
                  </div>
                </div>
              </div>
            )}

            {/* Tab 3: Schedule */}
            {activeTab === 'schedule' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ background: 'rgba(0, 245, 160, 0.05)', border: '1px solid rgba(0, 245, 160, 0.2)', borderRadius: '16px', padding: '1.2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
                  <div>
                    <div style={{ fontSize: '0.75rem', color: '#00F5A0', fontWeight: 700 }}>LIVE BOOTCAMP SESSION</div>
                    <div style={{ fontSize: '1.1rem', color: '#fff', fontWeight: 700 }}>5G Core Standalone (SA) Signaling &amp; Slicing Workshop</div>
                    <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Instructor: Dr. Alexander Vance • Thursday, 2:00 PM EST</div>
                  </div>
                  <button className="btn-cyan-solid" style={{ padding: '0.6rem 1.2rem', fontSize: '0.85rem', fontWeight: 700, borderRadius: '10px' }}>Join Session Link</button>
                </div>
              </div>
            )}

          </div>

        </div>
      </section>

      {/* SECTION 14: ENTERPRISE BENEFITS */}
      <section>
        <div className="container">
          
          <motion.div variants={fadeUpVariant} initial="hidden" whileInView="show" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: '#00F5A0', fontSize: '0.85rem', fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '0.8rem' }}>
              <Award size={16} /> THE VAIOMS ACADEMY ADVANTAGE
            </div>
            <h2 className="heading-lg" style={{ fontSize: '2.6rem', marginBottom: '1rem' }}>
              Why Enterprises Choose VAIOMS
</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', maxWidth: '700px', margin: '0 auto' }}>
              We don't teach generic introductory slides. Our curriculums are engineered directly from global deployment standards and active carrier network operations.
            </p>
          </motion.div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}>
            {benefits.map((ben, idx) => (
              <motion.div
                key={ben.title}
                variants={fadeUpVariant}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                style={{
                  background: 'rgba(255,255,255,0.02)',
                  border: '1px solid rgba(255,255,255,0.06)',
                  borderRadius: '20px',
                  padding: '2rem',
                  display: 'flex',
                  gap: '1.2rem',
                  alignItems: 'flex-start',
                  transition: 'all 0.3s ease'
                }}
                whileHover={{ y: -5, background: 'rgba(255,255,255,0.04)', borderColor: 'rgba(0, 212, 255, 0.3)' }}
              >
                <div style={{ width: '48px', height: '48px', borderRadius: '14px', background: 'rgba(255,255,255,0.04)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, border: '1px solid rgba(255,255,255,0.1)' }}>
                  {ben.icon}
                </div>
                <div>
                  <h3 style={{ fontSize: '1.2rem', color: '#fff', fontWeight: 700, marginBottom: '0.5rem' }}>{ben.title}</h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: 1.6, margin: 0 }}>
                    {ben.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

    </div>
  );
};

export default TrainingModesDashboard;

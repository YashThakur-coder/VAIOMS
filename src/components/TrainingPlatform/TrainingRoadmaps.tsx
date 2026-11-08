import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  GraduationCap, Award, Layers, ArrowRight, 
  Shield, Cpu, Network, Radio, Target
} from 'lucide-react';
import HighlightText from '../HighlightText';

const fadeUpVariant = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const TrainingRoadmaps: React.FC<{ onFilterDifficulty?: (val: string) => void }> = ({ onFilterDifficulty }) => {
  const [selectedPath, setSelectedPath] = useState<'ai' | '5g' | 'quantum'>('5g');

  const levels = [
    { title: "Foundation", hours: "4 Hours", desc: "Introductory overviews designed for non-technical managers, executives, and new entrants.", color: "#00D4FF" },
    { title: "Essentials", hours: "6 Hours", desc: "Core technical concepts and foundational terminology for engineers and network planners.", color: "#00F5A0" },
    { title: "Practitioner", hours: "1 Day (8 Hrs)", desc: "In-depth operational signaling, architectural design, and deployment workflows.", color: "#FFD700" },
    { title: "Professional", hours: "2 Days (16 Hrs)", desc: "Advanced optimization, slicing, virtualization, and complex system troubleshooting.", color: "#8A2BE2" },
    { title: "Expert", hours: "3 Days (24 Hrs)", desc: "Mastering enterprise design, cloud-native orchestration, and end-to-end assurance.", color: "#FF007A" },
    { title: "Workshop", hours: "Custom Bootcamp", desc: "Live, hands-on enterprise lab sessions tailored specifically for corporate engineering teams.", color: "#00D4FF" }
  ];

  const careerPaths = {
    "5g": {
      title: "5G & O-RAN Chief Wireless Architect",
      subtitle: "TELECOM CARRIER ROADMAP",
      desc: "Progress from fundamental cellular concepts to designing and optimizing cloud-native, open-ran 5G Standalone networks.",
      steps: [
        { level: "01. Foundation", course: "RF and Radio Network Fundamentals", time: "4 Hrs", skills: ["RF Spectrum", "Propagation", "Antennas"] },
        { level: "02. Essentials", course: "LTE and VoLTE Core Signaling", time: "6 Hrs", skills: ["EPC Architecture", "VoLTE SIP", "Call Flows"] },
        { level: "03. Practitioner", course: "5G NR Air Interface & Beamforming", time: "8 Hrs", skills: ["Massive MIMO", "Numerology", "Frame Structure"] },
        { level: "04. Professional", course: "O-RAN & Cloud RAN Disaggregation", time: "16 Hrs", skills: ["Split 7-2x", "RIC Orchestration", "xApps/rApps"] },
        { level: "05. Master Tier", course: "End-to-End 5G Network Slicing & AI Assurance", time: "24 Hrs", skills: ["Zero-Touch Automation", "AIOps Healing", "Slicing SLAs"] }
      ]
    },
    "ai": {
      title: "Enterprise Generative AI & Systems Architect",
      subtitle: "ARTIFICIAL INTELLIGENCE ROADMAP",
      desc: "Master the deployment of enterprise LLMs, hybrid RAG vector search, and autonomous multi-agent coding and debugging swarms.",
      steps: [
        { level: "01. Foundation", course: "AI & Neural Network Fundamentals", time: "4 Hrs", skills: ["Deep Learning", "Transformers", "Tokenization"] },
        { level: "02. Essentials", course: "Prompt Engineering & Model Evaluation", time: "6 Hrs", skills: ["Chain-of-Thought", "RLHF", "Benchmarking"] },
        { level: "03. Practitioner", course: "Hybrid RAG & Vector Database Engineering", time: "8 Hrs", skills: ["Pinecone", "Re-ranking", "Hybrid Search"] },
        { level: "04. Professional", course: "Parameter-Efficient Fine-Tuning (PEFT/LoRA)", time: "16 Hrs", skills: ["QLoRA", "Llama-3 Tuning", "Quantization"] },
        { level: "05. Master Tier", course: "Autonomous Multi-Agent Swarm Orchestration", time: "24 Hrs", skills: ["MCP Server", "ReAct Swarms", "LangGraph"] }
      ]
    },
    "quantum": {
      title: "Post-Quantum Cryptography & Algorithm Lead",
      subtitle: "QUANTUM COMPUTING ROADMAP",
      desc: "Prepare corporate telecommunications and data infrastructure for post-quantum computational security and algorithm development.",
      steps: [
        { level: "01. Foundation", course: "Quantum Mechanics for Developers", time: "4 Hrs", skills: ["Qubit Superposition", "Bloch Sphere", "Entanglement"] },
        { level: "02. Essentials", course: "Qiskit Quantum Circuit Programming", time: "6 Hrs", skills: ["Quantum Gates", "IBM Q Composer", "Teleportation"] },
        { level: "03. Practitioner", course: "Variational Quantum Algorithms (VQE/QAOA)", time: "8 Hrs", skills: ["NISQ Optimization", "Error Mitigation", "Chemistry"] },
        { level: "04. Professional", course: "NIST Post-Quantum Cryptography (PQC)", time: "16 Hrs", skills: ["CRYSTALS-Kyber", "Lattice Crypto", "Hybrid SSL"] },
        { level: "05. Master Tier", course: "Optical Quantum Key Distribution (QKD) Links", time: "24 Hrs", skills: ["BB84 Protocol", "Fiber QKD", "Satellite Links"] }
      ]
    }
  };

  const certifications = [
    { title: "VAIOMS Certified 5G RF Specialist", tier: "Practitioner Tier", desc: "Validates expertise in 5G NR propagation, Massive MIMO antenna configuration, and beam management.", icon: <Network size={28} color="#00FF9D" />, color: "#00FF9D" },
    { title: "VAIOMS Certified O-RAN Architect", tier: "Professional Tier", desc: "Proves mastery in open fronthaul interfaces, Near-RT RIC orchestration, and cloud-native vDU/vCU deployment.", icon: <Shield size={28} color="#00D4FF" />, color: "#00D4FF" },
    { title: "VAIOMS Certified Generative AI Master", tier: "Expert Tier", desc: "Demonstrates advanced proficiency in LLM fine-tuning, vector database RAG pipelines, and autonomous agent swarms.", icon: <Cpu size={28} color="#8A2BE2" />, color: "#8A2BE2" },
    { title: "VAIOMS Certified PropTech Engineer", tier: "Practitioner Tier", desc: "Certifies skills in building 3D digital twins, IoT building automation, and AI energy curtailment.", icon: <Target size={28} color="#FF007A" />, color: "#FF007A" }
  ];

  const currentRoadmap = careerPaths[selectedPath];

  return (
    <div style={{ padding: '6rem 0', background: 'radial-gradient(circle at 30% 70%, rgba(138, 43, 226, 0.05) 0%, transparent 70%)' }}>
      
      {/* SECTION 8: LEARNING LEVELS */}
      <section style={{ marginBottom: '8rem' }}>
        <div className="container">
          
          <motion.div variants={fadeUpVariant} initial="hidden" whileInView="show" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: '#00D4FF', fontSize: '0.85rem', fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '0.8rem' }}>
              <Layers size={16} /> STRUCTURED LEARNING ARCHITECTURE
            </div>
            <h2 className="heading-lg" style={{ fontSize: '2.6rem', marginBottom: '1rem' }}>
              Learning Levels
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', maxWidth: '750px', margin: '0 auto' }}>
              Our curriculum is structured into six distinct competency tiers, allowing enterprises and engineers to scale their training from introductory overviews to hands-on master bootcamps.
            </p>
          </motion.div>

          {/* Pipeline Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1.5rem' }}>
            {levels.map((lvl, idx) => (
              <motion.div
                key={lvl.title}
                variants={fadeUpVariant}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08 }}
                onClick={() => {
                  if (onFilterDifficulty) {
                    onFilterDifficulty(lvl.title === "Workshop" ? "Expert" : lvl.title);
                    const el = document.getElementById('catalog-section');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                style={{
                  background: 'rgba(255,255,255,0.02)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: '20px',
                  padding: '1.8rem 1.4rem',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  position: 'relative',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  borderTop: `4px solid ${lvl.color}`
                }}
                whileHover={{ y: -6, background: 'rgba(255,255,255,0.05)', boxShadow: `0 10px 30px rgba(0,0,0,0.5), 0 0 20px ${lvl.color}30` }}
              >
                <div>
                  <div style={{ fontSize: '0.75rem', color: lvl.color, fontWeight: 800, marginBottom: '0.5rem' }}>TIER 0{idx+1}</div>
                  <h3 style={{ fontSize: '1.3rem', color: '#fff', fontWeight: 800, marginBottom: '0.5rem' }}>{lvl.title}</h3>
                  <div style={{ fontSize: '0.8rem', color: '#ccc', fontWeight: 600, marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                    <span style={{ padding: '0.2rem 0.6rem', borderRadius: '6px', background: 'rgba(255,255,255,0.06)' }}>{lvl.hours}</span>
                  </div>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', lineHeight: 1.6, margin: 0 }}>
                    {lvl.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* SECTION 9: LEARNING PATHS (CAREER ROADMAPS) */}
      <section style={{ marginBottom: '8rem' }}>
        <div className="container">
          
          <motion.div variants={fadeUpVariant} initial="hidden" whileInView="show" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: '#00F5A0', fontSize: '0.85rem', fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '0.8rem' }}>
              <GraduationCap size={16} /> ENTERPRISE CAREER ROADMAPS
            </div>
            <h2 className="heading-lg" style={{ fontSize: '2.6rem', margin: '0 0 1rem 0' }}>
              Learning Paths
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', maxWidth: '700px', margin: '0 auto 2.5rem auto' }}>
              Follow verified sequential roadmaps designed to transform engineers into certified domain architects.
            </p>

            {/* Roadmap Selectors */}
            <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
              {[
                { id: '5g', label: '5G & O-RAN Architect', icon: <Network size={18} /> },
                { id: 'ai', label: 'Enterprise AI & LLM Master', icon: <Cpu size={18} /> },
                { id: 'quantum', label: 'Post-Quantum Crypto Lead', icon: <Radio size={18} /> }
              ].map((tab) => {
                const active = selectedPath === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setSelectedPath(tab.id as any)}
                    style={{
                      padding: '0.9rem 1.8rem',
                      borderRadius: '16px',
                      background: active ? 'linear-gradient(90deg, #00D4FF, #00F5A0)' : 'rgba(255,255,255,0.03)',
                      border: active ? 'none' : '1px solid rgba(255,255,255,0.15)',
                      color: active ? '#000' : '#fff',
                      fontSize: '0.95rem',
                      fontWeight: 700,
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.6rem',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease',
                      boxShadow: active ? '0 0 25px rgba(0, 212, 255, 0.4)' : 'none'
                    }}
                  >
                    {tab.icon}
                    <span>{tab.id === 'ai' ? <HighlightText text={tab.label} /> : tab.label}</span>
                  </button>
                );
              })}
            </div>
          </motion.div>

          {/* Active Roadmap Display */}
          <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(0, 212, 255, 0.25)', borderRadius: '28px', padding: '3rem', backdropFilter: 'blur(16px)', boxShadow: '0 20px 60px rgba(0,0,0,0.6)' }}>
            <div style={{ marginBottom: '2.5rem', borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: '1.5rem' }}>
              <div style={{ fontSize: '0.8rem', color: '#00D4FF', fontWeight: 700, letterSpacing: '1px', marginBottom: '0.4rem', textTransform: 'uppercase' }}>
                {currentRoadmap.subtitle}
              </div>
              <h3 style={{ fontSize: '2rem', color: '#fff', fontWeight: 800, marginBottom: '0.8rem' }}>
                {currentRoadmap.title.includes("AI") ? <HighlightText text={currentRoadmap.title} /> : currentRoadmap.title}
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', margin: 0, maxWidth: '800px', lineHeight: 1.6 }}>
                {currentRoadmap.desc}
              </p>
            </div>

            {/* Stepper Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', position: 'relative' }}>
              {currentRoadmap.steps.map((step, idx) => (
                <div 
                  key={idx}
                  style={{ background: 'rgba(0,0,0,0.4)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '20px', padding: '1.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', position: 'relative' }}
                >
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.8rem' }}>
                      <span style={{ fontSize: '0.75rem', color: '#00F5A0', fontWeight: 800 }}>{step.level}</span>
                      <span style={{ fontSize: '0.75rem', color: '#ccc', padding: '0.2rem 0.5rem', background: 'rgba(255,255,255,0.06)', borderRadius: '6px' }}>{step.time}</span>
                    </div>

                    <h4 style={{ fontSize: '1.1rem', color: '#fff', fontWeight: 700, marginBottom: '1rem', lineHeight: 1.4 }}>
                      {step.course.includes("AI") ? <HighlightText text={step.course} /> : step.course}
                    </h4>
                  </div>

                  <div style={{ paddingTop: '1rem', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '0.5rem', fontWeight: 600 }}>KEY SKILLS ACQUIRED:</div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                      {step.skills.map((sk, i) => (
                        <span key={i} style={{ fontSize: '0.72rem', padding: '0.2rem 0.5rem', borderRadius: '4px', background: 'rgba(0, 212, 255, 0.1)', color: '#00D4FF', fontWeight: 600 }}>
                          {sk}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* SECTION 10: CERTIFICATIONS */}
      <section>
        <div className="container">
          
          <motion.div variants={fadeUpVariant} initial="hidden" whileInView="show" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: '#FFD700', fontSize: '0.85rem', fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '0.8rem' }}>
              <Award size={16} /> GLOBAL INDUSTRY RECOGNITION
            </div>
            <h2 className="heading-lg" style={{ fontSize: '2.6rem', marginBottom: '1rem' }}>
              Certifications &amp; Credentials
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', maxWidth: '700px', margin: '0 auto' }}>
              Earn digital certification badges verified on the blockchain. Proves hands-on competence in deploying carrier-grade wireless networks and enterprise AI systems.
            </p>
          </motion.div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '2rem' }}>
            {certifications.map((cert, idx) => (
              <motion.div
                key={cert.title}
                variants={fadeUpVariant}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                style={{
                  background: 'rgba(255,255,255,0.02)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: '24px',
                  padding: '2rem',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  position: 'relative',
                  overflow: 'hidden',
                  boxShadow: '0 10px 30px rgba(0,0,0,0.4)',
                  transition: 'all 0.3s ease'
                }}
                whileHover={{ y: -6, borderColor: cert.color, boxShadow: `0 0 30px ${cert.color}25` }}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                    <div style={{ width: '56px', height: '56px', borderRadius: '16px', background: `${cert.color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', border: `1px solid ${cert.color}40` }}>
                      {cert.icon}
                    </div>
                    <span style={{ fontSize: '0.75rem', padding: '0.3rem 0.8rem', borderRadius: '20px', background: 'rgba(255,255,255,0.06)', color: cert.color, fontWeight: 700 }}>
                      {cert.tier}
                    </span>
                  </div>

                  <h3 style={{ fontSize: '1.3rem', color: '#fff', fontWeight: 800, marginBottom: '0.8rem', lineHeight: 1.4 }}>
                    {cert.title.includes("AI") ? <HighlightText text={cert.title} /> : cert.title}
                  </h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.6, marginBottom: '1.5rem' }}>
                    {cert.desc}
                  </p>
                </div>

                <div style={{ paddingTop: '1.2rem', borderTop: '1px solid rgba(255,255,255,0.06)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.85rem', color: '#fff', fontWeight: 600 }}>Verify Syllabus</span>
                  <ArrowRight size={16} color={cert.color} />
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

    </div>
  );
};

export default TrainingRoadmaps;

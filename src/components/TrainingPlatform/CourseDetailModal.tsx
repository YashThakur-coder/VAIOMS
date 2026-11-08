import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  X, Clock, Award, BookOpen, Star, Users, CheckCircle2, 
  Download, Play, Shield, Zap, ChevronDown, ChevronUp, UserCheck, Briefcase
} from 'lucide-react';
import HighlightText from '../HighlightText';

interface Course {
  id: string;
  offering: string;
  category: string;
  technology: string;
  title: string;
  shortDescription: string;
  overview: string;
  duration: string;
  difficulty: string;
  mode: string;
  certification: string;
  rating: number;
  students: number;
  objectives: string[];
  audience: string[];
  prerequisites: string[];
  modules: any[];
  handsOnLabs: string[];
  toolsCovered: string[];
  businessOutcomes: string[];
  instructor: any;
}

interface DetailProps {
  course: Course | null;
  onClose: () => void;
  onEnroll: (course: Course) => void;
  onSelectRelated: (courseId: string) => void;
  allCourses: Course[];
}

const CourseDetailModal: React.FC<DetailProps> = ({
  course,
  onClose,
  onEnroll,
  onSelectRelated,
  allCourses
}) => {
  const [openModules, setOpenModules] = useState<{ [key: number]: boolean }>({ 0: true, 1: true });

  if (!course) return null;

  const toggleModule = (idx: number) => {
    setOpenModules(prev => ({ ...prev, [idx]: !prev[idx] }));
  };

  const relatedCourses = allCourses
    .filter(c => c.id !== course.id && (c.technology === course.technology || c.offering === course.offering))
    .slice(0, 3);

  return (
    <AnimatePresence>
      <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, zIndex: 1000, display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '1rem', overflowY: 'auto' }}>
        
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(5, 7, 12, 0.85)', backdropFilter: 'blur(12px)', zIndex: -1 }}
        />

        {/* Modal Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 30 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          style={{
            width: '100%',
            maxWidth: '1200px',
            maxHeight: '92vh',
            background: 'rgba(13, 16, 24, 0.98)',
            border: '1px solid rgba(0, 212, 255, 0.3)',
            borderRadius: '28px',
            overflowY: 'auto',
            boxShadow: '0 25px 80px rgba(0,0,0,0.8), 0 0 50px rgba(0, 212, 255, 0.15)',
            position: 'relative'
          }}
        >
          {/* Sticky Close Button */}
          <button
            onClick={onClose}
            style={{
              position: 'absolute',
              top: '1.5rem',
              right: '1.5rem',
              width: '44px',
              height: '44px',
              borderRadius: '50%',
              background: 'rgba(255,255,255,0.08)',
              border: '1px solid rgba(255,255,255,0.2)',
              color: '#fff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              zIndex: 20,
              transition: 'all 0.2s ease'
            }}
            onMouseOver={(e) => (e.currentTarget.style.background = 'rgba(255,0,122,0.3)')}
            onMouseOut={(e) => (e.currentTarget.style.background = 'rgba(255,255,255,0.08)')}
          >
            <X size={22} />
          </button>

          {/* SECTION 7: HERO BANNER IN MODAL */}
          <div style={{ position: 'relative', padding: '4rem 3rem 3rem 3rem', background: 'radial-gradient(circle at 70% 30%, rgba(0, 212, 255, 0.15) 0%, rgba(5,7,12,0.95) 80%)', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
            <div style={{ display: 'flex', gap: '0.8rem', alignItems: 'center', marginBottom: '1.2rem', flexWrap: 'wrap' }}>
              <span style={{ padding: '0.4rem 1rem', borderRadius: '30px', background: 'rgba(0, 212, 255, 0.15)', color: '#00D4FF', fontSize: '0.85rem', fontWeight: 700, border: '1px solid rgba(0, 212, 255, 0.4)' }}>
                {course.offering} • {course.technology}
              </span>
              <span style={{ padding: '0.4rem 1rem', borderRadius: '30px', background: 'rgba(0, 245, 160, 0.15)', color: '#00F5A0', fontSize: '0.85rem', fontWeight: 700, border: '1px solid rgba(0, 245, 160, 0.4)' }}>
                {course.difficulty} Level
              </span>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#FFD700', fontSize: '0.9rem', fontWeight: 700, marginLeft: '0.5rem' }}>
                <Star size={16} fill="#FFD700" />
                <span>{course.rating}</span>
                <span style={{ color: 'var(--text-secondary)' }}>({course.students.toLocaleString()} Enterprise Students)</span>
              </div>
            </div>

            <h1 style={{ fontSize: 'clamp(2rem, 4vw, 3.2rem)', color: '#fff', fontWeight: 800, marginBottom: '1.2rem', maxWidth: '850px', lineHeight: 1.2 }}>
              {course.title.includes("AI") ? <HighlightText text={course.title} /> : course.title}
            </h1>

            <p style={{ fontSize: '1.15rem', color: 'var(--text-secondary)', maxWidth: '800px', lineHeight: 1.7, marginBottom: '2rem' }}>
              {course.shortDescription}
            </p>

            {/* Quick stats banner */}
            <div style={{ display: 'flex', gap: '2.5rem', flexWrap: 'wrap', alignItems: 'center', paddingTop: '1.5rem', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: '#fff', fontSize: '0.95rem' }}>
                <Clock size={18} color="#00D4FF" />
                <span>Duration: <strong>{course.duration}</strong></span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: '#fff', fontSize: '0.95rem' }}>
                <Play size={18} color="#00F5A0" />
                <span>Delivery: <strong>{course.mode}</strong></span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: '#fff', fontSize: '0.95rem' }}>
                <Award size={18} color="#FFD700" />
                <span>Credential: <strong>Verified Enterprise Badge</strong></span>
              </div>
            </div>
          </div>

          {/* MAIN BODY GRID: LEFT CONTENT + RIGHT STICKY SIDEBAR */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '3rem', padding: '3rem' }}>
            
            {/* LEFT COLUMN: DETAILED COURSE CONTENT */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
              
              {/* Overview & Objectives */}
              <section>
                <h2 style={{ fontSize: '1.6rem', color: '#fff', fontWeight: 700, marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                  <BookOpen size={22} color="#00D4FF" /> Course Overview
                </h2>
                <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', lineHeight: 1.8, marginBottom: '1.5rem' }}>
                  {course.overview}
                </p>

                <h3 style={{ fontSize: '1.2rem', color: '#00F5A0', fontWeight: 700, marginBottom: '1rem' }}>
                  Key Learning Objectives &amp; Outcomes
                </h3>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '0.8rem' }}>
                  {course.objectives.map((obj, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.8rem', background: 'rgba(255,255,255,0.02)', padding: '1rem', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.06)' }}>
                      <CheckCircle2 size={18} color="#00F5A0" style={{ flexShrink: 0, marginTop: '2px' }} />
                      <span style={{ color: '#fff', fontSize: '0.95rem', lineHeight: 1.6 }}>{obj}</span>
                    </div>
                  ))}
                </div>
              </section>

              {/* Audience & Prerequisites */}
              <section style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '16px', padding: '1.5rem' }}>
                  <h3 style={{ fontSize: '1.1rem', color: '#fff', fontWeight: 700, marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Users size={18} color="#00D4FF" /> Target Audience
                  </h3>
                  <ul style={{ paddingLeft: '1.2rem', margin: 0, color: 'var(--text-secondary)', fontSize: '0.92rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    {course.audience.map((aud, i) => <li key={i}>{aud}</li>)}
                  </ul>
                </div>

                <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '16px', padding: '1.5rem' }}>
                  <h3 style={{ fontSize: '1.1rem', color: '#fff', fontWeight: 700, marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Shield size={18} color="#8A2BE2" /> Prerequisites
                  </h3>
                  <ul style={{ paddingLeft: '1.2rem', margin: 0, color: 'var(--text-secondary)', fontSize: '0.92rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    {course.prerequisites.map((req, i) => <li key={i}>{req}</li>)}
                  </ul>
                </div>
              </section>

              {/* Course Outline / Curriculum Accordion */}
              <section>
                <h2 style={{ fontSize: '1.6rem', color: '#fff', fontWeight: 700, marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                  <Briefcase size={22} color="#00F5A0" /> Curriculum &amp; Training Modules
                </h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {course.modules.map((mod, idx) => {
                    const isOpen = openModules[idx];
                    return (
                      <div key={idx} style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '16px', overflow: 'hidden' }}>
                        <div 
                          onClick={() => toggleModule(idx)}
                          style={{ padding: '1.2rem 1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer', background: isOpen ? 'rgba(0, 212, 255, 0.06)' : 'transparent', transition: 'background 0.2s ease' }}
                        >
                          <span style={{ fontSize: '1.05rem', color: '#fff', fontWeight: 700 }}>{mod.title}</span>
                          {isOpen ? <ChevronUp size={20} color="#00D4FF" /> : <ChevronDown size={20} color="var(--text-secondary)" />}
                        </div>
                        {isOpen && (
                          <div style={{ padding: '1.2rem 1.5rem', borderTop: '1px solid rgba(255,255,255,0.05)', background: 'rgba(0,0,0,0.2)' }}>
                            <div style={{ fontSize: '0.8rem', color: '#00F5A0', fontWeight: 700, marginBottom: '0.8rem', textTransform: 'uppercase' }}>KEY TOPICS COVERED:</div>
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0.6rem' }}>
                              {mod.topics && mod.topics.map((t: string, i: number) => (
                                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                                  <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#00D4FF' }} />
                                  <span>{t}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>

              {/* Hands-On Labs & Tools */}
              <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
                <div style={{ background: 'rgba(0, 212, 255, 0.04)', border: '1px solid rgba(0, 212, 255, 0.2)', borderRadius: '20px', padding: '1.8rem' }}>
                  <h3 style={{ fontSize: '1.2rem', color: '#00D4FF', fontWeight: 700, marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Zap size={20} /> Hands-on Cloud Labs
                  </h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1.2rem' }}>
                    Execute carrier-grade simulations and live protocol captures directly in our sandboxed cloud environments.
                  </p>
                  <ul style={{ paddingLeft: '1.2rem', margin: 0, color: '#fff', fontSize: '0.92rem', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                    {course.handsOnLabs.map((lab, i) => <li key={i} style={{ fontWeight: 500 }}>{lab}</li>)}
                  </ul>
                </div>

                <div style={{ background: 'rgba(138, 43, 226, 0.04)', border: '1px solid rgba(138, 43, 226, 0.2)', borderRadius: '20px', padding: '1.8rem' }}>
                  <h3 style={{ fontSize: '1.2rem', color: '#8A2BE2', fontWeight: 700, marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Shield size={20} /> Tools &amp; Technologies
                  </h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1.2rem' }}>
                    Gain verified proficiency with industry-standard frameworks, protocol analyzers, and cloud testbeds.
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
                    {course.toolsCovered.map((tool, i) => (
                      <span key={i} style={{ padding: '0.4rem 0.8rem', borderRadius: '8px', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)', color: '#fff', fontSize: '0.85rem', fontWeight: 600 }}>
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </section>

              {/* Business Outcomes & Instructor Profile */}
              <section style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                <div style={{ background: 'linear-gradient(135deg, rgba(0, 245, 160, 0.08) 0%, rgba(0,0,0,0) 100%)', border: '1px solid rgba(0, 245, 160, 0.25)', borderRadius: '20px', padding: '2rem' }}>
                  <h3 style={{ fontSize: '1.3rem', color: '#00F5A0', fontWeight: 700, marginBottom: '1rem' }}>
                    Enterprise Business Outcomes &amp; ROI
                  </h3>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
                    {course.businessOutcomes.map((out, i) => (
                      <div key={i} style={{ background: 'rgba(0,0,0,0.4)', padding: '1rem', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.06)' }}>
                        <div style={{ color: '#00F5A0', fontWeight: 800, fontSize: '1.1rem', marginBottom: '0.4rem' }}>IMPACT 0{i+1}</div>
                        <div style={{ color: '#fff', fontSize: '0.9rem', lineHeight: 1.5 }}>{out}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Instructor */}
                <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '20px', padding: '2rem', display: 'flex', gap: '1.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
                  <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'linear-gradient(135deg, #00D4FF, #8A2BE2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', fontWeight: 800, color: '#000', flexShrink: 0 }}>
                    <UserCheck size={36} color="#000" />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.8rem', color: '#00D4FF', fontWeight: 700, textTransform: 'uppercase' }}>LEAD AUTHORITATIVE INSTRUCTOR</div>
                    <h3 style={{ fontSize: '1.4rem', color: '#fff', fontWeight: 700, margin: '0.2rem 0' }}>{course.instructor?.name || "Dr. Alexander Vance"}</h3>
                    <div style={{ fontSize: '0.9rem', color: '#00F5A0', fontWeight: 600, marginBottom: '0.6rem' }}>{course.instructor?.role || "Principal Enterprise Architect"}</div>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', margin: 0, maxWidth: '600px' }}>{course.instructor?.bio || "20+ years designing and deploying carrier-grade wireless networks and AI infrastructures globally."}</p>
                  </div>
                </div>
              </section>

              {/* Related Courses */}
              {relatedCourses.length > 0 && (
                <section>
                  <h3 style={{ fontSize: '1.4rem', color: '#fff', fontWeight: 700, marginBottom: '1.5rem' }}>
                    Related Enterprise Curriculums
                  </h3>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.2rem' }}>
                    {relatedCourses.map((rc) => (
                      <div 
                        key={rc.id}
                        onClick={() => onSelectRelated(rc.id)}
                        style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '16px', padding: '1.2rem', cursor: 'pointer', transition: 'all 0.2s ease' }}
                        onMouseOver={(e) => (e.currentTarget.style.borderColor = '#00D4FF')}
                        onMouseOut={(e) => (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)')}
                      >
                        <div style={{ fontSize: '0.75rem', color: '#00D4FF', fontWeight: 700, marginBottom: '0.4rem' }}>{rc.technology}</div>
                        <div style={{ fontSize: '1rem', color: '#fff', fontWeight: 700, marginBottom: '0.6rem', lineHeight: 1.4 }}>{rc.title}</div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                          <span>{rc.duration}</span>
                          <span style={{ color: '#00F5A0' }}>View &rarr;</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              )}

            </div>

            {/* RIGHT COLUMN: STICKY SIDEBAR ENROLLMENT & ACTIONS */}
            <div>
              <div style={{ position: 'sticky', top: '2rem', background: 'rgba(20, 24, 34, 0.95)', border: '1px solid rgba(0, 212, 255, 0.4)', borderRadius: '24px', padding: '2.5rem', boxShadow: '0 15px 50px rgba(0,0,0,0.6)' }}>
                
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: '#00F5A0', fontSize: '0.85rem', fontWeight: 700, marginBottom: '1rem' }}>
                  <Award size={18} /> ENTERPRISE CERTIFIED COURSE
                </div>

                <div style={{ fontSize: '1.8rem', color: '#fff', fontWeight: 800, marginBottom: '0.5rem' }}>
                  Enterprise License
                </div>
                <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '2rem', lineHeight: 1.5 }}>
                  Includes full access to cloud lab testbeds, live instructor Q&amp;A sessions, and verified digital credential badge upon completion.
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
                  <button
                    onClick={() => onEnroll(course)}
                    className="btn-cyan-solid"
                    style={{ width: '100%', padding: '1.1rem', fontSize: '1.05rem', fontWeight: 700, borderRadius: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.6rem', cursor: 'pointer', boxShadow: '0 0 30px rgba(0, 212, 255, 0.4)' }}
                  >
                    <span>Register / Enroll Now</span>
                    <Play size={18} />
                  </button>

                  <button
                    onClick={() => {
                      alert(`Brochure download initiated for: ${course.title} [PDF Format]`);
                    }}
                    style={{ width: '100%', padding: '1rem', fontSize: '0.95rem', fontWeight: 600, borderRadius: '14px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.2)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.6rem', cursor: 'pointer', transition: 'all 0.2s ease' }}
                    onMouseOver={(e) => (e.currentTarget.style.background = 'rgba(255,255,255,0.1)')}
                    onMouseOut={(e) => (e.currentTarget.style.background = 'rgba(255,255,255,0.05)')}
                  >
                    <Download size={18} />
                    <span>Download Brochure</span>
                  </button>
                </div>

                {/* Guarantee & Features */}
                <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.85rem', color: '#fff' }}>
                    <CheckCircle2 size={16} color="#00F5A0" /> 100% Self-Paced or Live Bootcamp
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.85rem', color: '#fff' }}>
                    <CheckCircle2 size={16} color="#00F5A0" /> Sandboxed Cloud Testbeds Included
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.85rem', color: '#fff' }}>
                    <CheckCircle2 size={16} color="#00F5A0" /> Corporate Billing &amp; Team Seats
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.85rem', color: '#fff' }}>
                    <CheckCircle2 size={16} color="#00F5A0" /> LIFETIME Curriculum Updates
                  </div>
                </div>

              </div>
            </div>

          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default CourseDetailModal;

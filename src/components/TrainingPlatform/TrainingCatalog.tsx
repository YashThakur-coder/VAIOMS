import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Clock, Award, BookOpen, ArrowRight, Star, Users, Bookmark, 
  ChevronLeft, ChevronRight, Flame, TrendingUp, Calendar, ThumbsUp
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

interface CatalogProps {
  courses: Course[];
  onSelectCourse: (course: Course) => void;
  onEnroll: (course: Course) => void;
  onBookmarkToggle?: (courseId: string) => void;
  bookmarkedIds?: string[];
}

const fadeUpVariant = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

const TrainingCatalog: React.FC<CatalogProps> = ({
  courses,
  onSelectCourse,
  onEnroll,
  onBookmarkToggle,
  bookmarkedIds = []
}) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [featuredTab, setFeaturedTab] = useState<'trending' | 'popular' | 'recent' | 'recommended'>('trending');
  const itemsPerPage = 12;

  // Pagination calculations
  const totalPages = Math.ceil(courses.length / itemsPerPage) || 1;
  const currentCourses = courses.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  // Featured tabs filtering
  const getFeaturedCourses = () => {
    if (featuredTab === 'trending') return courses.filter(c => c.rating >= 4.8).slice(0, 4);
    if (featuredTab === 'popular') return [...courses].sort((a, b) => b.students - a.students).slice(0, 4);
    if (featuredTab === 'recent') return courses.slice(0, 4);
    if (featuredTab === 'recommended') return courses.filter(c => c.difficulty === 'Professional' || c.difficulty === 'Expert').slice(0, 4);
    return courses.slice(0, 4);
  };

  const getDifficultyColor = (diff: string) => {
    switch (diff) {
      case 'Foundation': return '#00D4FF';
      case 'Essentials': return '#00F5A0';
      case 'Practitioner': return '#FFD700';
      case 'Professional': return '#8A2BE2';
      case 'Expert': return '#FF007A';
      default: return '#00D4FF';
    }
  };

  return (
    <div style={{ paddingBottom: '6rem' }}>
      
      {/* SECTION 11: FEATURED COURSES */}
      <section style={{ padding: '4rem 0', marginBottom: '4rem', background: 'rgba(255,255,255,0.01)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="container">
          
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '2.5rem', flexWrap: 'wrap', gap: '1.5rem' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#FF007A', fontSize: '0.85rem', fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
                <Flame size={16} /> CURATED ENTERPRISE HIGHLIGHTS
              </div>
              <h2 className="heading-md" style={{ fontSize: '2.4rem', margin: 0 }}>
                Featured Courses
              </h2>
            </div>

            {/* Tabs */}
            <div style={{ display: 'flex', gap: '0.5rem', background: 'rgba(255,255,255,0.03)', padding: '0.4rem', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.08)', flexWrap: 'wrap' }}>
              {[
                { id: 'trending', label: 'Trending Now', icon: <TrendingUp size={14} /> },
                { id: 'popular', label: 'Most Popular', icon: <Users size={14} /> },
                { id: 'recent', label: 'Recently Added', icon: <Calendar size={14} /> },
                { id: 'recommended', label: 'Recommended', icon: <ThumbsUp size={14} /> },
              ].map((tab) => {
                const active = featuredTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setFeaturedTab(tab.id as any)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                      padding: '0.6rem 1.2rem',
                      borderRadius: '12px',
                      background: active ? 'linear-gradient(90deg, #00D4FF, #00F5A0)' : 'transparent',
                      color: active ? '#000' : 'var(--text-secondary)',
                      fontSize: '0.85rem',
                      fontWeight: active ? 700 : 500,
                      border: 'none',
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
          </div>

          {/* Featured Cards Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.8rem' }}>
            <AnimatePresence mode="popLayout">
              {getFeaturedCourses().map((course) => (
                <motion.div
                  key={course.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className="iot-card"
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    padding: '1.8rem',
                    background: 'rgba(255,255,255,0.02)',
                    border: '1px solid rgba(0, 212, 255, 0.2)',
                    borderRadius: '20px',
                    position: 'relative',
                    overflow: 'hidden',
                    boxShadow: '0 10px 30px rgba(0,0,0,0.4)',
                    cursor: 'pointer'
                  }}
                  onClick={() => onSelectCourse(course)}
                  whileHover={{ y: -5, borderColor: '#00D4FF', boxShadow: '0 0 25px rgba(0,212,255,0.2)' }}
                >
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                      <span style={{ fontSize: '0.75rem', padding: '0.25rem 0.7rem', borderRadius: '20px', background: 'rgba(0, 212, 255, 0.1)', color: '#00D4FF', fontWeight: 700, border: '1px solid rgba(0, 212, 255, 0.3)' }}>
                        {course.technology}
                      </span>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', color: '#FFD700', fontSize: '0.85rem', fontWeight: 700 }}>
                        <Star size={14} fill="#FFD700" />
                        <span>{course.rating}</span>
                      </div>
                    </div>

                    <h3 style={{ fontSize: '1.25rem', color: '#fff', fontWeight: 700, marginBottom: '0.8rem', lineHeight: 1.4 }}>
                      {course.title.includes("AI") ? <HighlightText text={course.title} /> : course.title}
                    </h3>

                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', lineHeight: 1.6, marginBottom: '1.5rem', display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                      {course.shortDescription}
                    </p>
                  </div>

                  <div style={{ paddingTop: '1.2rem', borderTop: '1px solid rgba(255,255,255,0.06)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.8rem' }}>
                      <Clock size={14} color="#00F5A0" /> {course.duration}
                    </div>
                    <span style={{ fontSize: '0.85rem', color: '#00D4FF', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                      View Course <ArrowRight size={14} />
                    </span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

        </div>
      </section>

      {/* SECTION 6: COURSE CATALOG */}
      <section id="catalog-section" style={{ position: 'relative' }}>
        <div className="container">
          
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: '#00D4FF', fontSize: '0.85rem', fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
                <BookOpen size={16} /> COMPLETE CURRICULUM REPOSITORY
              </div>
              <h2 className="heading-lg" style={{ fontSize: '2.6rem', margin: 0 }}>
                Course Catalog
              </h2>
            </div>
            
            <div style={{ fontSize: '0.95rem', color: 'var(--text-secondary)' }}>
              Page <strong style={{ color: '#fff' }}>{currentPage}</strong> of <strong style={{ color: '#fff' }}>{totalPages}</strong>
            </div>
          </div>

          {courses.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '5rem 2rem', background: 'rgba(255,255,255,0.02)', borderRadius: '24px', border: '1px dashed rgba(255,255,255,0.15)' }}>
              <BookOpen size={48} color="var(--text-secondary)" style={{ marginBottom: '1.5rem', opacity: 0.5 }} />
              <h3 style={{ fontSize: '1.5rem', color: '#fff', marginBottom: '0.5rem' }}>No matching courses found</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1rem' }}>Try adjusting your search terms or filter criteria above.</p>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '2rem', marginBottom: '4rem' }}>
              {currentCourses.map((course, idx) => {
                const diffColor = getDifficultyColor(course.difficulty);
                return (
                  <motion.div
                    key={course.id}
                    variants={fadeUpVariant}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                    transition={{ delay: (idx % 6) * 0.05 }}
                    style={{
                      background: 'rgba(255, 255, 255, 0.025)',
                      border: '1px solid rgba(255, 255, 255, 0.08)',
                      borderRadius: '24px',
                      padding: '2rem',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      position: 'relative',
                      overflow: 'hidden',
                      boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
                      transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
                    }}
                    whileHover={{ 
                      y: -8, 
                      borderColor: 'rgba(0, 212, 255, 0.4)', 
                      boxShadow: '0 20px 50px rgba(0,0,0,0.8), 0 0 30px rgba(0, 212, 255, 0.15)' 
                    }}
                  >
                    {/* Top Badges Row */}
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.2rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                          <span style={{ fontSize: '0.75rem', padding: '0.3rem 0.8rem', borderRadius: '20px', background: 'rgba(255, 255, 255, 0.08)', color: '#fff', fontWeight: 600 }}>
                            {course.technology}
                          </span>
                          <span style={{ fontSize: '0.75rem', padding: '0.3rem 0.8rem', borderRadius: '20px', background: `${diffColor}15`, color: diffColor, fontWeight: 700, border: `1px solid ${diffColor}40` }}>
                            {course.difficulty}
                          </span>
                        </div>
                        
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', color: '#FFD700', fontSize: '0.85rem', fontWeight: 700 }}>
                            <Star size={15} fill="#FFD700" />
                            <span>{course.rating}</span>
                            <span style={{ color: 'var(--text-secondary)', fontWeight: 400 }}>({course.students})</span>
                          </div>
                          {onBookmarkToggle && (
                            <button
                              onClick={(e) => { e.stopPropagation(); onBookmarkToggle(course.id); }}
                              style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: bookmarkedIds.includes(course.id) ? '#00D4FF' : 'var(--text-secondary)', padding: '2px', display: 'flex', alignItems: 'center' }}
                              title="Bookmark Course"
                            >
                              <Bookmark size={18} fill={bookmarkedIds.includes(course.id) ? '#00D4FF' : 'none'} />
                            </button>
                          )}
                        </div>
                      </div>

                      {/* Title */}
                      <h3 
                        onClick={() => onSelectCourse(course)}
                        style={{ fontSize: '1.4rem', color: '#fff', fontWeight: 800, marginBottom: '1rem', lineHeight: 1.35, cursor: 'pointer', transition: 'color 0.2s ease' }}
                        onMouseOver={(e) => (e.currentTarget.style.color = '#00D4FF')}
                        onMouseOut={(e) => (e.currentTarget.style.color = '#fff')}
                      >
                        {course.title.includes("AI") ? <HighlightText text={course.title} /> : course.title}
                      </h3>

                      {/* Description */}
                      <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: 1.65, marginBottom: '1.8rem', display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                        {course.shortDescription}
                      </p>
                    </div>

                    {/* Bottom Metadata & CTA Buttons */}
                    <div>
                      {/* Certification Badge Banner */}
                      <div style={{ background: 'rgba(0, 245, 160, 0.05)', border: '1px solid rgba(0, 245, 160, 0.2)', borderRadius: '12px', padding: '0.7rem 1rem', display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1.5rem' }}>
                        <Award size={18} color="#00F5A0" style={{ flexShrink: 0 }} />
                        <span style={{ fontSize: '0.78rem', color: '#00F5A0', fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                          {course.certification}
                        </span>
                      </div>

                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                          <Clock size={16} color="#00D4FF" />
                          <span>{course.duration}</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                          <span style={{ padding: '0.2rem 0.6rem', borderRadius: '6px', background: 'rgba(255,255,255,0.04)', fontSize: '0.75rem', color: '#ccc' }}>
                            {course.mode}
                          </span>
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.8rem' }}>
                        <button
                          onClick={() => onSelectCourse(course)}
                          style={{
                            padding: '0.8rem 1rem',
                            borderRadius: '12px',
                            background: 'rgba(255,255,255,0.04)',
                            border: '1px solid rgba(255,255,255,0.15)',
                            color: '#fff',
                            fontSize: '0.9rem',
                            fontWeight: 600,
                            cursor: 'pointer',
                            transition: 'all 0.2s ease',
                            textAlign: 'center'
                          }}
                          onMouseOver={(e) => (e.currentTarget.style.background = 'rgba(255,255,255,0.1)')}
                          onMouseOut={(e) => (e.currentTarget.style.background = 'rgba(255,255,255,0.04)')}
                        >
                          View Details
                        </button>

                        <button
                          onClick={() => onEnroll(course)}
                          className="btn-cyan-solid"
                          style={{
                            padding: '0.8rem 1rem',
                            borderRadius: '12px',
                            fontSize: '0.9rem',
                            fontWeight: 700,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '0.4rem',
                            cursor: 'pointer'
                          }}
                        >
                          <span>Enroll Now</span>
                          <ArrowRight size={16} />
                        </button>
                      </div>
                    </div>

                  </motion.div>
                );
              })}
            </div>
          )}

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.8rem' }}>
              <button
                onClick={() => {
                  if (currentPage > 1) {
                    setCurrentPage(currentPage - 1);
                    const el = document.getElementById('catalog-section');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                disabled={currentPage === 1}
                style={{
                  padding: '0.8rem 1.2rem',
                  borderRadius: '12px',
                  background: currentPage === 1 ? 'rgba(255,255,255,0.02)' : 'rgba(255,255,255,0.06)',
                  border: '1px solid rgba(255,255,255,0.12)',
                  color: currentPage === 1 ? '#555' : '#fff',
                  cursor: currentPage === 1 ? 'not-allowed' : 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  fontWeight: 600
                }}
              >
                <ChevronLeft size={18} /> Prev
              </button>

              <div style={{ display: 'flex', gap: '0.5rem' }}>
                {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                  let pageNum = i + 1;
                  if (totalPages > 5 && currentPage > 3) {
                    pageNum = currentPage - 2 + i;
                    if (pageNum > totalPages) pageNum = totalPages - 4 + i;
                  }
                  return (
                    <button
                      key={pageNum}
                      onClick={() => {
                        setCurrentPage(pageNum);
                        const el = document.getElementById('catalog-section');
                        if (el) el.scrollIntoView({ behavior: 'smooth' });
                      }}
                      style={{
                        width: '42px',
                        height: '42px',
                        borderRadius: '12px',
                        background: currentPage === pageNum ? '#00D4FF' : 'rgba(255,255,255,0.04)',
                        color: currentPage === pageNum ? '#000' : '#fff',
                        fontWeight: 700,
                        border: currentPage === pageNum ? 'none' : '1px solid rgba(255,255,255,0.1)',
                        cursor: 'pointer'
                      }}
                    >
                      {pageNum}
                    </button>
                  );
                })}
              </div>

              <button
                onClick={() => {
                  if (currentPage < totalPages) {
                    setCurrentPage(currentPage + 1);
                    const el = document.getElementById('catalog-section');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                disabled={currentPage === totalPages}
                style={{
                  padding: '0.8rem 1.2rem',
                  borderRadius: '12px',
                  background: currentPage === totalPages ? 'rgba(255,255,255,0.02)' : 'rgba(255,255,255,0.06)',
                  border: '1px solid rgba(255,255,255,0.12)',
                  color: currentPage === totalPages ? '#555' : '#fff',
                  cursor: currentPage === totalPages ? 'not-allowed' : 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  fontWeight: 600
                }}
              >
                Next <ChevronRight size={18} />
              </button>
            </div>
          )}

        </div>
      </section>

    </div>
  );
};

export default TrainingCatalog;

import React, { useState, useMemo } from 'react';
import Navbar from '../components/Navbar';
import TechNav from '../components/TechNav';
import Footer from '../components/Footer';
import TrainingHero from '../components/TrainingPlatform/TrainingHero';
import TrainingSearchFilter from '../components/TrainingPlatform/TrainingSearchFilter';
import TrainingOfferings from '../components/TrainingPlatform/TrainingOfferings';
import TrainingCatalog from '../components/TrainingPlatform/TrainingCatalog';
import CourseDetailModal from '../components/TrainingPlatform/CourseDetailModal';
import TrainingRoadmaps from '../components/TrainingPlatform/TrainingRoadmaps';
import TrainingModesDashboard from '../components/TrainingPlatform/TrainingModesDashboard';
import TrainingFAQCTA from '../components/TrainingPlatform/TrainingFAQCTA';
import catalogDataRaw from '../data/training_catalog.json';

// Type assertion for imported JSON
const catalogData = catalogDataRaw as any[];

const TrainingPlatform: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedOffering, setSelectedOffering] = useState("All");
  const [selectedTech, setSelectedTech] = useState("All");
  const [selectedDifficulty, setSelectedDifficulty] = useState("All");
  const [selectedMode, setSelectedMode] = useState("All");
  const [certOnly, setCertOnly] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState<any | null>(null);
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>([]);
  const [showConsultationModal, setShowConsultationModal] = useState(false);

  // Filter courses based on criteria
  const filteredCourses = useMemo(() => {
    return catalogData.filter((course) => {
      // Offering filter
      if (selectedOffering !== "All" && course.offering !== selectedOffering) {
        return false;
      }
      // Technology filter
      if (selectedTech !== "All" && course.technology !== selectedTech) {
        return false;
      }
      // Difficulty filter
      if (selectedDifficulty !== "All" && course.difficulty !== selectedDifficulty) {
        return false;
      }
      // Delivery mode filter
      if (selectedMode !== "All" && course.mode !== selectedMode) {
        return false;
      }
      // Certification only filter
      if (certOnly && (!course.certification || course.certification === "")) {
        return false;
      }
      // Search query filter
      if (searchQuery.trim() !== "") {
        const q = searchQuery.toLowerCase();
        const matchTitle = course.title?.toLowerCase().includes(q);
        const matchDesc = course.shortDescription?.toLowerCase().includes(q) || course.overview?.toLowerCase().includes(q);
        const matchTech = course.technology?.toLowerCase().includes(q) || course.category?.toLowerCase().includes(q);
        const matchCode = course.id?.toLowerCase().includes(q);
        if (!matchTitle && !matchDesc && !matchTech && !matchCode) {
          return false;
        }
      }
      return true;
    });
  }, [searchQuery, selectedOffering, selectedTech, selectedDifficulty, selectedMode, certOnly]);

  const handleResetFilters = () => {
    setSearchQuery("");
    setSelectedOffering("All");
    setSelectedTech("All");
    setSelectedDifficulty("All");
    setSelectedMode("All");
    setCertOnly(false);
  };

  const handleEnroll = (course: any) => {
    alert(`Enterprise Enrollment initiated for:\n\nCourse ID: [${course.id}]\nTitle: ${course.title}\nDelivery Mode: ${course.mode}\n\nOur Enterprise Training team will contact your registered corporate domain within 2 hours to configure lab seat provisioning.`);
    if (selectedCourse) setSelectedCourse(null);
  };

  const handleBookmarkToggle = (courseId: string) => {
    setBookmarkedIds(prev => 
      prev.includes(courseId) ? prev.filter(id => id !== courseId) : [...prev, courseId]
    );
  };

  const scrollToCatalog = () => {
    const el = document.getElementById('catalog-section');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleExpertClick = () => {
    setShowConsultationModal(true);
  };

  return (
    <div style={{ background: '#050505', color: '#fff', minHeight: '100vh', position: 'relative' }}>
      
      {/* Existing Navbar & TechNav preserved */}
      <Navbar />
      <TechNav />

      {/* Main Content */}
      <main>
        {/* Sections 1 & 2: Hero and Enterprise Statistics */}
        <TrainingHero onBrowseClick={scrollToCatalog} onExpertClick={handleExpertClick} />

        {/* Section 3: Search and Filter Engine */}
        <TrainingSearchFilter 
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          selectedOffering={selectedOffering}
          setSelectedOffering={setSelectedOffering}
          selectedTech={selectedTech}
          setSelectedTech={setSelectedTech}
          selectedDifficulty={selectedDifficulty}
          setSelectedDifficulty={setSelectedDifficulty}
          selectedMode={selectedMode}
          setSelectedMode={setSelectedMode}
          certOnly={certOnly}
          setCertOnly={setCertOnly}
          onReset={handleResetFilters}
          totalResults={filteredCourses.length}
        />

        {/* Sections 4 & 5: Training Offerings & Technology Categories */}
        <TrainingOfferings 
          onSelectOffering={(off) => setSelectedOffering(off)}
          onSelectTech={(tech) => setSelectedTech(tech)}
          selectedOffering={selectedOffering}
          selectedTech={selectedTech}
        />

        {/* Sections 6 & 11: Course Catalog & Featured Highlights */}
        <TrainingCatalog 
          courses={filteredCourses}
          onSelectCourse={(course) => setSelectedCourse(course)}
          onEnroll={handleEnroll}
          onBookmarkToggle={handleBookmarkToggle}
          bookmarkedIds={bookmarkedIds}
        />

        {/* Sections 8, 9, 10: Learning Levels, Career Paths, Certifications */}
        <TrainingRoadmaps 
          onFilterDifficulty={(diff) => setSelectedDifficulty(diff)}
        />

        {/* Sections 12, 13, 14: Modes, Interactive Dashboard Demo, and Enterprise Benefits */}
        <TrainingModesDashboard />

        {/* Sections 15 & 16: FAQ and CTA */}
        <TrainingFAQCTA onBrowseClick={scrollToCatalog} onExpertClick={handleExpertClick} />
      </main>

      {/* Section 7: Dedicated Course Detail View (Modal) */}
      <CourseDetailModal 
        course={selectedCourse}
        onClose={() => setSelectedCourse(null)}
        onEnroll={handleEnroll}
        onSelectRelated={(id) => {
          const found = catalogData.find(c => c.id === id);
          if (found) setSelectedCourse(found);
        }}
        allCourses={catalogData}
      />

      {/* Consultation Modal */}
      {showConsultationModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, zIndex: 1100, display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '1rem', background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(10px)' }}>
          <div style={{ background: '#0e121a', border: '1px solid #00D4FF', borderRadius: '24px', padding: '2.5rem', maxWidth: '500px', width: '100%', position: 'relative', boxShadow: '0 0 50px rgba(0, 212, 255, 0.2)' }}>
            <h3 style={{ fontSize: '1.6rem', color: '#fff', marginBottom: '1rem' }}>Request Enterprise Training Consultation</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: '1.5rem', lineHeight: 1.6 }}>
              Our principal curriculum architects will review your network infrastructure and design a tailored training bootcamp for your engineering swarms.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.5rem' }}>
              <input type="text" placeholder="Corporate Name / Company" style={{ padding: '0.9rem', borderRadius: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.15)', color: '#fff', outline: 'none' }} />
              <input type="email" placeholder="Corporate Work Email (@company.com)" style={{ padding: '0.9rem', borderRadius: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.15)', color: '#fff', outline: 'none' }} />
              <select style={{ padding: '0.9rem', borderRadius: '12px', background: '#121620', border: '1px solid rgba(255,255,255,0.15)', color: '#fff', outline: 'none' }}>
                <option value="5G RAN & O-RAN">5G RAN &amp; O-RAN Disaggregation</option>
                <option value="Enterprise AI">Enterprise AI &amp; Generative Swarms</option>
                <option value="Quantum Computing">Post-Quantum Cryptography &amp; Security</option>
                <option value="Smart Buildings">Smart Building Digital Twins (PropTech)</option>
              </select>
            </div>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
              <button onClick={() => setShowConsultationModal(false)} style={{ padding: '0.8rem 1.4rem', borderRadius: '10px', background: 'transparent', border: '1px solid #666', color: '#ccc', cursor: 'pointer' }}>Cancel</button>
              <button onClick={() => { alert("Consultation request received! Our training director will contact you shortly."); setShowConsultationModal(false); }} className="btn-cyan-solid" style={{ padding: '0.8rem 1.5rem', borderRadius: '10px', fontWeight: 700, cursor: 'pointer' }}>Submit Request</button>
            </div>
          </div>
        </div>
      )}

      {/* Existing Footer preserved */}
      <Footer />

    </div>
  );
};

export default TrainingPlatform;

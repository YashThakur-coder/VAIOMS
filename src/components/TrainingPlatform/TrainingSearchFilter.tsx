import React from 'react';
import { Search, Filter, RefreshCw, Award, BookOpen, Layers, Clock, Cpu } from 'lucide-react';

interface SearchFilterProps {
  searchQuery: string;
  setSearchQuery: (val: string) => void;
  selectedOffering: string;
  setSelectedOffering: (val: string) => void;
  selectedTech: string;
  setSelectedTech: (val: string) => void;
  selectedDifficulty: string;
  setSelectedDifficulty: (val: string) => void;
  selectedMode: string;
  setSelectedMode: (val: string) => void;
  certOnly: boolean;
  setCertOnly: (val: boolean) => void;
  onReset: () => void;
  totalResults: number;
}

const TrainingSearchFilter: React.FC<SearchFilterProps> = ({
  searchQuery,
  setSearchQuery,
  selectedOffering,
  setSelectedOffering,
  selectedTech,
  setSelectedTech,
  selectedDifficulty,
  setSelectedDifficulty,
  selectedMode,
  setSelectedMode,
  certOnly,
  setCertOnly,
  onReset,
  totalResults
}) => {
  const offerings = ["All", "Telecom", "Artificial Intelligence", "Quantum Computing", "Real Estate"];
  
  const techMap: { [key: string]: string[] } = {
    "All": ["All", "5G NR", "LTE / VoLTE", "O-RAN", "RF & Beamforming", "Signaling & Protocols", "Transport & Fiber", "AI & Network Automation", "Private Networks", "6G", "OSS/BSS", "Generative AI", "Computer Vision", "AI Agents", "Quantum Computing", "Quantum Cryptography", "Digital Twins", "Smart Cities"],
    "Telecom": ["All", "5G NR", "LTE / VoLTE", "O-RAN", "RF & Beamforming", "Signaling & Protocols", "Transport & Fiber", "AI & Network Automation", "Private Networks", "6G", "OSS/BSS"],
    "Artificial Intelligence": ["All", "Generative AI", "Computer Vision", "AI Agents"],
    "Quantum Computing": ["All", "Quantum Computing", "Quantum Cryptography"],
    "Real Estate": ["All", "Digital Twins", "Smart Cities"]
  };

  const currentTechs = techMap[selectedOffering] || techMap["All"];
  const difficulties = ["All", "Foundation", "Essentials", "Practitioner", "Professional", "Expert"];
  const modes = ["All", "On-Demand", "Instructor-Led Live", "Enterprise Workshop"];

  return (
    <section id="search-section" style={{ padding: '3rem 0', background: 'rgba(255,255,255,0.01)', borderTop: '1px solid rgba(255,255,255,0.05)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
      <div className="container">
        
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: '#00D4FF', fontSize: '0.85rem', fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '0.3rem' }}>
              <Filter size={16} /> ENTERPRISE SEARCH &amp; FILTER ENGINE
            </div>
            <h2 className="heading-md" style={{ fontSize: '2rem', margin: 0 }}>
              Discover Course Catalog
            </h2>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <span style={{ fontSize: '0.95rem', color: 'var(--text-secondary)' }}>
              Showing <strong style={{ color: '#00F5A0' }}>{totalResults}</strong> training programs
            </span>
            <button 
              onClick={onReset}
              style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.6rem 1.2rem', borderRadius: '10px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.15)', color: '#fff', fontSize: '0.85rem', fontWeight: 600, cursor: 'pointer', transition: 'all 0.2s ease' }}
              onMouseOver={(e) => (e.currentTarget.style.background = 'rgba(255,255,255,0.1)')}
              onMouseOut={(e) => (e.currentTarget.style.background = 'rgba(255,255,255,0.04)')}
            >
              <RefreshCw size={14} /> Reset Filters
            </button>
          </div>
        </div>

        {/* Global Search Box */}
        <div style={{ position: 'relative', marginBottom: '2rem' }}>
          <div style={{ position: 'absolute', top: '50%', left: '1.5rem', transform: 'translateY(-50%)', color: '#00D4FF', display: 'flex', alignItems: 'center' }}>
            <Search size={22} />
          </div>
          <input 
            type="text"
            placeholder="Search by course name, technology (e.g. O-RAN, Beamforming, LLM, 5G Core, MIMO), or keyword..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{
              width: '100%',
              padding: '1.2rem 1.5rem 1.2rem 4rem',
              borderRadius: '16px',
              background: 'rgba(10, 12, 18, 0.8)',
              border: '1px solid rgba(0, 212, 255, 0.3)',
              color: '#fff',
              fontSize: '1.05rem',
              outline: 'none',
              boxShadow: '0 0 30px rgba(0, 212, 255, 0.08)',
              transition: 'border-color 0.3s ease'
            }}
            onFocus={(e) => (e.currentTarget.style.borderColor = '#00D4FF')}
            onBlur={(e) => (e.currentTarget.style.borderColor = 'rgba(0, 212, 255, 0.3)')}
          />
        </div>

        {/* Filter Controls Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.2rem', alignItems: 'center' }}>
          
          {/* Offering Filter */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
            <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: 600 }}>
              <Layers size={14} color="#00D4FF" /> Offering Pillar
            </label>
            <select 
              value={selectedOffering}
              onChange={(e) => {
                setSelectedOffering(e.target.value);
                setSelectedTech("All");
              }}
              style={{ padding: '0.8rem 1rem', borderRadius: '12px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.15)', color: '#fff', fontSize: '0.9rem', outline: 'none', cursor: 'pointer' }}
            >
              {offerings.map((off) => (
                <option key={off} value={off} style={{ background: '#0a0a0a', color: '#fff' }}>
                  {off}
                </option>
              ))}
            </select>
          </div>

          {/* Technology Filter */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
            <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: 600 }}>
              <Cpu size={14} color="#00F5A0" /> Technology Domain
            </label>
            <select 
              value={selectedTech}
              onChange={(e) => setSelectedTech(e.target.value)}
              style={{ padding: '0.8rem 1rem', borderRadius: '12px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.15)', color: '#fff', fontSize: '0.9rem', outline: 'none', cursor: 'pointer' }}
            >
              {currentTechs.map((tech) => (
                <option key={tech} value={tech} style={{ background: '#0a0a0a', color: '#fff' }}>
                  {tech}
                </option>
              ))}
            </select>
          </div>

          {/* Difficulty Filter */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
            <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: 600 }}>
              <BookOpen size={14} color="#8A2BE2" /> Learning Level
            </label>
            <select 
              value={selectedDifficulty}
              onChange={(e) => setSelectedDifficulty(e.target.value)}
              style={{ padding: '0.8rem 1rem', borderRadius: '12px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.15)', color: '#fff', fontSize: '0.9rem', outline: 'none', cursor: 'pointer' }}
            >
              {difficulties.map((diff) => (
                <option key={diff} value={diff} style={{ background: '#0a0a0a', color: '#fff' }}>
                  {diff}
                </option>
              ))}
            </select>
          </div>

          {/* Delivery Mode Filter */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
            <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: 600 }}>
              <Clock size={14} color="#FF007A" /> Delivery Mode
            </label>
            <select 
              value={selectedMode}
              onChange={(e) => setSelectedMode(e.target.value)}
              style={{ padding: '0.8rem 1rem', borderRadius: '12px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.15)', color: '#fff', fontSize: '0.9rem', outline: 'none', cursor: 'pointer' }}
            >
              {modes.map((m) => (
                <option key={m} value={m} style={{ background: '#0a0a0a', color: '#fff' }}>
                  {m}
                </option>
              ))}
            </select>
          </div>

          {/* Certification Filter Checkbox */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', paddingTop: '1.2rem' }}>
            <label 
              onClick={() => setCertOnly(!certOnly)}
              style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', padding: '0.8rem 1.2rem', borderRadius: '12px', background: certOnly ? 'rgba(0, 245, 160, 0.15)' : 'rgba(255,255,255,0.03)', border: certOnly ? '1px solid #00F5A0' : '1px solid rgba(255,255,255,0.15)', color: certOnly ? '#00F5A0' : 'var(--text-secondary)', fontSize: '0.85rem', fontWeight: 600, cursor: 'pointer', transition: 'all 0.2s ease', userSelect: 'none', width: '100%', justifyContent: 'center' }}
            >
              <Award size={18} />
              <span>Certified Courses Only</span>
            </label>
          </div>

        </div>

      </div>
    </section>
  );
};

export default TrainingSearchFilter;

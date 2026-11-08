import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const TechNav: React.FC = () => {
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const techLinks = [
    { name: 'Quantum', path: '/quantum' },
    { name: 'AI', path: '/ai' },
    { name: 'Telecom', path: '/telecom' },
    { name: 'Security', path: '/security' },
    { name: 'Real Estate', path: '/real-estate' }
  ];

  const megaMenus: Record<string, { label: string, path: string }[]> = {
    'Quantum': [
      { label: 'Quantum Infrastructure', path: '/quantum' },
      { label: 'Quantum Security', path: '/quantum' },
      { label: 'Quantum Networking', path: '/quantum' },
      { label: 'Quantum Research', path: '/quantum' }
    ],
    'AI': [
      { label: 'AI Agents', path: '/ai' },
      { label: 'Enterprise AI', path: '/ai' },
      { label: 'Automation Systems', path: '/ai' },
      { label: 'AI APIs', path: '/ai' },
      { label: 'Predictive Intelligence', path: '/ai' }
    ],
    'Telecom': [
      { label: '4G', path: '/telecom' },
      { label: '5G', path: '/telecom' },
      { label: '6G', path: '/telecom' },
      { label: 'NTN', path: '/telecom' },
      { label: 'Private Networks', path: '/telecom' }
    ],
    'Security': [
      { label: 'Cybersecurity', path: '/security' },
      { label: 'AI Security', path: '/security' },
      { label: 'Network Security', path: '/security' },
      { label: 'Cloud Security', path: '/security' }
    ]
  };

  return (
    <div 
      style={{
        position: 'fixed',
        top: '80px', // Below the main navbar which is roughly 80px tall
        left: 0,
        right: 0,
        zIndex: 90,
        backgroundColor: isScrolled ? 'rgba(10, 10, 10, 0.95)' : 'transparent',
        backdropFilter: isScrolled ? 'blur(12px)' : 'none',
        borderBottom: '1px solid rgba(255,255,255,0.05)',
        transition: 'all 0.3s ease'
      }}
      onMouseLeave={() => setActiveMenu(null)}
    >
      <div className="container" style={{ display: 'flex', justifyContent: 'center', gap: '3rem' }}>
        {techLinks.map((link) => (
          <div 
            key={link.name}
            onMouseEnter={() => setActiveMenu(megaMenus[link.name] ? link.name : null)}
          >
            <Link to={link.path} className="tech-nav-link">
              {link.name}
            </Link>
          </div>
        ))}
      </div>

      <AnimatePresence>
        {activeMenu && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="mega-menu-container"
          >
            <div className="mega-menu-content">
              <div style={{ flex: 1 }}>
                <h3 style={{ color: '#00D4FF', marginBottom: '1.5rem', fontSize: '0.85rem', letterSpacing: '2px' }}>
                  {activeMenu.toUpperCase()} SOLUTIONS
                </h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }}>
                  {megaMenus[activeMenu].map((item) => (
                    <Link 
                      key={item.label} 
                      to={item.path} 
                      className="mega-menu-item"
                      onClick={() => setActiveMenu(null)}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
              <div style={{ flex: '0 0 300px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(255,255,255,0.02)', borderRadius: '8px', padding: '2rem', textAlign: 'center' }}>
                <div>
                  <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'rgba(0, 212, 255, 0.1)', margin: '0 auto 1rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#00D4FF' }} />
                  </div>
                  <h4 style={{ fontSize: '1rem', marginBottom: '0.5rem' }}>Explore {activeMenu}</h4>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Discover our enterprise-grade {activeMenu.toLowerCase()} capabilities.</p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default TechNav;

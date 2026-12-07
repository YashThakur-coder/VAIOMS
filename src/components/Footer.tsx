import React from 'react';
import { Link } from 'react-router-dom';
import Logo from './Logo';

const Footer: React.FC = () => {
  return (
    <footer style={{ borderTop: '1px solid rgba(255,255,255,0.05)', backgroundColor: 'var(--bg-color)', paddingTop: '4rem', paddingBottom: '2rem' }}>
      <div className="container">
        <div className="vaimos-footer-grid">
          
          <div className="vaimos-footer-brand">
            <Link to="/" className="nav-logo" aria-label="VAIMOS Home" style={{ marginBottom: '1.5rem', display: 'inline-flex', alignItems: 'center', textDecoration: 'none' }}>
              <Logo style={{ height: '36px', width: 'auto' }} variant="horizontal" />
            </Link>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', lineHeight: 1.6, maxWidth: '400px' }}>
              Engineering the future of AI, Telecom & Robotics. Building intelligent, scalable infrastructure for next-generation industries.
            </p>
          </div>
          
          <div>
            <h4 style={{ marginBottom: '1.5rem', color: 'var(--text-secondary)', fontSize: '0.75rem', letterSpacing: '2px', textTransform: 'uppercase' }}>Solutions</h4>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
              <li><Link to="/ai" style={{ transition: 'color 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.color = '#00D4FF'} onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}>AI Systems</Link></li>
              <li><Link to="/telecom" style={{ transition: 'color 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.color = '#00D4FF'} onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}>Telecom</Link></li>
              <li><Link to="/robotics" style={{ transition: 'color 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.color = '#00D4FF'} onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}>Robotics</Link></li>
            </ul>
          </div>

          <div>
            <h4 style={{ marginBottom: '1.5rem', color: 'var(--text-secondary)', fontSize: '0.75rem', letterSpacing: '2px', textTransform: 'uppercase' }}>Company</h4>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
              <li><Link to="/company" style={{ transition: 'color 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.color = '#00D4FF'} onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}>About</Link></li>
              <li><Link to="/contact" style={{ transition: 'color 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.color = '#00D4FF'} onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}>Contact Us / Support</Link></li>
              <li><a href="#" style={{ transition: 'color 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.color = '#00D4FF'} onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}>www.vaioms.com</a></li>
            </ul>
          </div>

        </div>
        
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', color: 'var(--text-secondary)', fontSize: '0.75rem', letterSpacing: '1px', textTransform: 'uppercase' }}>
          <p>© 2025 VAIOMS GLOBAL. ALL RIGHTS RESERVED.</p>
          <div>
            INNOVATION · SCALE · TRUST
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

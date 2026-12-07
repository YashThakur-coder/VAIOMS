import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Logo from './Logo';
import {
  MAIN_NAV_LINKS,
  TECH_CATEGORIES,
  UNIFIED_CONTACT_LINK,
} from '../data/navigation';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [drawerPath, setDrawerPath] = useState<string | null>(null);
  const [expandedState, setExpandedState] = useState<{ name: string; path: string } | null>(null);
  const location = useLocation();

  const mobileMenuOpen = drawerPath === location.pathname;
  const expandedCategory =
    expandedState?.path === location.pathname ? expandedState.name : null;

  const setMobileMenuOpen = (open: boolean) => {
    setDrawerPath(open ? location.pathname : null);
    if (!open) {
      setExpandedState(null);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile drawer on Escape
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDrawerPath(null);
        setExpandedState(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const isNavLinkActive = (path: string, matchPaths?: string[]) => {
    if (matchPaths && matchPaths.includes(location.pathname)) {
      return true;
    }
    return path !== '/' && location.pathname === path;
  };

  const isContactActive = UNIFIED_CONTACT_LINK.matchPaths.includes(location.pathname);

  const toggleMobileCategory = (name: string) => {
    setExpandedState((prev) =>
      prev?.path === location.pathname && prev.name === name
        ? null
        : { name, path: location.pathname }
    );
  };

  return (
    <nav
      aria-label="Primary Navigation"
      className={`vaimos-navbar ${isScrolled || mobileMenuOpen ? 'is-scrolled' : ''}`}
    >
      <div className="vaimos-nav-inner">
        <Link to="/" className="nav-logo" aria-label="VAIMOS Home">
          <Logo className="vaimos-nav-logo-svg" variant="horizontal" />
        </Link>

        {/* Desktop & Laptop Single-Line Navigation */}
        <div className="vaimos-desktop-nav">
          <ul className="vaimos-nav-list">
            {MAIN_NAV_LINKS.map((link) => {
              const active = isNavLinkActive(link.path, link.matchPaths);
              return (
                <li key={link.name} className="vaimos-nav-item">
                  <Link
                    to={link.path}
                    className={`vaimos-nav-link ${active ? 'is-active' : ''}`}
                    aria-current={active ? 'page' : undefined}
                  >
                    {link.name}
                  </Link>
                </li>
              );
            })}
          </ul>

          <Link
            to={UNIFIED_CONTACT_LINK.path}
            className={`btn-cyan-solid vaimos-nav-cta ${isContactActive ? 'is-active' : ''}`}
            aria-current={isContactActive ? 'page' : undefined}
          >
            {UNIFIED_CONTACT_LINK.label}
          </Link>
        </div>

        {/* Tablet & Mobile Menu Toggle */}
        <button
          type="button"
          className="vaimos-mobile-toggle"
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileMenuOpen}
          aria-controls="vaimos-mobile-drawer"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Tablet & Mobile Click/Tap Expandable Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="vaimos-mobile-drawer"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="vaimos-mobile-drawer"
          >
            <div className="vaimos-mobile-section-label">Navigation</div>
            <div className="vaimos-mobile-links">
              {MAIN_NAV_LINKS.map((link) => {
                const active = isNavLinkActive(link.path, link.matchPaths);
                return (
                  <Link
                    key={link.name}
                    to={link.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`vaimos-mobile-link ${active ? 'is-active' : ''}`}
                  >
                    <span>{link.name}</span>
                    <ArrowRight size={14} className="vaimos-mobile-link-arrow" />
                  </Link>
                );
              })}
            </div>

            <div className="vaimos-mobile-section-label" style={{ marginTop: '1.25rem' }}>
              Platforms &amp; Domains
            </div>
            <div className="vaimos-mobile-accordions">
              {TECH_CATEGORIES.map((category) => {
                const isExpanded = expandedCategory === category.name;
                const isCatActive = location.pathname === category.path;
                return (
                  <div key={category.name} className="vaimos-mobile-accordion">
                    <button
                      type="button"
                      className={`vaimos-mobile-accordion-trigger ${isExpanded ? 'is-open' : ''} ${isCatActive ? 'is-active' : ''}`}
                      aria-expanded={isExpanded}
                      onClick={() => toggleMobileCategory(category.name)}
                    >
                      <span>{category.name}</span>
                      <ChevronDown
                        size={16}
                        className={`vaimos-mobile-accordion-chevron ${isExpanded ? 'is-rotated' : ''}`}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                          style={{ overflow: 'hidden' }}
                        >
                          <div className="vaimos-mobile-submenu">
                            <Link
                              to={category.path}
                              onClick={() => setMobileMenuOpen(false)}
                              className="vaimos-mobile-sublink is-overview"
                            >
                              Explore {category.name}
                              <ArrowRight size={13} />
                            </Link>
                            {category.items.map((item) => (
                              <Link
                                key={item.label}
                                to={item.path}
                                onClick={() => setMobileMenuOpen(false)}
                                className="vaimos-mobile-sublink"
                              >
                                {item.label}
                              </Link>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

            <div className="vaimos-mobile-cta-wrap">
              <Link
                to={UNIFIED_CONTACT_LINK.path}
                onClick={() => setMobileMenuOpen(false)}
                className="btn-cyan-solid vaimos-mobile-cta"
              >
                {UNIFIED_CONTACT_LINK.label}
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;

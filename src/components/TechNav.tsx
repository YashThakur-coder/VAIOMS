import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ArrowRight } from 'lucide-react';
import { TECH_CATEGORIES } from '../data/navigation';

const TechNav: React.FC = () => {
  const [activeMenuState, setActiveMenuState] = useState<{ name: string; path: string } | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const closeTimerRef = useRef<number | null>(null);
  const lastPointerTypeRef = useRef<string>('mouse');
  const navRef = useRef<HTMLDivElement | null>(null);
  const location = useLocation();

  const activeMenu =
    activeMenuState?.path === location.pathname ? activeMenuState.name : null;

  const setActiveMenu = (name: string | null) => {
    setActiveMenuState(name ? { name, path: location.pathname } : null);
  };

  const clearCloseTimer = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const openMenu = (name: string) => {
    clearCloseTimer();
    setActiveMenuState({ name, path: location.pathname });
  };

  const scheduleClose = () => {
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setActiveMenuState(null);
      closeTimerRef.current = null;
    }, 110);
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearCloseTimer();
    };
  }, []);

  // Close dropdown on Escape or outside click/tap
  useEffect(() => {
    if (!activeMenu) return;

    const handlePointerDownOutside = (e: PointerEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        clearCloseTimer();
        setActiveMenuState(null);
      }
    };

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        clearCloseTimer();
        setActiveMenuState(null);
      }
    };

    document.addEventListener('pointerdown', handlePointerDownOutside);
    window.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDownOutside);
      window.removeEventListener('keydown', handleEscape);
    };
  }, [activeMenu]);

  const handleTriggerPointerDown = (e: React.PointerEvent) => {
    lastPointerTypeRef.current = e.pointerType || 'mouse';
  };

  const handleTriggerClick = (e: React.MouseEvent, categoryName: string) => {
    // On touch/pen devices, first tap opens the dropdown instead of immediately navigating
    const isTouchDevice =
      lastPointerTypeRef.current === 'touch' ||
      (typeof window !== 'undefined' && window.matchMedia('(hover: none)').matches);

    if (isTouchDevice && activeMenu !== categoryName) {
      e.preventDefault();
      openMenu(categoryName);
      return;
    }

    clearCloseTimer();
    setActiveMenu(null);
  };

  const handleItemKeyDown = (e: React.KeyboardEvent<HTMLLIElement>, categoryName: string) => {
    const menuItems = Array.from(
      e.currentTarget.querySelectorAll<HTMLAnchorElement>('[role="menuitem"]')
    );
    const trigger = e.currentTarget.querySelector<HTMLAnchorElement>('.tech-nav-link');

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (activeMenu !== categoryName) {
        openMenu(categoryName);
        window.requestAnimationFrame(() => {
          const first = e.currentTarget.querySelector<HTMLAnchorElement>('[role="menuitem"]');
          first?.focus();
        });
        return;
      }
      const currentIdx = menuItems.indexOf(document.activeElement as HTMLAnchorElement);
      const nextIdx = currentIdx < 0 ? 0 : (currentIdx + 1) % menuItems.length;
      menuItems[nextIdx]?.focus();
    } else if (e.key === 'ArrowUp' && activeMenu === categoryName && menuItems.length > 0) {
      e.preventDefault();
      const currentIdx = menuItems.indexOf(document.activeElement as HTMLAnchorElement);
      if (currentIdx <= 0) {
        trigger?.focus();
      } else {
        menuItems[currentIdx - 1]?.focus();
      }
    } else if (e.key === 'Escape' && activeMenu === categoryName) {
      e.preventDefault();
      clearCloseTimer();
      setActiveMenu(null);
      trigger?.focus();
    }
  };

  const handleItemBlur = (e: React.FocusEvent<HTMLLIElement>) => {
    const nextFocused = e.relatedTarget as Node | null;
    if (!nextFocused || !e.currentTarget.contains(nextFocused)) {
      scheduleClose();
    }
  };

  return (
    <div
      ref={navRef}
      className={`tech-nav-bar ${isScrolled || activeMenu ? 'is-solid' : ''}`}
      onMouseLeave={scheduleClose}
    >
      {/* SpaceX-inspired subtle top-down gradient scrim while a dropdown is active */}
      <AnimatePresence>
        {activeMenu && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="tech-nav-backdrop"
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

      <div className="tech-nav-inner">
        <ul className="tech-nav-list">
          {TECH_CATEGORIES.map((category, index) => {
            const isOpen = activeMenu === category.name;
            const isRouteActive = location.pathname === category.path;
            const slug = category.name.toLowerCase().replace(/\s+/g, '-');
            const isLast = index === TECH_CATEGORIES.length - 1;

            return (
              <li
                key={category.name}
                className="tech-nav-item"
                onMouseEnter={() => openMenu(category.name)}
                onMouseLeave={scheduleClose}
                onFocus={() => openMenu(category.name)}
                onBlur={handleItemBlur}
                onKeyDown={(e) => handleItemKeyDown(e, category.name)}
              >
                <Link
                  to={category.path}
                  className={`tech-nav-link ${isOpen ? 'is-open' : ''} ${isRouteActive ? 'is-active' : ''}`}
                  aria-haspopup="menu"
                  aria-expanded={isOpen}
                  aria-controls={`tech-dropdown-${slug}`}
                  onPointerDown={handleTriggerPointerDown}
                  onClick={(e) => handleTriggerClick(e, category.name)}
                >
                  <span>{category.name}</span>
                  <ChevronDown
                    size={13}
                    className={`tech-nav-chevron ${isOpen ? 'is-rotated' : ''}`}
                    aria-hidden="true"
                  />
                </Link>

                {/* SpaceX-style vertical dropdown anchored directly beneath parent category */}
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      id={`tech-dropdown-${slug}`}
                      role="menu"
                      aria-label={`${category.name} submenu`}
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                      className={`tech-dropdown-bridge ${isLast ? 'is-right-edge' : ''}`}
                      onMouseEnter={() => openMenu(category.name)}
                      onMouseLeave={scheduleClose}
                    >
                      <div className="tech-dropdown-panel">
                        <div className="tech-dropdown-header">
                          <span className="tech-dropdown-tagline">{category.tagline}</span>
                          <Link
                            to={category.path}
                            className="tech-dropdown-overview"
                            role="menuitem"
                            onClick={() => {
                              clearCloseTimer();
                              setActiveMenu(null);
                            }}
                          >
                            Overview
                            <ArrowRight size={11} aria-hidden="true" />
                          </Link>
                        </div>

                        <div className="tech-dropdown-items">
                          {category.items.map((item) => (
                            <Link
                              key={item.label}
                              to={item.path}
                              role="menuitem"
                              className="tech-dropdown-item"
                              onClick={() => {
                                clearCloseTimer();
                                setActiveMenu(null);
                              }}
                            >
                              <span>{item.label}</span>
                              <ArrowRight
                                size={12}
                                className="tech-dropdown-item-arrow"
                                aria-hidden="true"
                              />
                            </Link>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
};

export default TechNav;

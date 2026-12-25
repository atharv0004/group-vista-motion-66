import { useState, useEffect, useCallback } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Menu, X } from 'lucide-react';
import logo from '@/assets/logo.png';
import './Navbar.css';

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'Logistics', to: '/logistics' },
  { label: 'Enterprises', to: '/enterprises' },
  { label: 'Enviro Solutions', to: '/enviro' },
  { label: 'About Us', to: '/about' },
  { label: 'Contact Us', to: '/contact' },
] as const;

const SCROLL_DISTANCE = 170;

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isDesktop, setIsDesktop] = useState(
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  );
  const location = useLocation();
  const { scrollY } = useScroll();

  const isHome = location.pathname === '/';

  // Continuous 1:1 scroll transforms on Homepage:
  // Header blends with warm beige hero at scrollY=0, then transitions smoothly to crisp #FFFFFF on scroll
  const whiteBgOpacity = useTransform(scrollY, [0, SCROLL_DISTANCE], [0, 1]);
  const logoScaleDesktop = useTransform(scrollY, [0, SCROLL_DISTANCE], [2.2, 1]);
  const logoScaleMobile = useTransform(scrollY, [0, SCROLL_DISTANCE], [1.95, 1]);
  const logoYDesktop = useTransform(scrollY, [0, SCROLL_DISTANCE], [14, 0]);
  const logoYMobile = useTransform(scrollY, [0, SCROLL_DISTANCE], [12, 0]);

  const toggleMenu = useCallback(() => setIsOpen((prev) => !prev), []);
  const closeMenu = useCallback(() => setIsOpen(false), []);

  useEffect(() => {
    const onResize = () => setIsDesktop(window.innerWidth >= 1024);
    onResize();
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  return (
    <header>
      {/* Fixed Top Bar — blends with bg-muted hero at top, transitions smoothly to solid #FFFFFF on scroll */}
      <div
        className={`fixed top-0 left-0 right-0 z-[9910] h-[5.5rem] ${
          isHome ? 'bg-muted' : 'bg-[#FFFFFF]'
        }`}
      >
        {/* Solid #FFFFFF docked header layer + border/shadow */}
        <motion.div
          aria-hidden="true"
          style={{ opacity: isHome ? whiteBgOpacity : 1 }}
          className="pointer-events-none absolute inset-0 bg-[#FFFFFF] border-b border-border/80 shadow-[0_4px_24px_rgba(0,0,0,0.06)]"
        />

        <div className="site-container relative z-10 flex h-full items-center justify-between gap-6">
          {/* Single Physical Transparent Logo — glides smoothly from Hero into top-left header */}
          <motion.div
            style={
              isHome
                ? {
                    scale: isDesktop ? logoScaleDesktop : logoScaleMobile,
                    y: isDesktop ? logoYDesktop : logoYMobile,
                    transformOrigin: 'top left',
                    opacity: isOpen ? 0 : 1,
                  }
                : {
                    scale: 1,
                    y: 0,
                    opacity: isOpen ? 0 : 1,
                  }
            }
            className="shrink-0 will-change-transform transition-opacity duration-200"
          >
            <Link to="/" aria-label="Economic Group home" className="flex items-center">
              <img
                src={logo}
                alt="Economic Group"
                className="h-16 sm:h-[72px] lg:h-[76px] w-auto object-contain"
              />
            </Link>
          </motion.div>

          {/* Desktop Navigation — bigger, bold, ALL CAPS */}
          <nav aria-label="Main navigation" className="hidden items-center gap-7 xl:gap-9 lg:flex">
            {navItems.map((item) => {
              const isActive = location.pathname === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`relative py-2 text-sm xl:text-[15px] font-bold uppercase tracking-wider whitespace-nowrap transition-colors duration-200 ${
                    isActive
                      ? 'text-primary after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:bg-gold'
                      : 'text-foreground/85 hover:text-primary'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA + Mobile Spacer */}
          <div className="flex items-center gap-3">
            <Link to="/contact" className="button-primary hidden uppercase tracking-wider lg:inline-flex">
              Get a Consultation <ArrowRight size={16} />
            </Link>
            <div className="h-12 w-12 lg:hidden" aria-hidden="true" />
          </div>
        </div>
      </div>

      {/* Fixed Borderless Hamburger / Close Button (always above circular overlay) */}
      <button
        type="button"
        onClick={toggleMenu}
        aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={isOpen}
        className="nv_menu-btn lg:hidden text-primary"
      >
        {isOpen ? (
          <X className="w-7 h-7" strokeWidth={2.5} />
        ) : (
          <Menu className="w-7 h-7" strokeWidth={2.5} />
        )}
      </button>

      {/* Circular Reveal Fullscreen Mobile Menu (solid #FFFFFF) */}
      <div className={`nv_wrapper lg:hidden ${isOpen ? 'active' : ''}`} aria-hidden={!isOpen}>
        <div className="mb-4">
          <img
            src={logo}
            alt="Economic Group"
            className="h-24 w-auto object-contain mx-auto"
          />
        </div>
        <nav aria-label="Mobile navigation" className="w-full">
          <ul>
            {navItems.map((item) => {
              const isActive = location.pathname === item.to;
              return (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    onClick={closeMenu}
                    className={`nv_link uppercase ${isActive ? 'is-active' : ''}`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
            <li className="pt-4">
              <Link
                to="/contact"
                onClick={closeMenu}
                className="button-primary px-8 py-4 text-sm uppercase tracking-wider"
              >
                Get a Consultation <ArrowRight size={16} />
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;

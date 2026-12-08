'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { motion, useMotionValueEvent, useReducedMotion, useScroll } from 'framer-motion';
import { Menu } from 'lucide-react';
import Logo from '@/components/ui/Logo';
import Button from '@/components/ui/Button';
import SectionLink from '@/components/ui/SectionLink';
import MobileMenu from './MobileMenu';
import useActiveSection from './useActiveSection';
import { features, navigation, site } from '@/data/site';
import { EASE } from '@/lib/motion';
import styles from './Header.module.css';

const sectionIds = navigation.map((item) => item.id);

/* Entrance: the bar drops in, then its contents follow one after another */
const bar = {
  hidden: { y: -40, opacity: 0 },
  shown: { y: 0, opacity: 1, transition: { duration: 0.8, ease: EASE, staggerChildren: 0.06, delayChildren: 0.2 } },
};
const piece = {
  hidden: { y: -10, opacity: 0 },
  shown: { y: 0, opacity: 1, transition: { duration: 0.5, ease: EASE } },
};

export default function Header() {
  const pathname = usePathname();
  const isHome = pathname === '/';
  const scrolledSection = useActiveSection(sectionIds, isHome);
  const active = isHome ? scrolledSection : pathname.split('/')[1];
  const reduce = useReducedMotion();

  const [menuOpen, setMenuOpen] = useState(false);
  const [hovered, setHovered] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const toggleRef = useRef(null);

  // Compact + more solid once the page has moved; tuck away while scrolling down
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, 'change', (y) => {
    const previous = scrollY.getPrevious() ?? 0;
    setScrolled(y > 24);
    setHidden(!reduce && y > 320 && y > previous + 2);
    if (y < previous - 2) setHidden(false);
  });

  const closeMenu = useCallback((restoreFocus = false) => {
    document.body.style.overflow = '';
    setMenuOpen(false);
    if (restoreFocus) toggleRef.current?.focus({ preventScroll: true });
  }, []);

  useEffect(() => closeMenu(), [pathname, closeMenu]);

  // The glass pill sits behind the hovered link, or the current one
  const highlighted = hovered ?? active;

  return (
    <>
      <motion.header
        className={`${styles.header} ${scrolled ? styles.scrolled : ''} ${hidden && !menuOpen ? styles.hidden : ''}`}
        data-reveal
        variants={bar}
        initial="hidden"
        animate="shown"
        onFocusCapture={() => setHidden(false)}
      >
        <div className={styles.inner}>
          <motion.div variants={piece} className={styles.brandWrap}>
            <SectionLink id="home" className={styles.brand} aria-label={`${site.name}, home`}>
              <Logo />
            </SectionLink>
          </motion.div>

          <nav className={styles.nav} aria-label="Main">
            <ul className={styles.list} onMouseLeave={() => setHovered(null)}>
              {navigation.map((item) => {
                const isActive = active === item.id;
                return (
                  <motion.li key={item.id} variants={piece}>
                    <SectionLink
                      id={item.id}
                      className={`${styles.link} ${isActive ? styles.active : ''}`}
                      aria-current={isActive ? (isHome ? 'location' : 'page') : undefined}
                      onMouseEnter={() => setHovered(item.id)}
                      onFocus={() => setHovered(item.id)}
                      onBlur={() => setHovered(null)}
                    >
                      {highlighted === item.id && (
                        <motion.span
                          layoutId="nav-pill"
                          className={styles.pill}
                          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                          aria-hidden="true"
                        />
                      )}
                      <span className={styles.label}>{item.label}</span>
                    </SectionLink>
                  </motion.li>
                );
              })}
            </ul>
          </nav>

          {features.showConsultationCta && (
            <motion.div variants={piece} className={styles.ctaWrap}>
              <Button section="contact" variant="navy" className={styles.cta}>
                Contact Us
              </Button>
            </motion.div>
          )}

          <motion.button
            variants={piece}
            ref={toggleRef}
            type="button"
            className={styles.toggle}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label="Open menu"
            onClick={() => setMenuOpen(true)}
          >
            <Menu size={22} strokeWidth={1.6} aria-hidden="true" />
          </motion.button>
        </div>
      </motion.header>

      <MobileMenu open={menuOpen} active={active} onClose={closeMenu} />
    </>
  );
}

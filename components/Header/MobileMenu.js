'use client';

import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import Button from '@/components/ui/Button';
import SectionLink from '@/components/ui/SectionLink';
import { features, navigation, site } from '@/data/site';
import { EASE } from '@/lib/motion';
import styles from './MobileMenu.module.css';

const FOCUSABLE = 'a[href], button:not([disabled])';
const DESKTOP_QUERY = '(min-width: 961px)';

export default function MobileMenu({ open, active, onClose }) {
  const panelRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    document.body.style.overflow = 'hidden';
    panelRef.current?.querySelector(FOCUSABLE)?.focus();

    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose(true);
      if (event.key !== 'Tab' || !panelRef.current) return;
      // Keep keyboard focus inside the open menu.
      const items = panelRef.current.querySelectorAll(FOCUSABLE);
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    const desktop = window.matchMedia(DESKTOP_QUERY);
    const onResize = () => desktop.matches && onClose();

    document.addEventListener('keydown', onKeyDown);
    desktop.addEventListener('change', onResize);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKeyDown);
      desktop.removeEventListener('change', onResize);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="menu"
          className={styles.root}
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 1, transition: { duration: 0.45 } }}
        >
          <motion.div
            className={styles.backdrop}
            onClick={() => onClose(true)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            aria-hidden="true"
          />
          <motion.div
            id="mobile-menu"
            ref={panelRef}
            className={styles.panel}
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.45, ease: EASE }}
          >
            <div className={styles.top}>
              <span>{site.shortName}</span>
              <button type="button" className={styles.close} onClick={() => onClose(true)} aria-label="Close menu">
                <X size={26} strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>
            <nav aria-label="Mobile">
              <ul>
                {navigation.map((item) => (
                  <li key={item.id}>
                    <SectionLink
                      id={item.id}
                      className={`${styles.link} ${active === item.id ? styles.active : ''}`}
                      aria-current={active === item.id ? 'location' : undefined}
                      onClick={() => onClose()}
                    >
                      {item.label}
                    </SectionLink>
                  </li>
                ))}
              </ul>
            </nav>
            {features.showConsultationCta && (
              <Button section="contact" className={styles.cta} onClick={() => onClose()}>
                Book a Consultation
              </Button>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

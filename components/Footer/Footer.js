'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import Logo from '@/components/ui/Logo';
import { services } from '@/data/services';
import { site } from '@/data/site';
import { EASE } from '@/lib/motion';
import styles from './Footer.module.css';

/* Turns a real phone number or email into a link; placeholders stay as plain text. */
const isPlaceholder = (value) => value.startsWith('[');

/* Fades and lifts in when the footer scrolls into view */
const enter = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.8, ease: EASE, delay },
});

export default function Footer() {
  const { addressLines, phone, email } = site.contact;

  return (
    <footer id="contact" className={styles.footer}>
      {/* Decoration: drifting dot grid and two slow-moving lights */}
      <div className={styles.dots} aria-hidden="true" />
      <div className={`${styles.light} ${styles.lightA}`} aria-hidden="true" />
      <div className={`${styles.light} ${styles.lightB}`} aria-hidden="true" />

      <div className={`container ${styles.inner}`}>
        {/* Office details and services */}
        <div className={styles.columns}>
          <motion.div className={styles.office} {...enter(0.1)}>
            <Logo onDark />
            <ul className={styles.contact}>
              <li>
                <span className={styles.label}>Address</span>
                <address>
                  {addressLines.map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                </address>
              </li>
              <li>
                <span className={styles.label}>Phone</span>
                {isPlaceholder(phone) ? (
                  <span>{phone}</span>
                ) : (
                  <a href={`tel:${phone.replace(/[^+\d]/g, '')}`}>{phone}</a>
                )}
              </li>
              <li>
                <span className={styles.label}>Email</span>
                {isPlaceholder(email) ? <span>{email}</span> : <a href={`mailto:${email}`}>{email}</a>}
              </li>
            </ul>
          </motion.div>

          <motion.nav aria-labelledby="footer-services" {...enter(0.2)}>
            <h2 id="footer-services" className={styles.heading}>
              Services
            </h2>
            <ul className={styles.links}>
              {services.map((service) => (
                <li key={service.slug}>
                  <Link href={`/services/${service.slug}`}>{service.title}</Link>
                </li>
              ))}
            </ul>
          </motion.nav>
        </div>
      </div>
    </footer>
  );
}

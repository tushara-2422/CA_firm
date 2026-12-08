'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import Button from '@/components/ui/Button';
import { images } from '@/data/images';
import { features } from '@/data/site';
import { EASE } from '@/lib/motion';
import styles from './Hero.module.css';

/* Phrases the coloured part of the headline cycles through */
const PHRASES = ['Financial Clarity', 'Accurate Accounts', 'Timely Tax Filings', 'Confident Decisions'];

/* Five photographs, tallest in the middle; "drift" is how far each moves while scrolling */
const gallery = [
  { image: images.hero, size: 'outer', drift: 40 },
  { image: images.accounting, size: 'inner', drift: 80 },
  { image: images.heroPortrait, size: 'center', drift: 0 },
  { image: images.advisory, size: 'inner', drift: 80 },
  { image: images.incomeTax, size: 'outer', drift: 40 },
];

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 22 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, ease: EASE, delay },
});

/* Types a phrase, pauses, deletes it, then moves to the next one */
function useTypewriter(phrases, { typeSpeed = 75, deleteSpeed = 40, hold = 2200, startDelay = 600 } = {}) {
  const reduceMotion = useReducedMotion();
  const [state, setState] = useState({ index: 0, count: 0, deleting: false, started: false });

  useEffect(() => {
    if (reduceMotion) return undefined;
    const { index, count, deleting, started } = state;
    const phrase = phrases[index];
    let delay;
    let next;

    if (!started) {
      delay = startDelay;
      next = { ...state, started: true };
    } else if (!deleting && count < phrase.length) {
      delay = typeSpeed;
      next = { ...state, count: count + 1 };
    } else if (!deleting) {
      delay = hold;
      next = { ...state, deleting: true };
    } else if (count > 0) {
      delay = deleteSpeed;
      next = { ...state, count: count - 1 };
    } else {
      delay = 350;
      next = { ...state, index: (index + 1) % phrases.length, deleting: false };
    }

    const timer = setTimeout(() => setState(next), delay);
    return () => clearTimeout(timer);
  }, [deleteSpeed, hold, phrases, reduceMotion, startDelay, state, typeSpeed]);

  if (reduceMotion) return { text: phrases[0], full: phrases[0] };
  const phrase = phrases[state.index];
  return { text: phrase.slice(0, state.count), full: phrase };
}

function Photo({ item, index, progress }) {
  const y = useTransform(progress, [0, 1], [0, -item.drift]);
  return (
    <motion.div className={`${styles.frame} ${styles[item.size]}`} style={{ y }}>
      <motion.div
        className={styles.photo}
        data-reveal
        initial={{ opacity: 0, y: 80 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.1, ease: EASE, delay: 0.35 + Math.abs(index - 2) * 0.12 }}
      >
        <Image
          src={item.image.src}
          alt={item.image.alt}
          fill
          priority={item.size === 'center'}
          sizes="(max-width: 700px) 40vw, 22vw"
          className={styles.cover}
        />
      </motion.div>
    </motion.div>
  );
}

export default function Hero() {
  const { text: typed, full } = useTypewriter(PHRASES);
  const galleryRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: galleryRef, offset: ['start end', 'end start'] });

  return (
    <section id="home" className={styles.hero} aria-labelledby="hero-title">
      <div className={`container ${styles.content}`}>
        <motion.h1 id="hero-title" className={styles.title} data-reveal {...fade(0)}>
          Your Trusted Guide to{' '}
          <span className={styles.typedWrap}>
            {/* Full text for screen readers; the typed copy is visual only */}
            <span className="sr-only">{PHRASES[0]}</span>
            <span className={styles.typed} aria-hidden="true">
              {typed}
              <span className={styles.caret} />
            </span>
            {/* Reserves the current phrase width so the line does not jump while typing */}
            <span className={styles.ghost} aria-hidden="true">
              {full}
            </span>
          </span>
        </motion.h1>

        <motion.p className={styles.lead} data-reveal {...fade(0.12)}>
          Accounting, taxation, audit and advisory for businesses and individuals. Accurate books, filings on time and
          advice explained in plain language.
        </motion.p>

        {features.showConsultationCta && (
          <motion.div className={styles.actions} data-reveal {...fade(0.22)}>
            <Button section="contact" variant="navy">
              Book a Consultation
            </Button>
          </motion.div>
        )}
      </div>

      {/* ---------- Photo gallery ---------- */}
      <div ref={galleryRef} className={styles.gallery}>
        {gallery.map((item, i) => (
          <Photo key={item.image.src} item={item} index={i} progress={scrollYProgress} />
        ))}
      </div>
    </section>
  );
}

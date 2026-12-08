'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import Reveal from '@/components/ui/Reveal';
import { services } from '@/data/services';
import { EASE } from '@/lib/motion';
import styles from './Services.module.css';

/* Short word shown in the vertical pill on each card */
const pillLabels = {
  'accounting-bookkeeping': 'Records',
  taxation: 'Tax',
  'audit-assurance': 'Assurance',
  'business-financial-advisory': 'Advisory',
  'business-registration': 'Setup',
  'corporate-compliance': 'Compliance',
};

const R = 14; // corner radius of the connector bends

/*
 * Builds one dashed connector between two cards (coordinates relative to the list).
 * Side by side: leave from the facing side of the first card, run across, then
 * turn down into the top of the next card. Stacked: drop straight down.
 */
function connectorPath(a, b) {
  const aCx = a.x + a.w / 2;
  const bCx = b.x + b.w / 2;

  if (b.x >= a.x + a.w - 1 || b.x + b.w <= a.x + 1) {
    const goingRight = bCx > aCx;
    const sx = goingRight ? a.x + a.w + 12 : a.x - 12;
    const sy = a.y + a.h / 2;
    const ty = b.y - 10;
    const dir = goingRight ? 1 : -1;
    return {
      d: `M ${sx} ${sy} H ${bCx - dir * R} Q ${bCx} ${sy} ${bCx} ${sy + R} V ${ty}`,
      end: { x: bCx, y: ty },
    };
  }

  const x = Math.max(a.x, b.x) + 40;
  return { d: `M ${x} ${a.y + a.h + 8} V ${b.y - 10}`, end: { x, y: b.y - 10 } };
}

export default function Services() {
  const listRef = useRef(null);
  const [paths, setPaths] = useState([]);

  // Measure the cards and redraw the connectors whenever the layout changes
  useEffect(() => {
    const list = listRef.current;
    if (!list) return undefined;

    const measure = () => {
      const cards = [...list.querySelectorAll('[data-card]')].map((el) => ({
        x: el.offsetLeft,
        y: el.offsetTop,
        w: el.offsetWidth,
        h: el.offsetHeight,
      }));
      setPaths(cards.slice(1).map((card, i) => connectorPath(cards[i], card)));
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(list);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="services" className={styles.section} aria-labelledby="services-title">
      <div className="container">
        <div className={styles.head}>
          <Reveal>
            <h2 id="services-title" className="h-section">
              Tailored Services for <em>Every Need</em>
            </h2>
          </Reveal>
        </div>

        <div ref={listRef} className={styles.flow}>
          {/* Dashed connectors, drawn in as the section scrolls into view */}
          <svg className={styles.lines} aria-hidden="true">
            {paths.map((p, i) => (
              <motion.g key={i} initial="hidden" whileInView="shown" viewport={{ once: true, amount: 0.5 }}>
                <mask id={`service-line-${i}`} maskUnits="userSpaceOnUse">
                  <motion.path
                    d={p.d}
                    fill="none"
                    stroke="#fff"
                    strokeWidth="4"
                    variants={{ hidden: { pathLength: 0 }, shown: { pathLength: 1 } }}
                    transition={{ duration: 1.1, ease: EASE, delay: 0.3 }}
                  />
                </mask>
                <path d={p.d} className={styles.line} mask={`url(#service-line-${i})`} />
                <motion.path
                  d={`M ${p.end.x - 5} ${p.end.y - 6} L ${p.end.x} ${p.end.y} L ${p.end.x + 5} ${p.end.y - 6}`}
                  className={styles.arrow}
                  variants={{ hidden: { opacity: 0 }, shown: { opacity: 1 } }}
                  transition={{ duration: 0.4, delay: 1.3 }}
                />
              </motion.g>
            ))}
          </svg>

          <ol className={styles.list}>
            {services.map((service, i) => (
              <motion.li
                key={service.slug}
                data-card
                data-reveal
                className={`${styles.card} ${i % 2 ? styles.alt : ''}`}
                style={{ '--i': i }}
                initial={{ opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '0px 0px -10% 0px' }}
                transition={{ duration: 0.8, ease: EASE }}
              >
                <span className={styles.pill}>{pillLabels[service.slug] ?? 'Service'}</span>

                <div className={styles.body}>
                  <div className={styles.top}>
                    <h3 className={styles.title}>
                      <Link href={`/services/${service.slug}`}>{service.title}</Link>
                    </h3>
                  </div>
                  <p className={styles.summary}>{service.summary}</p>
                  <p className={styles.items}>{service.items.join(' · ')}</p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

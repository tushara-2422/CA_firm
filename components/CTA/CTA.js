'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import Button from '@/components/ui/Button';
import Reveal from '@/components/ui/Reveal';
import { site } from '@/data/site';
import { EASE } from '@/lib/motion';
import styles from './CTA.module.css';

/* Rises into place when the banner comes into view */
const rise = (delay) => ({
  initial: { opacity: 0, y: 60 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '0px 0px -10% 0px' },
  transition: { duration: 1, ease: EASE, delay },
});

/* Illustrative compliance-calendar screen shown on the phone (common Indian due dates) */
const reminders = [
  { title: 'TDS Payment', note: 'Due 7th', done: true },
  { title: 'Advance Tax', note: 'Due 15th', done: false },
  { title: 'GST Return', note: 'Due 20th', done: false },
];

const tabs = ['Home', 'Calendar', 'Files'];

const documents = [
  { title: 'Bank statements', state: 'Received' },
  { title: 'Purchase invoices', state: 'Pending' },
  { title: 'Sales register', state: 'Received' },
];

/* Slow, endless up-and-down drift (off when the visitor prefers less motion) */
function Drift({ children, distance, duration, delay = 0, className }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      animate={reduce ? undefined : { y: [0, distance, 0] }}
      transition={{ duration, repeat: Infinity, ease: 'easeInOut', delay }}
    >
      {children}
    </motion.div>
  );
}

export default function CTA() {
  const sectionRef = useRef(null);
  const viewportRef = useRef(null);
  const feedRef = useRef(null);
  const [travel, setTravel] = useState(0);
  const reduce = useReducedMotion();

  // How far the feed can scroll inside the phone screen
  useEffect(() => {
    const measure = () => {
      if (!viewportRef.current || !feedRef.current) return;
      setTravel(Math.max(0, feedRef.current.scrollHeight - viewportRef.current.clientHeight));
    };
    measure();
    const observer = new ResizeObserver(measure);
    if (feedRef.current) observer.observe(feedRef.current);
    return () => observer.disconnect();
  }, []);

  // Page scroll drives the phone feed, smoothed with a spring
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] });
  const raw = useTransform(scrollYProgress, [0.2, 0.75], [0, reduce ? 0 : -travel], { clamp: true });
  const feedY = useSpring(raw, { stiffness: 60, damping: 20, mass: 0.6 });

  return (
    <section ref={sectionRef} className={styles.section} aria-labelledby="cta-title">
      <div className="container">
        {/* Charcoal banner; the phone and card on the right rise above its top edge */}
        <div className={styles.banner}>
          <div className={styles.content}>
            <Reveal>
              <h2 id="cta-title" className={styles.title}>
                Ready to Bring Clarity to Your Finances?
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className={styles.text}>
                Book a consultation and we will set out the scope, documents and timelines that apply to your business.
              </p>
            </Reveal>
            <Reveal delay={0.2} className={styles.actions}>
              <Button section="contact" variant="gold" className={styles.cta}>
                Book a Consultation
              </Button>
            </Reveal>
          </div>

          <div className={styles.visual} aria-hidden="true">
            {/* Soft violet light behind the devices */}
            <span className={styles.halo} />

            {/* Phone */}
            <motion.div className={styles.phoneWrap} data-reveal {...rise(0.1)}>
              <Drift distance={-10} duration={7}>
                <div className={styles.phone}>
                  <div className={styles.screen}>
                    <div className={styles.statusBar}>
                      <span>9:41</span>
                      <span className={styles.island} />
                      <span className={styles.battery} />
                    </div>

                    {/* Scrolling feed inside the screen */}
                    <div ref={viewportRef} className={styles.feedViewport}>
                      <motion.div ref={feedRef} className={styles.feed} style={{ y: feedY }}>
                        <div className={styles.appHead}>
                          <span className={styles.avatar}>{site.monogram}</span>
                          <span className={styles.greeting}>
                            <small>Welcome back</small>
                            Compliance Calendar
                          </span>
                        </div>

                        <div className={styles.tiles}>
                          <div className={styles.tileDark}>
                            <small>This month</small>
                            <strong>1 of 3 filed</strong>
                            <span className={styles.progress}>
                              <motion.span
                                initial={{ width: 0 }}
                                whileInView={{ width: '33%' }}
                                viewport={{ once: true }}
                                transition={{ duration: 1.2, ease: EASE, delay: 0.9 }}
                              />
                            </span>
                          </div>
                          <div className={styles.tileLight}>
                            <small>Next due</small>
                            <strong>15th</strong>
                            <span className={styles.tileNote}>Advance Tax</span>
                          </div>
                        </div>

                        <div className={styles.chart}>
                          <div className={styles.chartHead}>
                            <small>Filing timeline</small>
                            <span className={styles.chartTag}>This quarter</span>
                          </div>
                          <svg viewBox="0 0 160 52" preserveAspectRatio="none">
                            <defs>
                              <linearGradient id="cta-chart-fill" x1="0" x2="0" y1="0" y2="1">
                                <stop offset="0%" stopColor="#6a4fcf" stopOpacity="0.22" />
                                <stop offset="100%" stopColor="#6a4fcf" stopOpacity="0" />
                              </linearGradient>
                            </defs>
                            <motion.path
                              d="M0 40 C 18 38, 24 18, 40 22 S 62 44, 80 30 S 108 8, 124 16 S 148 30, 160 12 V 52 H 0 Z"
                              fill="url(#cta-chart-fill)"
                              initial={{ opacity: 0 }}
                              whileInView={{ opacity: 1 }}
                              viewport={{ once: true }}
                              transition={{ duration: 0.8, delay: 1.6 }}
                            />
                            <motion.path
                              d="M0 40 C 18 38, 24 18, 40 22 S 62 44, 80 30 S 108 8, 124 16 S 148 30, 160 12"
                              fill="none"
                              stroke="#6a4fcf"
                              strokeWidth="2"
                              strokeLinecap="round"
                              initial={{ pathLength: 0 }}
                              whileInView={{ pathLength: 1 }}
                              viewport={{ once: true }}
                              transition={{ duration: 1.4, ease: EASE, delay: 0.8 }}
                            />
                          </svg>
                        </div>

                        <ul className={styles.reminders}>
                          {reminders.map((r) => (
                            <li key={r.title}>
                              <span className={`${styles.tick} ${r.done ? styles.tickDone : ''}`} />
                              <span className={styles.reminderText}>
                                {r.title}
                                <small>{r.note}</small>
                              </span>
                              <em className={r.done ? styles.done : ''}>{r.done ? 'Done' : 'Upcoming'}</em>
                            </li>
                          ))}
                        </ul>

                        <div className={styles.block}>
                          <small>Documents for this month</small>
                          <ul className={styles.docs}>
                            {documents.map((d) => (
                              <li key={d.title}>
                                <span>{d.title}</span>
                                <em className={d.state === 'Received' ? styles.done : ''}>{d.state}</em>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className={styles.advisor}>
                          <span className={styles.avatar}>{site.monogram}</span>
                          <span className={styles.reminderText}>
                            Your engagement team
                            <small>Questions about a filing? Message us.</small>
                          </span>
                        </div>
                      </motion.div>
                    </div>

                    <div className={styles.tabBar}>
                      {tabs.map((tab, i) => (
                        <span key={tab} className={i === 1 ? styles.tabActive : ''}>
                          {tab}
                        </span>
                      ))}
                    </div>
                  </div>
                  {/* Glass reflection across the screen */}
                  <span className={styles.glare} />
                </div>
              </Drift>
            </motion.div>

            {/* Black card, tilted, in front of the phone */}
            <motion.div className={styles.cardWrap} data-reveal {...rise(0.3)}>
              <Drift distance={8} duration={6} delay={0.8}>
                <div className={styles.card}>
                  <span className={styles.sheen} />
                  <div className={styles.cardTop}>
                    <span className={styles.cardMark}>{site.monogram}</span>
                    <span className={styles.cardBrand}>{site.name}</span>
                  </div>
                  <span className={styles.chip} />
                  <span className={styles.cardName}>
                    Chartered
                    <br />
                    Accountants
                  </span>
                  <div className={styles.cardFoot}>
                    <span>
                      <small>Client file</small>
                      •••• {site.monogram}
                    </span>
                    <span>
                      <small>Services</small>
                      Tax · Audit
                    </span>
                  </div>
                </div>
              </Drift>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

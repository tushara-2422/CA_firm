'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import Button from '@/components/ui/Button';
import Reveal from '@/components/ui/Reveal';
import { images } from '@/data/images';
import { industries } from '@/data/content';
import { EASE } from '@/lib/motion';
import styles from './Industries.module.css';

const grid = { hidden: {}, visible: { transition: { staggerChildren: 0.08 } } };
const item = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
};

/*
 * Photo cards in two columns: a dimmed photograph, a large translucent number
 * cut off at the bottom-left, and the industry name and note on the right.
 */
export default function Industries() {
  return (
    <section id="industries" className={styles.section} aria-labelledby="industries-title">
      <div className="container">
        <div className={styles.head}>
          <Reveal>
            <h2 id="industries-title" className="h-section">
              Experience Across <em>Diverse Industries</em>
            </h2>
          </Reveal>
        </div>

        <motion.ol
          className={styles.grid}
          variants={grid}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {industries.map((industry, i) => {
            const photo = images.industries[industry.icon] ?? images.accounting;
            return (
              <motion.li key={industry.name} className={styles.card} variants={item} data-reveal>
                <Image src={photo.src} alt="" fill sizes="(max-width: 760px) 100vw, 50vw" className={styles.cover} />
                <span className={styles.shade} aria-hidden="true" />
                <span className={styles.num} aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div className={styles.text}>
                  <h3 className={styles.name}>{industry.name}</h3>
                  <p className={styles.note}>{industry.note}</p>
                </div>
              </motion.li>
            );
          })}
        </motion.ol>

        {/* Closing line */}
        <Reveal className={styles.foot}>
          <div>
            <p className={styles.footTitle}>Not sure where your business fits?</p>
            <p className={styles.footText}>Tell us how you operate and we will outline the support that applies.</p>
          </div>
          <Button section="contact" variant="navy">
            Discuss Your Business
          </Button>
        </Reveal>
      </div>
    </section>
  );
}

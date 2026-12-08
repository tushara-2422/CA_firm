'use client';

import { motion } from 'framer-motion';
import Reveal from '@/components/ui/Reveal';
import { EASE } from '@/lib/motion';
import styles from './Process.module.css';

const steps = [
  {
    title: 'Book a Consultation',
    text: 'Tell us about your requirement. We listen and review what you already have.',
    icon: 'talk',
  },
  {
    title: 'Agree the Scope',
    text: 'A written scope sets out the work, documents needed, timelines and fee basis.',
    icon: 'plan',
  },
  {
    title: 'We Get It Done',
    text: 'We carry out the work, file where required and stay with you for every due date.',
    icon: 'handshake',
  },
];

export default function Process() {
  return (
    <section id="process" className={styles.section} aria-labelledby="process-title">
      <div className="container">
        <Reveal className={styles.head}>
          <h2 id="process-title" className="h-section">
            Simple Process, <em>Reliable Results</em>
          </h2>
        </Reveal>

        <ol className={styles.steps}>
          <motion.span
            className={styles.connector}
            aria-hidden="true"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: '0px 0px -15% 0px' }}
            transition={{ duration: 1.6, ease: EASE, delay: 0.2 }}
          />
          {steps.map((step, i) => (
            <Reveal as="li" key={step.title} delay={0.2 + i * 0.2} className={styles.step}>
              <span className={styles.icon} aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

'use client';

import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { EASE } from '@/lib/motion';
import styles from './Accordion.module.css';

/** One answer open at a time. Arrow, Home and End keys move between questions. */
export default function Accordion({ items }) {
  const [openIndex, setOpenIndex] = useState(0);
  const buttons = useRef([]);

  const onKeyDown = (event, index) => {
    const last = items.length - 1;
    const target = {
      ArrowDown: index === last ? 0 : index + 1,
      ArrowUp: index === 0 ? last : index - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (target === undefined) return;
    event.preventDefault();
    buttons.current[target]?.focus();
  };

  return (
    <div className={styles.accordion}>
      {items.map((item, index) => {
        const open = openIndex === index;
        return (
          <div key={item.question} className={styles.item}>
            <h3 className={styles.heading}>
              <button
                ref={(element) => {
                  buttons.current[index] = element;
                }}
                type="button"
                id={`faq-button-${index}`}
                className={styles.button}
                aria-expanded={open}
                aria-controls={`faq-panel-${index}`}
                onClick={() => setOpenIndex(open ? null : index)}
                onKeyDown={(event) => onKeyDown(event, index)}
              >
                <span>{item.question}</span>
                <Plus size={22} strokeWidth={1.25} className={styles.icon} aria-hidden="true" />
              </button>
            </h3>
            {/* Answers stay in the page for search engines; closed ones are hidden */}
            <motion.div
              id={`faq-panel-${index}`}
              role="region"
              aria-labelledby={`faq-button-${index}`}
              className={styles.panel}
              initial={false}
              animate={
                open
                  ? { height: 'auto', visibility: 'visible' }
                  : { height: 0, transitionEnd: { visibility: 'hidden' } }
              }
              transition={{ duration: 0.4, ease: EASE }}
            >
              <p className={styles.answer}>{item.answer}</p>
            </motion.div>
          </div>
        );
      })}
    </div>
  );
}

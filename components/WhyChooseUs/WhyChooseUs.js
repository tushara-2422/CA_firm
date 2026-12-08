'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import Reveal from '@/components/ui/Reveal';
import { reasons } from '@/data/content';
import { images } from '@/data/images';
import { EASE } from '@/lib/motion';
import styles from './WhyChooseUs.module.css';

const cards = [
  { ...reasons[0], image: images.about },
  { ...reasons[1], image: images.clientMeeting },
  { ...reasons[4], image: images.compliance },
];

const row = { hidden: {}, visible: { transition: { staggerChildren: 0.12 } } };
const item = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE } },
};

export default function WhyChooseUs() {
  return (
    <section id="about" className={styles.section} aria-labelledby="why-title">
      <div className="container">
        <Reveal className={styles.head}>
          <h2 id="why-title" className="h-section">
            Your Goals, <em>Our Commitment</em>
          </h2>
        </Reveal>

        <motion.ul
          className={styles.cards}
          variants={row}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '0px 0px -12% 0px' }}
        >
          {cards.map((card, i) => (
            <motion.li key={card.title} variants={item} data-reveal className={i === 1 ? styles.dark : undefined}>
              <div className={styles.card}>
                <div className={styles.cardHead}>
                  <h3>{card.title}</h3>
                </div>
                <p>{card.text}</p>
                <div className={styles.photo}>
                  <Image src={card.image.src} alt={card.image.alt} fill sizes="(max-width: 900px) 90vw, 30vw" className={styles.cover} />
                </div>
              </div>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}

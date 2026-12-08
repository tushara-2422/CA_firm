'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';
import styles from './ParallaxImage.module.css';

/** A cropped photograph that drifts slightly as the page scrolls. */
export default function ParallaxImage({ image, sizes, className = '', eager = false }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-4%', '4%']);

  return (
    <div ref={ref} className={`${styles.frame} ${className}`}>
      <motion.div className={styles.layer} style={{ y }} data-parallax>
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes={sizes}
          loading={eager ? 'eager' : 'lazy'}
          fetchPriority={eager ? 'high' : 'auto'}
          className={styles.image}
        />
      </motion.div>
    </div>
  );
}

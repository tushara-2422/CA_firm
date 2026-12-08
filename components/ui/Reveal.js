'use client';

import { motion } from 'framer-motion';
import { DURATION, EASE } from '@/lib/motion';

/** Fades content up the first time it scrolls into view. */
export default function Reveal({ as = 'div', delay = 0, className, children, ...rest }) {
  const Tag = motion[as];
  return (
    <Tag
      data-reveal
      className={className}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: DURATION, ease: EASE, delay }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

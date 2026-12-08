'use client';

import { useEffect, useRef } from 'react';
import { animate, useInView, useReducedMotion } from 'framer-motion';
import { EASE } from '@/lib/motion';

const format = (number) => Math.round(number).toLocaleString('en-IN');

/** Counts up to "value" when visible. Shows the placeholder while value is not a number. */
export default function Counter({ value, placeholder }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduceMotion = useReducedMotion();
  const hasValue = typeof value === 'number';

  useEffect(() => {
    if (!hasValue || !inView || reduceMotion) return undefined;
    const controls = animate(0, value, {
      duration: 1.6,
      ease: EASE,
      onUpdate: (latest) => {
        if (ref.current) ref.current.textContent = format(latest);
      },
    });
    return () => controls.stop();
  }, [hasValue, inView, reduceMotion, value]);

  return <span ref={ref}>{hasValue ? format(value) : placeholder}</span>;
}

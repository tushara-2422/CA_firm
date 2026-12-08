'use client';

import { MotionConfig } from 'framer-motion';

/** reducedMotion="user" switches off movement for visitors who ask for less of it. */
export default function Providers({ children }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

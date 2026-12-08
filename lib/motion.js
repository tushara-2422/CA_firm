export const EASE = [0.22, 1, 0.36, 1];
export const DURATION = 0.7;

export const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: DURATION, ease: EASE } },
};

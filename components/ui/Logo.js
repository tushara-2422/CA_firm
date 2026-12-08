import { site } from '@/data/site';
import styles from './Logo.module.css';

/** Placeholder mark. Replace the monogram with your logo file when it is ready. */
export default function Logo({ onDark = false }) {
  return (
    <span className={`${styles.logo} ${onDark ? styles.onDark : ''}`}>
      <span className={styles.mark} aria-hidden="true">
        {site.monogram}
      </span>
      <span className={styles.text}>
        <span className={styles.name}>{site.name}</span>
        <span className={styles.descriptor}>{site.descriptor}</span>
      </span>
    </span>
  );
}

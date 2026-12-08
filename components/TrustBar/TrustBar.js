import { platforms } from '@/data/content';
import styles from './TrustBar.module.css';

/** The software and government portals the team works in every day. */
export default function TrustBar() {
  const loop = [...platforms, ...platforms];

  return (
    <section className={styles.section} aria-label="Platforms we work with">
      <div className={`container ${styles.bar}`}>
        <p className={styles.caption}>Platforms we work with</p>
        <div className={styles.viewport}>
          <ul className={styles.track}>
            {loop.map((platform, i) => (
              <li key={`${platform.name}-${i}`} aria-hidden={i >= platforms.length ? 'true' : undefined}>
                {platform.name}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

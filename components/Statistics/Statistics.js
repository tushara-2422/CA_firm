import Reveal from '@/components/ui/Reveal';
import Counter from './Counter';
import { statistics } from '@/data/site';
import styles from './Statistics.module.css';

export default function Statistics() {
  return (
    <section className={styles.section} aria-label="The firm in figures">
      <div className="container">
        <ul className={styles.list}>
          {statistics.map((item, index) => (
            <Reveal as="li" key={item.label} delay={index * 0.08} className={styles.item}>
              <span className={styles.number}>
                <Counter value={item.value} placeholder={item.placeholder} />
                <span className={styles.suffix}>{item.suffix}</span>
              </span>
              <span className={styles.label}>{item.label}</span>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

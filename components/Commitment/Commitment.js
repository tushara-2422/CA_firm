import Reveal from '@/components/ui/Reveal';
import { commitments } from '@/data/content';
import styles from './Commitment.module.css';

export default function Commitment() {
  return (
    <section className="section" aria-labelledby="commitment-title">
      <div className="container">
        <Reveal className={styles.charter}>
          <div className={styles.intro}>
            <h2 id="commitment-title" className="heading">
              Professional Relationships Built on Trust.
            </h2>
            <p className="lead">These are the standards you can expect from us, and hold us to, in every engagement.</p>
          </div>
          <dl className={styles.list}>
            {commitments.map((item) => (
              <div key={item.title} className={styles.row}>
                <dt>{item.title}</dt>
                <dd>{item.text}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}

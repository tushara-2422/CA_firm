import Image from 'next/image';
import Button from '@/components/ui/Button';
import Reveal from '@/components/ui/Reveal';
import Counter from '@/components/Statistics/Counter';
import { about } from '@/data/content';
import { images } from '@/data/images';
import { statistics } from '@/data/site';
import styles from './About.module.css';

const values = ['Integrity', 'Independence', 'Confidentiality', 'Diligence', 'Respect'];

export default function About() {
  const [years, clients] = statistics;
  const [vision, mission] = about.statements;

  return (
    <section id="about" className={styles.section} aria-labelledby="about-title">
      <div className="container">
        <Reveal className={styles.head}>
          <h2 id="about-title" className="h-section">
            Built on Trust, <em>Driven by Precision</em>
          </h2>
          <p className={styles.lead}>
            We are a Chartered Accountancy firm providing reliable accounting, taxation, audit and business advisory
            services. Every engagement begins with understanding how you operate and what lies ahead.
          </p>
        </Reveal>

        {/* ---------- Bento grid ---------- */}
        <div className={styles.bento}>
          <Reveal className={`${styles.tile} ${styles.photoTall}`}>
            <Image
              src={images.about.src}
              alt={images.about.alt}
              fill
              sizes="(max-width: 900px) 100vw, 40vw"
              className={styles.cover}
            />
          </Reveal>

          <Reveal delay={0.08} className={`${styles.tile} ${styles.stats}`}>
            <div>
              <p className={styles.value}>
                <Counter value={years.value} placeholder={years.placeholder} />
                {years.suffix}
              </p>
              <p className={styles.label}>{years.label}</p>
            </div>
            <div>
              <p className={styles.value}>
                <Counter value={clients.value} placeholder={clients.placeholder} />
                {clients.suffix}
              </p>
              <p className={styles.label}>{clients.label}</p>
            </div>
          </Reveal>

          <Reveal delay={0.16} className={`${styles.tile} ${styles.vision}`}>
            <h3>{vision.title}</h3>
            <p>{vision.text}</p>
          </Reveal>

          <Reveal delay={0.12} className={`${styles.tile} ${styles.mission}`}>
            <h3>{mission.title}</h3>
            <p>{mission.text}</p>
            <Button section="services" variant="navy" className={styles.button}>
              Explore Our Services
            </Button>
          </Reveal>

          <Reveal delay={0.2} className={`${styles.tile} ${styles.photoSmall}`}>
            <Image
              src={images.advisory.src}
              alt={images.advisory.alt}
              fill
              sizes="(max-width: 900px) 100vw, 25vw"
              className={styles.cover}
            />
          </Reveal>
        </div>

        {/* ---------- Values strip ---------- */}
        <Reveal delay={0.1} className={styles.values}>
          <h3 className={styles.valuesTitle}>Our Values</h3>
          <ul>
            {values.map((value) => (
              <li key={value}>{value}</li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

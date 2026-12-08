import PageHero from '@/components/PageHero/PageHero';
import styles from './LegalPage.module.css';

export default function LegalPage({ title, sections }) {
  return (
    <>
      <PageHero title={title} />
      <div className={`container section ${styles.content}`}>
        <p className={styles.notice}>
          Starting template. Have it reviewed by a legal adviser and complete the bracketed details before launch.
        </p>
        {sections.map((section) => (
          <section key={section.heading}>
            <h2>{section.heading}</h2>
            <p>{section.text}</p>
          </section>
        ))}
        <p className={styles.updated}>Last updated: [date]</p>
      </div>
    </>
  );
}

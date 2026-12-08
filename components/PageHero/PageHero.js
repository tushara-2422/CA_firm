import Link from 'next/link';
import styles from './PageHero.module.css';

export default function PageHero({ title, intro, parent }) {
  return (
    <div className={styles.hero}>
      <div className="container">
        <nav aria-label="Breadcrumb" className={styles.crumbs}>
          <Link href="/">Home</Link>
          {parent && (
            <>
              <span aria-hidden="true">/</span>
              <Link href={parent.href}>{parent.label}</Link>
            </>
          )}
        </nav>
        <h1 className={styles.title}>{title}</h1>
        {intro && <p className={styles.intro}>{intro}</p>}
      </div>
    </div>
  );
}

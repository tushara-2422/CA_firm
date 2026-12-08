import Image from 'next/image';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import Reveal from '@/components/ui/Reveal';
import { getArticles } from '@/lib/insights';
import styles from './Insights.module.css';

/** Latest three articles from the Insights section. */
export default async function Insights() {
  const articles = (await getArticles()).slice(0, 3);

  return (
    <section id="insights" className={styles.section} aria-labelledby="insights-title">
      <div className="container">
        <div className={styles.head}>
          <Reveal>
            <h2 id="insights-title" className="h-section">
              Blog &amp; <em>Articles</em>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <Button href="/insights" variant="outlineDark">
              View All Articles
            </Button>
          </Reveal>
        </div>

        <ul className={styles.grid}>
          {articles.map((article, i) => (
            <Reveal as="li" key={article.slug} delay={i * 0.1}>
              <article className={styles.card}>
                <div className={styles.media}>
                  <Image
                    src={article.image.src}
                    alt={article.image.alt}
                    fill
                    sizes="(max-width: 900px) 90vw, 30vw"
                    className={styles.cover}
                  />
                </div>
                <h3 className={styles.title}>
                  <Link href={`/insights/${article.slug}`} className={styles.link}>
                    {article.title}
                  </Link>
                </h3>
                <p className={styles.excerpt}>{article.excerpt}</p>
                <span className={styles.read} aria-hidden="true">
                  Read Article
                </span>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

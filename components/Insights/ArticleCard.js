import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { formatDate } from '@/lib/insights';
import styles from './ArticleCard.module.css';

/** variant: feature (large, stacked) | row (compact, side by side) */
export default function ArticleCard({ article, variant = 'feature', headingLevel = 'h3' }) {
  const Heading = headingLevel;
  return (
    <article className={`${styles.card} ${styles[variant]}`}>
      <div className={styles.media}>
        <Image
          src={article.image.src}
          alt={article.image.alt}
          fill
          sizes={variant === 'feature' ? '(max-width: 900px) 100vw, 55vw' : '(max-width: 600px) 100vw, 22vw'}
          className={styles.photo}
        />
      </div>
      <div className={styles.body}>
        <p className={styles.category}>{article.category}</p>
        <Heading className={styles.title}>
          <Link href={`/insights/${article.slug}`} className={styles.link}>
            {article.title}
          </Link>
        </Heading>
        <p className={styles.excerpt}>{article.excerpt}</p>
        <div className={styles.footer}>
          {article.publishedAt ? (
            <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
          ) : (
            <span>{formatDate(null)}</span>
          )}
          <span className={styles.read} aria-hidden="true">
            Read Article
            <ArrowRight size={16} />
          </span>
        </div>
      </div>
    </article>
  );
}

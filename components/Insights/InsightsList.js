import Reveal from '@/components/ui/Reveal';
import ArticleCard from './ArticleCard';
import styles from './Insights.module.css';

/** One featured article beside two compact ones. */
export default function InsightsList({ articles, headingLevel }) {
  const [feature, ...others] = articles;
  if (!feature) return <p className="lead">New articles are being prepared.</p>;

  return (
    <div className={styles.grid}>
      <Reveal>
        <ArticleCard article={feature} headingLevel={headingLevel} />
      </Reveal>
      <ul className={styles.others}>
        {others.map((article, index) => (
          <Reveal as="li" key={article.slug} delay={index * 0.1} className={styles.other}>
            <ArticleCard article={article} variant="row" headingLevel={headingLevel} />
          </Reveal>
        ))}
      </ul>
    </div>
  );
}

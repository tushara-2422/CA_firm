import PageHero from '@/components/PageHero/PageHero';
import ArticleCard from '@/components/Insights/ArticleCard';
import { getArticles } from '@/lib/insights';
import styles from './insights.module.css';

export const metadata = {
  title: 'Insights',
  description: 'Practical notes on GST, income tax and company compliance.',
  alternates: { canonical: '/insights' },
};

export default async function InsightsPage() {
  const articles = await getArticles();
  return (
    <>
      <PageHero title="Insights & Knowledge Centre" intro="Practical notes on tax, compliance and financial management." />
      <div className="container section">
        {articles.length === 0 && <p className="lead">New articles are being prepared.</p>}
        <ul className={styles.grid}>
          {articles.map((article) => (
            <li key={article.slug}>
              <ArticleCard article={article} headingLevel="h2" />
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

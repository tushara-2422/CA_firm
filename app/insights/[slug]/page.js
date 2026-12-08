import Image from 'next/image';
import { notFound } from 'next/navigation';
import PageHero from '@/components/PageHero/PageHero';
import Button from '@/components/ui/Button';
import { formatDate, getArticle, getArticles } from '@/lib/insights';
import styles from './article.module.css';

export async function generateStaticParams() {
  return (await getArticles()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) return {};
  return {
    title: article.title,
    description: article.excerpt,
    alternates: { canonical: `/insights/${slug}` },
    robots: article.status === 'published' ? undefined : { index: false },
    openGraph: { type: 'article', title: article.title, description: article.excerpt, images: [article.image.src] },
  };
}

export default async function ArticlePage({ params }) {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) notFound();

  return (
    <article>
      <PageHero title={article.title} intro={article.excerpt} parent={{ href: '/insights', label: 'Insights' }} />
      <div className={`container section ${styles.content}`}>
        <p className={styles.meta}>
          <strong>{article.category}</strong>
          <span>{formatDate(article.publishedAt)}</span>
        </p>
        {article.status !== 'published' && (
          <p className={styles.notice}>
            Draft for professional review. A qualified member of the firm should verify this article before publication.
          </p>
        )}
        <div className={styles.media}>
          <Image src={article.image.src} alt={article.image.alt} fill sizes="(max-width: 860px) 100vw, 760px" />
        </div>
        {article.body.map((block) => (
          <section key={block.heading}>
            <h2>{block.heading}</h2>
            <p>{block.text}</p>
          </section>
        ))}
        <p className={styles.disclaimer}>
          This article is general information, not professional advice. Laws, rates and due dates change. Seek advice on
          your own circumstances before acting.
        </p>
        <Button section="contact" variant="navy">
          Contact Our Team
        </Button>
      </div>
    </article>
  );
}

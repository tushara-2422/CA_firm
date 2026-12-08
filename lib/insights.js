import { articles } from '@/data/articles';
import { images } from '@/data/images';

/**
 * CMS integration point. Keep these two functions' return shape and replace their
 * bodies with calls to Sanity, Contentful, Strapi, WordPress or similar.
 */
const withImage = (article) => ({ ...article, image: images[article.image] });

export async function getArticles() {
  return articles.map(withImage);
}

export async function getArticle(slug) {
  const article = articles.find((entry) => entry.slug === slug);
  return article ? withImage(article) : null;
}

export function formatDate(value) {
  if (!value) return 'Publication date: [to be added]';
  return new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(value));
}

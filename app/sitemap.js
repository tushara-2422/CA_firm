import { services } from '@/data/services';
import { site } from '@/data/site';
import { getArticles } from '@/lib/insights';

export default async function sitemap() {
  const published = (await getArticles()).filter((article) => article.status === 'published');
  const paths = [
    '',
    '/services',
    ...services.map((service) => `/services/${service.slug}`),
    '/insights',
    ...published.map((article) => `/insights/${article.slug}`),
    '/privacy-policy',
    '/terms-and-conditions',
    '/disclaimer',
  ];
  return paths.map((path) => ({ url: `${site.url}${path}` }));
}

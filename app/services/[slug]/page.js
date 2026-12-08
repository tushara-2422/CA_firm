import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight } from 'lucide-react';
import PageHero from '@/components/PageHero/PageHero';
import Button from '@/components/ui/Button';
import { getService, services } from '@/data/services';
import styles from './service.module.css';

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return {
    title: service.title,
    description: service.summary,
    alternates: { canonical: `/services/${slug}` },
  };
}

export default async function ServicePage({ params }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  return (
    <>
      <PageHero title={service.title} intro={service.summary} parent={{ href: '/services', label: 'Services' }} />
      <div className={`container section ${styles.grid}`}>
        <div>
          <h2 className={styles.heading}>What this service covers</h2>
          <ul className={styles.items}>
            {service.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="lead">
            The scope, documents required, timeline and fee basis are agreed with you before work begins.
          </p>
          <Link href={`/?service=${service.slug}#contact`} className={styles.enquire}>
            Enquire about this service
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
        <aside className={styles.aside} aria-label="Other services">
          <h2>Other services</h2>
          <ul>
            {services
              .filter((other) => other.slug !== service.slug)
              .map((other) => (
                <li key={other.slug}>
                  <Link href={`/services/${other.slug}`}>{other.title}</Link>
                </li>
              ))}
          </ul>
          <Button href="/services" variant="outlineDark">
            View All Services
          </Button>
        </aside>
      </div>
    </>
  );
}

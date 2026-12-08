import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import PageHero from '@/components/PageHero/PageHero';
import Icon from '@/components/ui/Icon';
import { services } from '@/data/services';
import styles from './services.module.css';

export const metadata = {
  title: 'Services',
  description: 'Accounting, taxation, audit, advisory, business registration and corporate compliance services.',
  alternates: { canonical: '/services' },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero title="Our Services" intro="Choose a service to see what it covers and to send an enquiry about it." />
      <div className="container section">
        <ul className={styles.list}>
          {services.map((service) => (
            <li key={service.slug}>
              <Link href={`/services/${service.slug}`} className={styles.row}>
                <Icon name={service.icon} size={32} className={styles.icon} />
                <h2>{service.title}</h2>
                <p>{service.summary}</p>
                <ArrowUpRight size={22} strokeWidth={1.25} aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

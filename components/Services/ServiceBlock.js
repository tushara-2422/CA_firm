import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import Icon from '@/components/ui/Icon';
import { images } from '@/data/images';
import styles from './ServiceBlock.module.css';

export default function ServiceBlock({ service }) {
  const { slug, title, summary, items, layout, icon } = service;
  const image = layout === 'image' ? images[service.image] : null;

  return (
    <article className={`${styles.block} ${styles[layout]}`}>
      {image && (
        <div className={styles.media}>
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(max-width: 767px) 100vw, 60vw"
            className={styles.photo}
          />
        </div>
      )}
      <div className={styles.body}>
        {!image && <Icon name={icon} size={36} className={styles.icon} />}
        <h3 className={styles.title}>
          {/* The link is stretched over the whole block */}
          <Link href={`/services/${slug}`} className={styles.link}>
            {title}
          </Link>
        </h3>
        <p className={styles.summary}>{summary}</p>
        <ul className={styles.items}>
          {items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <span className={styles.more} aria-hidden="true">
          Service details
          <ArrowUpRight size={17} />
        </span>
      </div>
    </article>
  );
}

import { site } from '@/data/site';
import styles from './Contact.module.css';

/** INTEGRATION POINT: set site.contact.mapEmbedUrl in data/site.js. */
export default function MapPanel() {
  const { mapEmbedUrl } = site.contact;

  return (
    <div className={styles.map}>
      {mapEmbedUrl ? (
        <iframe
          src={mapEmbedUrl}
          title={`Map showing the office of ${site.name}`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      ) : (
        <p>
          <strong>Google Maps</strong>
          The office map will appear here once its embed link is added.
        </p>
      )}
    </div>
  );
}

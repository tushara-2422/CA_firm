import Reveal from '@/components/ui/Reveal';
import ContactForm from './ContactForm';
import MapPanel from './MapPanel';
import { site } from '@/data/site';
import styles from './Contact.module.css';

/* Turns a real phone number or email into a link; placeholders stay as plain text. */
const isPlaceholder = (value) => value.startsWith('[');

export default function Contact() {
  const { addressLines, phone, email, hours } = site.contact;

  return (
    <section id="contact" className={styles.section} aria-labelledby="contact-title">
      <div className={`container ${styles.grid}`}>
        <Reveal id="contact-details" className={styles.details}>
          <p className="eyebrow">Contact Us</p>
          <h2 id="contact-title" className="h-section">
            Get In Touch With <em>Our Team</em>
          </h2>
          <p className={styles.lead}>
            Tell us what you need. We will come back to you with a clear next step.
          </p>

          <dl className={styles.list}>
            <div>
              <dt>Telephone</dt>
              <dd>
                {isPlaceholder(phone) ? phone : <a href={`tel:${phone.replace(/[^+\d]/g, '')}`}>{phone}</a>}
              </dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd>{isPlaceholder(email) ? email : <a href={`mailto:${email}`}>{email}</a>}</dd>
            </div>
            <div>
              <dt>Office</dt>
              <dd>
                <address>
                  {addressLines.map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                </address>
              </dd>
            </div>
            <div>
              <dt>Hours</dt>
              <dd>
                {hours.map((entry) => (
                  <span key={entry.days} className={styles.hour}>
                    <span>{entry.days}</span>
                    <span>{entry.time}</span>
                  </span>
                ))}
              </dd>
            </div>
          </dl>

          <MapPanel />
        </Reveal>

        <Reveal className={styles.formPanel} delay={0.1}>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}

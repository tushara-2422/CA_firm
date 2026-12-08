import Reveal from '@/components/ui/Reveal';
import Button from '@/components/ui/Button';
import Accordion from './Accordion';
import { faqs } from '@/data/content';
import styles from './FAQ.module.css';

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: { '@type': 'Answer', text: faq.answer },
  })),
};

export default function FAQ() {
  return (
    <section className="section" aria-labelledby="faq-title">
      <div className={`container ${styles.grid}`}>
        <Reveal className={styles.intro}>
          <h2 id="faq-title" className="heading">
            Frequently Asked Questions.
          </h2>
          <p className="lead">If your question is not answered here, send it to us and we will respond directly.</p>
          <Button section="contact" variant="outlineDark">
            Ask a Question
          </Button>
        </Reveal>
        <Reveal>
          <Accordion items={faqs} />
        </Reveal>
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }}
      />
    </section>
  );
}

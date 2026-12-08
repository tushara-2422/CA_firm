import Hero from '@/components/Hero/Hero';
import WhyChooseUs from '@/components/WhyChooseUs/WhyChooseUs';
import Services from '@/components/Services/Services';
import Process from '@/components/Process/Process';
import Industries from '@/components/Industries/Industries';
import Insights from '@/components/Insights/Insights';
import CTA from '@/components/CTA/CTA';
import styles from './page.module.css';

export const metadata = { alternates: { canonical: '/' } };

export default function HomePage() {
  return (
    <div className={styles.landing}>
      <Hero />
      <WhyChooseUs />
      <Services />
      <Process />
      <Industries />
      <Insights />
      <CTA />
    </div>
  );
}

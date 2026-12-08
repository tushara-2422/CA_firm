import { Inter, Manrope } from 'next/font/google';
import Providers from '@/components/Providers';
import Header from '@/components/Header/Header';
import Footer from '@/components/Footer/Footer';
import { site } from '@/data/site';
import './globals.css';

const display = Manrope({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-display',
  display: 'swap',
});

const sans = Inter({ subsets: ['latin'], variable: '--font-sans', display: 'swap' });

const title = `${site.name} | ${site.descriptor} & Financial Advisors`;

export const metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s | ${site.name}` },
  description: site.description,
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: site.name,
    title,
    description: site.description,
    images: [{ url: '/images/og-image.png', width: 1200, height: 630, alt: 'Clarity in Finance. Confidence in Every Decision.' }],
  },
  twitter: { card: 'summary_large_image', title, description: site.description, images: ['/images/og-image.png'] },
};

export const viewport = { themeColor: '#fcfbff' };

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN" className={`${display.variable} ${sans.variable}`} data-scroll-behavior="smooth">
      <body>
        <noscript>
          <style>{'[data-reveal],[data-wipe]{opacity:1!important;transform:none!important;clip-path:none!important}'}</style>
        </noscript>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Providers>
          <Header />
          <main id="main" tabIndex={-1}>
            {children}
          </main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}

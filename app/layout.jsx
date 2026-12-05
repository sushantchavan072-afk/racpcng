import '@fontsource-variable/manrope';
import '@fontsource/cormorant-garamond/500-italic.css';
import './globals.css';
import Header from '../components/header';
import { Footer } from '../components/site';
import { club } from '../data/club';
import Motion from '../components/motion';

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL
  || (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`)
  || 'http://localhost:3000'
).replace(/\/$/, '');

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: club.name, template: `%s | ${club.name}` },
  description: `${club.name}: a distinguished circle of young leaders in Pune, devoted to service and to one another. ${club.district}, sponsored by the ${club.sponsor}.`,
  openGraph: { siteName: club.name, type: 'website', images: ['/images/hero.jpg'] },
};

export const viewport = { themeColor: '#1c1918' };

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN">
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <Motion />
        <div className="progress" aria-hidden="true" />
      </body>
    </html>
  );
}

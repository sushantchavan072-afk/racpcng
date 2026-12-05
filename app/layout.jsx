import '@fontsource-variable/manrope';
import './globals.css';
import Header from '../components/header';
import { Footer } from '../components/site';
import { club, SITE_URL } from '../data/club';
import { imageExists } from '../lib/images';
import Motion from '../components/motion';
import ContextMenu from '../components/ui/context-menu';

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: club.name, template: `%s | ${club.name}` },
  description: `${club.name}: a distinguished circle of young leaders in Pune, devoted to service and to one another. ${club.district}, sponsored by the ${club.sponsor}.`,
  openGraph: { siteName: club.name, type: 'website' },
};

export const viewport = { themeColor: '#1c1918' };

const orgJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: club.name,
  url: SITE_URL,
  email: club.email,
  sameAs: Object.values(club.social).filter(Boolean),
  parentOrganization: { '@type': 'Organization', name: 'Rotary International' },
};

export default function RootLayout({ children }) {
  const hasClubLogo = imageExists('logos/club-logo.png');
  return (
    <html lang="en-IN">
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd).replace(/</g, '\\u003c') }} />
        <Header hasClubLogo={hasClubLogo} />
        <main id="main">{children}</main>
        <Footer hasClubLogo={hasClubLogo} />
        <Motion />
        <ContextMenu />
        <div className="progress" aria-hidden="true" />
      </body>
    </html>
  );
}

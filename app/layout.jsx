import '@fontsource-variable/manrope';
import './globals.css';
import Intro from '../components/intro';
import Header from '../components/header';
import { Footer } from '../components/site';
import { club, SITE_URL } from '../data/club';
import Motion from '../components/motion';
import ContextMenu from '../components/ui/context-menu';
import PageTransitions from '../components/page-transitions';

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: club.name, template: `%s | ${club.name}` },
  description: `${club.name} (RACPCNG): a distinguished circle of young leaders in Pune, devoted to service and to one another. ${club.district}, sponsored by the ${club.sponsor}.`,
  applicationName: club.name,
  keywords: ['RACPCNG', 'Rotaract Club of Pune Camp Next Gen', 'Rotaract Pune', 'Rotaract Pune Camp', 'Rotaract club in Pune', 'Rotaract District 3131',
    'Rotary Club of Pune Camp', 'Rotaract', 'Rotary', 'volunteering in Pune', 'community service Pune', 'youth leadership Pune'],
  alternates: { canonical: './' }, // each page names its own address as the original
  openGraph: { siteName: club.name, type: 'website', locale: 'en_IN', url: './' },
  twitter: { card: 'summary_large_image' },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
  category: 'nonprofit',
  // Google Search Console: paste the code from its "HTML tag" method into GOOGLE_SITE_VERIFICATION on Vercel.
  ...(process.env.GOOGLE_SITE_VERIFICATION && { verification: { google: process.env.GOOGLE_SITE_VERIFICATION } }),
};

export const viewport = { themeColor: '#1c1918' };

// What Google reads about the club: the organisation, and the website's name for search results.
const orgJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'NGO',
      '@id': `${SITE_URL}/#club`,
      name: club.name,
      alternateName: ['RACPCNG', club.shortName],
      url: SITE_URL,
      logo: `${SITE_URL}/images/logos/club-crest.png`,
      email: club.email,
      description: club.intro,
      address: { '@type': 'PostalAddress', addressLocality: 'Pune', addressRegion: 'Maharashtra', addressCountry: 'IN' },
      areaServed: { '@type': 'City', name: 'Pune' },
      sameAs: Object.values(club.social).filter(Boolean),
      memberOf: { '@type': 'Organization', name: club.district },
      parentOrganization: { '@type': 'Organization', name: club.sponsor, parentOrganization: { '@type': 'Organization', name: 'Rotary International', url: 'https://www.rotary.org' } },
    },
    { '@type': 'WebSite', '@id': `${SITE_URL}/#site`, name: club.name, alternateName: 'RACPCNG', url: SITE_URL, inLanguage: 'en-IN', publisher: { '@id': `${SITE_URL}/#club` } },
  ],
};

// Runs before the page is drawn: decides whether the opening plays (once per visit; never on phones and tablets, for reduced motion, the
// Admin Portal or automated browsers, unless the address has ?intro). If the opening's script never starts, the page is released after 5 s.
const INTRO_SCRIPT = `try{var d=document.documentElement;if(sessionStorage.getItem('intro')||matchMedia('(prefers-reduced-motion: reduce)').matches||matchMedia('(max-width: 899.98px), (pointer: coarse)').matches||location.pathname.indexOf('/admin')===0||(navigator.webdriver&&!/[?&]intro/.test(location.search))){d.classList.add('no-intro')}else{d.classList.add('intro-on');window.__introGuard=setTimeout(function(){d.classList.remove('intro-on')},5000)}}catch(e){}`;

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN" suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: INTRO_SCRIPT }} />
        <Intro />
        <a className="skip" href="#main">Skip to content</a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd).replace(/</g, '\\u003c') }} />
        <PageTransitions />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <Motion />
        <ContextMenu />
        <div className="progress" aria-hidden="true" />
      </body>
    </html>
  );
}

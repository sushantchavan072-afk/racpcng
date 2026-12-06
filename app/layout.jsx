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

// Runs before the page is drawn: decides whether the opening plays (once per visit; never for reduced motion, the
// Admin Portal or automated browsers, unless the address has ?intro). If the opening's script never starts, the page is released after 5 s.
const INTRO_SCRIPT = `try{var d=document.documentElement;if(sessionStorage.getItem('intro')||matchMedia('(prefers-reduced-motion: reduce)').matches||location.pathname.indexOf('/admin')===0||(navigator.webdriver&&!/[?&]intro/.test(location.search))){d.classList.add('no-intro')}else{d.classList.add('intro-on');window.__introGuard=setTimeout(function(){d.classList.remove('intro-on')},5000)}}catch(e){}`;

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

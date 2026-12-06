import Link from 'next/link';
import { ArrowUpRight } from '../components/icons';
import ShootingStars from '../components/shooting-stars';
import Globe from '../components/globe';

export const metadata = { title: 'Page not found' };

/** 404: the home page's first screen (its sky, shooting stars and globe), with a way back. */
export default function NotFound() {
  return (
    <section className="hero hero--lost">
      <div className="hero__sky" aria-hidden="true" />
      <span className="hero__star" aria-hidden="true" />
      <ShootingStars />
      <Globe className="globe--corner" id="lost" spin all />
      <div className="hero__copy">
        <p className="eyebrow">Error 404</p>
        <h1 className="display"><span>Lost in <em>orbit</em></span></h1>
        <p className="hero__sub">This page has drifted out of reach.<br />Let us guide you back to familiar stars.</p>
      </div>
      <div className="hero__join">
        <Link href="/" className="hero__join-link">Back to home <ArrowUpRight /></Link>
      </div>
    </section>
  );
}

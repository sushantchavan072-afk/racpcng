import Link from 'next/link';
import { avenues } from '../../data/club';
import { PageHero } from '../../components/site';
import { ArrowUpRight } from '../../components/icons';

export const metadata = { title: 'Serve' };

export default function Serve() {
  return (
    <>
      <PageHero eyebrow="Serve" title={<>Seven ways to <em>show up</em></>}>
        Every project sits in one of Rotaract&apos;s seven avenues of service. Pick the one that fits you, or try them all.
      </PageHero>
      <section className="section-light">
        <ol className="avenues">
          {avenues.map((a, i) => (
            <li key={a.name}>
              <span className="avenues__num">{String(i + 1).padStart(2, '0')}</span>
              <h2>{a.name}</h2>
              <p>{a.text}</p>
            </li>
          ))}
        </ol>
        <Link href="/join" className="btn btn--dark">Join a project <ArrowUpRight /></Link>
      </section>
    </>
  );
}

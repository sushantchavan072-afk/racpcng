import Link from 'next/link';
import { postsNewestFirst, formatDate } from '../../data/club';
import { PageHero, Photo, Section } from '../../components/site';
import { ArrowUpRight } from '../../components/icons';

export const metadata = { title: 'Stories', description: "Stories from the club’s journal: projects, people and the thinking behind our year of service." };

export default function Blog() {
  const [lead, ...rest] = postsNewestFirst;
  return (
    <>
      <PageHero tone="paper" eyebrow="Journal" title={<>The <em>journal</em></>} lead="Reflections, chronicles and the occasional confession, written by our members." />
      <Section tone="light">
        <Link href={`/blog/${lead.slug}`} className="post-feature">
          <Photo src={lead.image} className="post-feature__photo photo--table" sizes="(min-width: 900px) 55vw, 100vw" />
          <div className="post-feature__body">
            <p className="post-card__meta">Latest · {lead.tag} · {formatDate(lead.date)}</p>
            <h2>{lead.title}</h2>
            <p>{lead.excerpt}</p>
            <span className="link-arrow">Read the piece <ArrowUpRight /></span>
          </div>
        </Link>
        <ul className="post-list">
          {rest.map((p) => (
            <li key={p.slug}>
              <Link href={`/blog/${p.slug}`}>
                <span>{formatDate(p.date)}</span>
                <h3>{p.title}</h3>
                <span>{p.tag}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}

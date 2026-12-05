import Link from 'next/link';
import { postsNewestFirst, formatDate } from '../../data/club';
import { PageHero, Photo, Section } from '../../components/site';
import { ArrowUpRight } from '../../components/icons';

export const metadata = { title: 'Stories', description: "Stories from the club’s journal: projects, people and the thinking behind our year of service." };

export default function Blog() {
  return (
    <>
      <PageHero eyebrow="Journal" title={<>The <em>journal</em></>} lead="Reflections, chronicles and the occasional confession, written by our members." />
      <Section tone="light">
        <ul className="posts">
          {postsNewestFirst.map((p) => (
            <li key={p.slug}>
              <Link href={`/blog/${p.slug}`} className="post-card">
                <Photo src={p.image} className="post-card__photo photo--table" />
                <p className="post-card__meta">{p.tag} · {formatDate(p.date)}</p>
                <h2>{p.title}</h2>
                <p>{p.excerpt}</p>
                <span className="link-arrow">Read the piece <ArrowUpRight /></span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}

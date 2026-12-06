import { notFound } from 'next/navigation';
import Link from 'next/link';
import { posts, postsNewestFirst, formatDate } from '../../../data/club';
import { PageHero, Photo, Section, ButtonLink } from '../../../components/site';

export const dynamicParams = false;
export const generateStaticParams = () => posts.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = posts.find((x) => x.slug === slug);
  return { title: p?.title, description: p?.excerpt, openGraph: { type: 'article', publishedTime: p?.date, url: './', siteName: 'Rotaract Club of Pune Camp Next Gen', locale: 'en_IN' } };
}

export default async function Post({ params }) {
  const { slug } = await params;
  const p = posts.find((x) => x.slug === slug);
  if (!p) notFound();
  // the next-older pieces, round to the newest: every piece is someone's "keep reading"
  const at = postsNewestFirst.findIndex((x) => x.slug === slug);
  const more = [1, 2, 3].map((k) => postsNewestFirst[(at + k) % postsNewestFirst.length]).filter((x, k, all) => x.slug !== slug && all.indexOf(x) === k);
  return (
    <>
      <PageHero eyebrow={`${p.tag} · ${formatDate(p.date)}`} title={p.title} lead={p.excerpt} crumbs={[['Journal', '/blog'], [p.title]]} />
      <Photo src={p.image} className="post-cover photo--table" />
      <Section tone="light">
        <article className="prose narrow">
          {p.body.map((b, i) =>
            b.h2 ? <h2 key={i}>{b.h2}</h2>
            : b.quote ? <blockquote key={i}>{b.quote}</blockquote>
            : b.list ? <ul key={i}>{b.list.map((li) => <li key={li}>{li}</li>)}</ul>
            : <p key={i}>{b.p}</p>)}
          {p.tag === 'Avenues' && <ButtonLink href="/avenues" dark>See all seven avenues</ButtonLink>}
        </article>
      </Section>
      {more.length > 0 && (
        <Section tone="light" eyebrow="Keep reading" title="More from the journal">
          <ul className="post-list">
            {more.map((x) => (
              <li key={x.slug}><Link href={`/blog/${x.slug}`}><span>{formatDate(x.date)}</span><h3>{x.title}</h3><span>{x.tag}</span></Link></li>
            ))}
          </ul>
        </Section>
      )}
    </>
  );
}

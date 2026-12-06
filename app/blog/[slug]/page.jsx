import { notFound } from 'next/navigation';
import { posts, formatDate } from '../../../data/club';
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
  return (
    <>
      <PageHero eyebrow={`${p.tag} · ${formatDate(p.date)}`} title={p.title} lead={p.excerpt} />
      <Photo src={p.image} className="post-cover photo--table" />
      <Section tone="light">
        <article className="prose narrow">
          {p.body.map((b, i) =>
            b.h2 ? <h2 key={i}>{b.h2}</h2>
            : b.quote ? <blockquote key={i}>{b.quote}</blockquote>
            : b.list ? <ul key={i}>{b.list.map((li) => <li key={li}>{li}</li>)}</ul>
            : <p key={i}>{b.p}</p>)}
          <ButtonLink href="/blog" dark>Continue reading</ButtonLink>
        </article>
      </Section>
    </>
  );
}

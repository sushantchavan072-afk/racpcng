import Link from 'next/link';
import { notFound } from 'next/navigation';
import { avenues, avenueTeam, avenueEvents, dateParts, PERSON_FIELDS } from '../../../data/club';
import { PageHero, Section, Cards, MemberGrid, EventList, ButtonLink } from '../../../components/site';
import { ArrowUpRight } from '../../../components/icons';
import Form from '../../../components/form';

export const dynamicParams = false;
export const revalidate = 3600; // so "Next" moves on once an event has passed
export const generateStaticParams = () => avenues.map((a) => ({ slug: a.slug }));

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const a = avenues.find((x) => x.slug === slug);
  return { title: a?.name, description: a?.text };
}

export default async function Avenue({ params }) {
  const { slug } = await params;
  const i = avenues.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const a = avenues[i];
  const { director } = avenueTeam(a);
  const { upcoming, past } = avenueEvents(a);
  const next = upcoming[0];
  const prev = avenues[(i - 1 + avenues.length) % avenues.length];
  const after = avenues[(i + 1) % avenues.length];

  return (
    <>
      <PageHero eyebrow={a.focus} title={a.name} lead={a.text} crumbs={[['Avenues', '/avenues'], [a.name]]} />

      <section className="split split--top">
        <div className="prose">
          <p className="eyebrow">The avenue</p>
          {a.intro.map((p) => <p key={p} className="lead-p">{p}</p>)}
        </div>
        <dl className="avenue-facts">
          <div><dt>Director</dt><dd>{director ? `${director.name}, ${director.role}` : 'Being appointed'}</dd></div>
          <div><dt>The year’s aim</dt><dd>{a.aim}</dd></div>
          <div><dt>Initiatives this year</dt><dd>{upcoming.length + past.length}</dd></div>
          <div><dt>Next</dt><dd>{next
            ? <Link href={`/events/${next.slug}`} className="link-arrow">{dateParts(next.date).day} {dateParts(next.date).month} · {next.title.split('|')[0].trim()} <ArrowUpRight /></Link>
            : 'Being planned'}</dd></div>
        </dl>
      </section>

      <Section tone="light" eyebrow="Focus" title="Where we put our effort">
        <Cards items={a.focusAreas} />
      </Section>

      <Section eyebrow="Signature initiatives" title="What we are known for">
        <ul className="signature">
          {a.signature.map((s) => <li key={s.name}><h3>{s.name}</h3><p>{s.body}</p></li>)}
        </ul>
      </Section>

      {director && (
        <Section tone="light" eyebrow="Leading the avenue" title="The person behind it">
          <div className="solo">
            <MemberGrid members={[director]} />
            <div className="solo__text">
              <p className="solo__name">{director.name}</p>
              <p className="solo__role">{director.role}</p>
              <blockquote>{a.aim}</blockquote>
              <ButtonLink href="/contact">Write to the avenue</ButtonLink>
            </div>
          </div>
        </Section>
      )}

      <EventList events={upcoming} title="Upcoming" empty="New initiatives for this avenue are being planned." />
      {past.length > 0 && <EventList events={past} title="Seasons past" />}

      <section className="split split--top">
        <div className="prose">
          <p className="eyebrow">Get involved</p>
          <h2>Bring an idea, a venue or a pair of hands</h2>
          <p>Partners, volunteers and members with a project in mind are welcome. The board replies personally.</p>
        </div>
        <Form title={`Work with ${a.name}`} subject={`${a.name} avenue`} fields={[
          ...PERSON_FIELDS.slice(0, 2),
          { name: 'message', label: 'Message', rows: 4, required: true },
        ]} />
      </section>

      <nav className="avenue-nav" aria-label="Other avenues">
        <Link href={`/avenues/${prev.slug}`}><small>Previous avenue</small>{prev.name}</Link>
        <Link href={`/avenues/${after.slug}`}><small>Next avenue</small>{after.name}</Link>
      </nav>
    </>
  );
}

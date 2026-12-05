import { sponsorTiers, waysToHelp, stats, PERSON_FIELDS } from '../../data/club';
import { PageHero, Section, Cards, Stats, ButtonLink } from '../../components/site';
import Form from '../../components/form';

export const metadata = { title: 'Sponsorship' };

export default function Sponsorship() {
  return (
    <>
      <PageHero eyebrow="Sponsorship" title={<>Fund the work, <em>see the result</em></>} lead="Sponsorship pays for materials, transport and venues. Every rupee is accounted for in the project report, and we send it to you.">
        <ButtonLink href="#enquiry">Become a sponsor</ButtonLink>
      </PageHero>
      <Section tone="light" eyebrow="Partnership packages" title="Three ways to partner" lead="Amounts are set per project, because a plantation drive and a skills workshop cost very different things.">
        <ul className="tiers">
          {sponsorTiers.map((t) => (
            <li key={t.name}>
              <h3>{t.name}</h3>
              <p className="tiers__scope">{t.scope}</p>
              <ul className="checks">{t.perks.map((p) => <li key={p}>{p}</li>)}</ul>
              <a href="#enquiry" className="link-arrow">Enquire →</a>
            </li>
          ))}
        </ul>
      </Section>
      <Stats stats={stats} />
      <Section eyebrow="Other ways" title="Not just funding"><Cards items={waysToHelp.slice(1)} /></Section>
      <section className="split split--top" id="enquiry">
        <div className="prose">
          <p className="eyebrow">Sponsorship enquiry</p>
          <h2>Tell us how you would like to help</h2>
          <ul className="checks">
            <li>A written report for every project you fund</li>
            <li>Your logo on project creatives and banners</li>
            <li>In-kind support acknowledged exactly like funding</li>
          </ul>
        </div>
        <Form title="Sponsorship form" subject="Sponsorship enquiry" submitLabel="Send enquiry" fields={[
          ...PERSON_FIELDS,
          { name: 'organisation', label: 'Organisation', required: true, autoComplete: 'organization' },
          { name: 'tier', label: 'How would you like to help?', options: [...sponsorTiers.map((t) => t.name), 'In-kind support', 'Not sure yet'] },
          { name: 'message', label: 'Anything we should know?', rows: 4 },
        ]} />
      </section>
    </>
  );
}

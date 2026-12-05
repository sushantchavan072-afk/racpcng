import { sponsorTiers, waysToHelp, stats, PERSON_FIELDS } from '../../data/club';
import { PageHero, Section, Cards, Stats, ButtonLink } from '../../components/site';
import Form from '../../components/form';

export const metadata = { title: 'Sponsorship', description: 'Partner with the club on a project, an avenue or the whole year, and see exactly where your support goes.' };

export default function Sponsorship() {
  return (
    <>
      <PageHero eyebrow="Patronage" title={<>Patronage, <em>with purpose</em></>} lead="Your patronage underwrites materials, venues and passage. Every rupee is recorded in a project report, presented to you personally."
        aside={<p className="hero-stat"><b>{sponsorTiers.length}</b><span>Tiers of patronage, each shaped around the project</span></p>}>
        <ButtonLink href="#enquiry">Become a patron</ButtonLink>
      </PageHero>
      <Section tone="light" eyebrow="Patronage" title="Three tiers of patronage" lead="Each contribution is tailored to the project, for no two initiatives are alike.">
        <ul className="tiers">
          {sponsorTiers.map((t) => (
            <li key={t.name}>
              <h3>{t.name}</h3>
              <p className="tiers__scope">{t.scope}</p>
              <ul className="checks">{t.perks.map((p) => <li key={p}>{p}</li>)}</ul>
              <a href="#enquiry" className="link-arrow">Enquire privately →</a>
            </li>
          ))}
        </ul>
      </Section>
      <Stats stats={stats} />
      <Section eyebrow="Other gestures" title="Beyond patronage"><Cards items={waysToHelp.slice(1)} /></Section>
      <section className="split split--top" id="enquiry">
        <div className="prose">
          <p className="eyebrow">A private enquiry</p>
          <h2>Tell us how you would like to contribute</h2>
          <ul className="checks">
            <li>A personal report for every project you underwrite</li>
            <li>Your mark on project creatives and banners</li>
            <li>Gifts in kind honoured exactly as funds</li>
          </ul>
        </div>
        <Form title="Patronage enquiry" subject="Patronage enquiry" submitLabel="Send enquiry" fields={[
          ...PERSON_FIELDS,
          { name: 'organisation', label: 'Organisation', required: true, autoComplete: 'organization' },
          { name: 'tier', label: 'How would you like to contribute?', options: [...sponsorTiers.map((t) => t.name), 'A gift in kind', 'I would like to discuss'] },
          { name: 'message', label: 'Anything we should know?', rows: 4 },
        ]} />
      </section>
    </>
  );
}

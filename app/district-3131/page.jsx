import { district, districtGovernor, drr } from '../../data/rotary';
import { PageHero, Section, Cards, Stats, LeaderMessage } from '../../components/site';

export const metadata = { title: 'District 3131', description: 'Rotaract District 3131: the district our club belongs to, its leadership and its theme for the year.' };

export default function District() {
  return (
    <>
      <PageHero eyebrow="Our district" title={<>Rotaract <em>District 3131</em></>} lead={district.intro}>
        <a href={district.website} target="_blank" rel="noopener noreferrer" className="btn btn--inline">District website ↗</a>
      </PageHero>
      <Stats stats={district.stats} photo="hero.jpg" />
      <Section tone="light" eyebrow="About the district" title="Pune and Raigad, as one">
        <div className="prose-aside">
          <div className="prose narrow">{district.about.map((p) => <p key={p}>{p}</p>)}</div>
          <dl className="facts facts--light">{district.facts.map((f) => <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>)}</dl>
        </div>
      </Section>
      <Section eyebrow="What the district does" title="Greater than any one club"><Cards items={district.roles.map((r) => ({ title: r.title, body: r.body }))} /></Section>
      <Section tone="light" eyebrow="Leadership" title="Those who lead us this year">
        <LeaderMessage leader={districtGovernor} />
        <LeaderMessage leader={drr} />
      </Section>
    </>
  );
}

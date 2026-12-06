import { rotary, riPresident } from '../../data/rotary';
import { PageHero, Section, Cards, Stats, LeaderMessage } from '../../components/site';

export const metadata = { title: 'Rotary International', description: "Rotary International: its vision, mission, the Four-Way Test and this year’s leadership messages." };

export default function RotaryInfo() {
  return (
    <>
      <PageHero eyebrow={`Founded ${rotary.founded}`} title={<>Rotary <em>International</em></>} lead={rotary.intro}>
        <a href={rotary.website} target="_blank" rel="noopener noreferrer" className="btn btn--inline">rotary.org ↗</a>
      </PageHero>
      <Section tone="light" eyebrow="History" title="From one meeting in Chicago">
        <div className="prose-aside">
          <div className="prose narrow">{rotary.history.map((p) => <p key={p}>{p}</p>)}</div>
          <dl className="facts facts--light">{rotary.historyFacts.map((f) => <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>)}</dl>
        </div>
      </Section>
      <Stats stats={rotary.stats} photo="hero.jpg" />
      <Section eyebrow="Vision and mission" title="What Rotary is for">
        <div className="two-col">
          <div className="pane"><p className="eyebrow">Vision</p><p>{rotary.vision}</p></div>
          <div className="pane"><p className="eyebrow">Mission</p><p>{rotary.mission}</p></div>
        </div>
      </Section>
      <Section tone="light" eyebrow="Timeline" title="Moments that shaped Rotary">
        <ol className="timeline" style={{ '--rows': Math.ceil(rotary.timeline.length / 2) }}>{rotary.timeline.map((t) => <li key={t.year}><span className="tile">{t.year}</span><p>{t.text}</p></li>)}</ol>
      </Section>
      <Section eyebrow="The Four-Way Test" title="Of the things we think, say or do">
        <ol className="fourway">{rotary.fourWayTest.map((q) => <li key={q}>{q}</li>)}</ol>
      </Section>
      <Section tone="light" eyebrow="Areas of focus" title="Seven causes"><Cards items={rotary.areasOfFocus.map((a) => ({ title: a.name, body: a.body }))} /></Section>
      <Section eyebrow="RI President’s message" title={riPresident.theme}><LeaderMessage leader={riPresident} /></Section>
    </>
  );
}

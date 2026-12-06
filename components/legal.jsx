import { Fragment } from 'react';
import { PageHero, Section } from './site';

export default function LegalPage({ eyebrow, title, lead, sections }) {
  return (
    <>
      <PageHero eyebrow={eyebrow} title={title} lead={lead} />
      <Section tone="light">
        <div className="prose narrow">
          {sections.map(([h, body]) => <Fragment key={h}><h2>{h}</h2><p>{body}</p></Fragment>)}
          <p className="muted">Last updated December 2026.</p>
        </div>
      </Section>
    </>
  );
}

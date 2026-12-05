import { avenues, PERSON_FIELDS } from '../../data/club';
import { PageHero } from '../../components/site';
import Form from '../../components/form';

export const metadata = { title: 'Board application' };

export default function BodApplication() {
  return (
    <>
      <PageHero eyebrow="Board application" title={<>Stand for <em>the board</em></>} lead="Members who have completed one full Rotaract year with good attendance can apply for a board position ahead of the election cycle." />
      <section className="split split--top">
        <div className="prose">
          <p className="eyebrow">Before you apply</p>
          <h2>What the board looks for</h2>
          <ul className="checks">
            <li>At least one full year as an inducted member</li>
            <li>Regular attendance at meetings and projects</li>
            <li>A project you led or co-led</li>
            <li>A clear plan for the portfolio you are applying for</li>
          </ul>
          <p>Applications are reviewed by the current board and the club mentor. Shortlisted members present their plan to the general body.</p>
        </div>
        <Form title="Board candidature" subject="Board application" submitLabel="Submit candidature" fields={[
          ...PERSON_FIELDS,
          { name: 'position', label: 'Position applied for', required: true, options: ['President Elect', 'Secretary', 'Treasurer', ...avenues.map((a) => a.lead), 'Open to any position'] },
          { name: 'since', label: 'Member since (year)', required: true, pattern: '20[0-9]{2}', title: 'Enter a year like 2025' },
          { name: 'projects', label: 'Projects you led or co-led', rows: 3, required: true },
          { name: 'plan', label: 'Your plan for the portfolio', rows: 5, required: true, minLength: 40 },
        ]} />
      </section>
    </>
  );
}

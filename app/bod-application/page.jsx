import { avenues, PERSON_FIELDS } from '../../data/club';
import { PageHero } from '../../components/site';
import Form from '../../components/form';

export const metadata = { title: 'Board application', description: "Apply to serve on the club’s board of directors for the coming Rotaract year." };

export default function BodApplication() {
  return (
    <>
      <PageHero eyebrow="Board candidature" title={<>A seat at <em>the board</em></>} lead="Members who have completed a full Rotaract year with good attendance are invited to stand for the board ahead of the election cycle." />
      <section className="split split--top">
        <div className="prose">
          <p className="eyebrow">Before you apply</p>
          <h2>The qualities we seek</h2>
          <ul className="checks">
            <li>At least one full year as an inducted member</li>
            <li>Regular attendance at meetings and projects</li>
            <li>A project you led or co-led</li>
            <li>A clear plan for the portfolio you are applying for</li>
          </ul>
          <p>Applications are reviewed by the current board and the club mentor. Shortlisted members are invited to present their vision to the general body.</p>
        </div>
        <Form title="Your candidature" subject="Board application" submitLabel="Present my candidature" fields={[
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

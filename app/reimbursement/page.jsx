import { events } from '../../data/club';
import { PageHero } from '../../components/site';
import { ClaimForm } from '../../components/ui';
import '../admin/admin.css';

export const metadata = { title: 'Reimbursement claim', description: 'Members of Rotaract Club of Pune Camp Next Gen: send a bill to be paid back for club expenses.', robots: { index: false } };

export default function Reimbursement() {
  const recent = [...events].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 15).map((e) => e.title.split('|')[0].trim());
  return (
    <>
      <PageHero tone="paper" eyebrow="Members" title={<>Paid <em>back</em></>} lead="Spent your own money on a project or a meeting? Send the bill here and the Treasurer will settle it." />
      <section className="split split--top">
        <div className="prose">
          <p className="eyebrow">How it works</p>
          <ol className="steps">
            <li><h3>Send the claim</h3><p>With a photo of the bill. Only members on the club’s list can send one.</p></li>
            <li><h3>The Treasurer checks it</h3><p>Against the club’s records.</p></li>
            <li><h3>You are paid back</h3><p>Usually by UPI.</p></li>
          </ol>
        </div>
        <ClaimForm events={recent} />
      </section>
    </>
  );
}

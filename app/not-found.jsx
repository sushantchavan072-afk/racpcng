import Link from 'next/link';
import { PageHero } from '../components/site';

export default function NotFound() {
  return (
    <PageHero eyebrow="404" title="This page has wandered off">
      <Link href="/" className="link-arrow">Back to home</Link>
    </PageHero>
  );
}

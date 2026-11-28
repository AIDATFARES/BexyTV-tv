import Link from 'next/link';
import Icon from '@/components/Icon';

export const metadata = {
  title: { absolute: 'BexyTV | Page Not Found (404)' },
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="container not-found">
      <p className="not-found__code gradient-text">404</p>
      <h1>We could not find that page</h1>
      <p className="lead">It may have moved, or the link has a typo. These pages should get you back on track.</p>
      <div className="btn-row btn-row--center" style={{ marginTop: 28 }}>
        <Link href="/" className="btn btn--primary">Back to BexyTV home <Icon name="arrow" /></Link>
        <Link href="/pricing/" className="btn btn--secondary">Plans &amp; pricing</Link>
        <Link href="/contact/" className="btn btn--ghost">Contact</Link>
      </div>
    </section>
  );
}

import Link from 'next/link';
import Logo from './Logo';
import WhatsAppButton from './WhatsAppButton';
import { footerNav } from '@/data/navigation';
import { whatsappMessages } from '@/config/site';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Logo />
            <p>
              <Link href="/">BexyTV</Link> streams <Link href="/channels/">live TV, sport and films</Link> in up to 4K to the screens you already own, with <Link href="/pricing/">3, 6 and 12-month plans</Link> and <Link href="/support/">round-the-clock help</Link> on WhatsApp.
            </p>
            <ul className="footer-region" aria-label="Regions served">
              <li>USA</li>
              <li>Canada</li>
              <li>Europe</li>
            </ul>
            <WhatsAppButton message={whatsappMessages.footer} size="sm">
              Chat on WhatsApp
            </WhatsAppButton>
          </div>
          {footerNav.map((col) => (
            <nav key={col.title} className="footer-col" aria-label={col.title}>
              <p className="heading-style footer-col__title">{col.title}</p>
              <ul>
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href}>{l.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="footer-bottom">
          <p>© {year} BexyTV. All rights reserved.</p>
          <p>
            Device, app and channel names belong to their owners and are mentioned only to describe compatibility.
          </p>
        </div>
      </div>
    </footer>
  );
}

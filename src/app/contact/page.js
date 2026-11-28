import Link from 'next/link';
import Icon from '@/components/Icon';
import ContactForm from '@/components/ContactForm';
import WhatsAppButton from '@/components/WhatsAppButton';
import { JsonLd, PageHero } from '@/components/ui';
import { facts, site, whatsappMessages } from '@/config/site';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'BexyTV | Contact: Free Trial, Channel Checks & Setup Help';
const description =
  'BexyTV on WhatsApp 24/7: request a free trial, check that your channels are included, get setup help on any device or ask about plans and screens.';
const path = '/contact/';

export const metadata = buildMetadata({ title, description, path });

export default function ContactPage() {
  const crumbs = [{ name: 'Contact', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'ContactPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Contact"
        title="Contact BexyTV"
        lead="WhatsApp is the quickest way to reach BexyTV, at any hour. Ask about [plans](/pricing/), check a channel, request a free trial or get [setup help](/installation/) and troubleshooting."
      />

      <section className="section">
        <div className="container contact-grid">
          <div className="grid" style={{ gap: 20 }}>
            <div className="card contact-card">
              <div className="icon-badge"><Icon name="whatsapp" /></div>
              <h2 style={{ fontSize: '1.3rem', marginBottom: 4 }}>Chat on WhatsApp</h2>
              <p>{facts.supportHours ? `We answer ${facts.supportHours}, weekends and holidays included.` : 'Write any time and we will reply as soon as we can.'}</p>
              <WhatsAppButton message={whatsappMessages.hero} block>Chat on WhatsApp</WhatsAppButton>
            </div>
            {site.contact.email && (
              <div className="card contact-card">
                <div className="icon-badge"><Icon name="mail" /></div>
                <h2 style={{ fontSize: '1.3rem' }}>Email</h2>
                <p><a href={`mailto:${site.contact.email}`}>{site.contact.email}</a></p>
              </div>
            )}
            <div className="card contact-card">
              <p className="heading-style contact-card__title" style={{ fontSize: '1.15rem' }}>Quick links</p>
              <ul className="req-list" style={{ margin: 0 }}>
                <li><Icon name="arrow" /> <Link href="/pricing/">Plans &amp; pricing</Link></li>
                <li><Icon name="arrow" /> <Link href="/installation/">Setup guides</Link></li>
                <li><Icon name="arrow" /> <Link href="/faq/">Frequently asked questions</Link></li>
                <li><Icon name="arrow" /> <Link href="/channels/">Channels</Link></li>
              </ul>
            </div>
          </div>

          <div className="card contact-card">
            <h2 style={{ fontSize: '1.4rem' }}>Write to BexyTV</h2>
            <p className="muted" style={{ marginBottom: 24 }}>
              Fill in the fields and we turn them into a WhatsApp message you can send in one tap. For setup questions, adding your device model saves a round of messages. The <Link href="/faq/">FAQ</Link> may already have the answer.
            </p>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}

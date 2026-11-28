import Link from 'next/link';
import Icon from '@/components/Icon';
import FaqAccordion from '@/components/FaqAccordion';
import WhatsAppButton from '@/components/WhatsAppButton';
import { CtaBand, JsonLd, PageHero, RichText, SectionHead } from '@/components/ui';
import { facts, site, whatsappMessages } from '@/config/site';
import { faqCategories } from '@/data/faq';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'BexyTV | 24/7 IPTV Support: Setup, Buffering & Login Help';
const description =
  'BexyTV support: 24/7 help on WhatsApp, a setup guide for every device, fixes for buffering, login errors and blank TV guides, and a 5-day refund window.';
const path = '/support/';

export const metadata = buildMetadata({ title, description, path });

const tips = [
  { icon: 'clock', title: 'Power-cycle', text: 'Switch off the TV device and the router for half a minute, then turn them back on. It clears most short-lived glitches. If the problem returns, see the [FAQ](/faq/).' },
  { icon: 'wifi', title: 'Steady the connection', text: 'Plug in an Ethernet cable or move to 5 GHz Wi-Fi, and pause large downloads while you watch. The [buffering guide](/blog/stop-iptv-buffering/) explains why.' },
  { icon: 'epg', title: 'Reload the playlist', text: 'In the player settings, refresh the playlist and the [TV guide](/blog/iptv-tv-guide-epg/) so you have the newest channels and listings.' },
  { icon: 'play', title: 'Switch the decoder', text: 'Black screen or choppy video on one channel? Flip the player’s decoder between hardware (HW) and software (SW), as shown in your [setup guide](/installation/).' },
];

export default function SupportPage() {
  const crumbs = [{ name: 'Help center', path }];
  const troubleshooting = faqCategories.find((c) => c.id === 'troubleshooting')?.items || [];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow={facts.supportHours ? `${facts.supportHours} support` : 'Support'}
        title="BexyTV help center"
        lead={`Something not working? Message BexyTV on WhatsApp${facts.supportHours === '24/7' ? ', day or night,' : ''} or try the [setup guides](/installation/) and quick fixes on this page first.`}
      >
        <div className="btn-row">
          <WhatsAppButton message={whatsappMessages.support} size="lg">Chat on WhatsApp</WhatsAppButton>
        </div>
      </PageHero>

      <section className="section" aria-labelledby="help-title">
        <div className="container">
          <SectionHead eyebrow="Help yourself" title="Where to look first" id="help-title" />
          <div className="grid grid--3">
            <Link href="/installation/" className="card card--hover">
              <div className="icon-badge"><Icon name="guide" /></div>
              <h3>Setup guides</h3>
              <p>Short walkthroughs for each supported device.</p>
            </Link>
            <Link href="/faq/" className="card card--hover">
              <div className="icon-badge"><Icon name="info" /></div>
              <h3>FAQ</h3>
              <p>Plans, devices, payment and refunds explained.</p>
            </Link>
            <Link href="/contact/" className="card card--hover">
              <div className="icon-badge"><Icon name="chat" /></div>
              <h3>Contact form</h3>
              <p>Describe the problem and send it to us on WhatsApp.</p>
            </Link>
          </div>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="tips-title">
        <div className="container">
          <SectionHead eyebrow="Quick fixes" title="Four quick fixes worth trying first" id="tips-title">
            Work through these in order. Between them they sort out most playback trouble. For the deeper version, read the [buffering guide](/blog/stop-iptv-buffering/).
          </SectionHead>
          <ol className="grid grid--4" style={{ listStyle: 'none', padding: 0 }}>
            {tips.map((t, i) => (
              <li key={t.title} className="card">
                <div className="icon-badge"><Icon name={t.icon} /></div>
                <h3><span className="muted">{i + 1}.</span> {t.title}</h3>
                <p><RichText text={t.text} /></p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section" aria-labelledby="ts-faq">
        <div className="container" style={{ maxWidth: 880 }}>
          <SectionHead eyebrow="Troubleshooting" title="Problems we hear about most" center id="ts-faq" />
          <FaqAccordion items={troubleshooting} defaultOpen={-1} />
        </div>
      </section>

      <CtaBand
        title="Still not sorted?"
        text="Send your device model and a photo of the error through the [contact page](/contact/), and a real person will pick it up."
        primary={{ href: '/installation/', label: 'Open the setup guides' }}
        whatsappMessage={whatsappMessages.support}
        whatsappLabel="Message support"
      />
    </>
  );
}

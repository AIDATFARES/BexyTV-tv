import Link from 'next/link';
import Icon from '@/components/Icon';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import WhatsAppButton from '@/components/WhatsAppButton';
import { whatsappMessages } from '@/config/site';
import { features } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'BexyTV | IPTV Features: 4K, TV Guide, VOD & 3 Screens';
const description =
  'BexyTV features: 4K and Full HD streams, a built-in TV guide, 200,000+ movies & series on demand, Xtream & M3U logins, up to 3 screens and 99.9% server uptime.';
const path = '/features/';

export const metadata = buildMetadata({ title, description, path });

/** BexyTV vs cable and satellite. Every BexyTV cell reflects confirmed config facts. */
const comparison = [
  { row: 'Picture', us: '4K Ultra HD and Full HD streams', them: 'Varies by package and box' },
  { row: 'Hardware', us: 'Your own TV, streaming stick, phone or laptop', them: 'A provider box, often rented monthly' },
  { row: 'Commitment', us: 'Prepaid 3, 6 or 12-month plans', them: 'Contracts of 12 to 24 months are common' },
  { row: 'Getting started', us: 'Install an app and sign in, guided step by step', them: 'Technician visit or dish installation' },
  { row: 'Away from the TV', us: 'Phones, tablets and laptops included', them: 'Depends on the provider' },
  { row: 'Help', us: 'WhatsApp chat, 24/7', them: 'Call centres and hold music' },
  { row: 'Trial', us: 'Free trial on request', them: 'Seldom offered' },
];

export default function FeaturesPage() {
  const crumbs = [{ name: 'Features', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Features"
        title="BexyTV features: what you get with every plan"
        lead="BexyTV bundles live TV, sport and a large on-demand library into one subscription, with 4K streams, a [built-in TV guide](/blog/iptv-tv-guide-epg/), apps for the [devices you already own](/devices/) and real people on WhatsApp day and night."
      >
        <div className="btn-row">
          <Link href="/pricing/" className="btn btn--primary">View plans <Icon name="arrow" /></Link>
          <WhatsAppButton message={whatsappMessages.freeTrial} variant="outline">Try it free</WhatsAppButton>
        </div>
      </PageHero>

      <section className="section" aria-labelledby="feat-title">
        <div className="container">
          <SectionHead eyebrow="In every plan" title="Eight things every BexyTV plan includes" id="feat-title" />
          <CardGrid items={features} cols={4} />
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="cmp-title">
        <div className="container">
          <SectionHead eyebrow="Compare" title="BexyTV or cable: how they compare" id="cmp-title">
            A broad comparison with a typical cable or satellite package. Every provider is different, so treat it as a guide and check [BexyTV prices](/pricing/) for exact figures.
          </SectionHead>
          <p className="table-hint">Swipe sideways to see the full table →</p>
          <div className="table-wrap" tabIndex={0} role="region" aria-label="BexyTV compared with cable and satellite">
            <table className="compare-table">
              <thead>
                <tr>
                  <th scope="col">Feature</th>
                  <th scope="col" className="is-highlight">BexyTV</th>
                  <th scope="col">Typical cable / satellite</th>
                </tr>
              </thead>
              <tbody>
                {comparison.map((c) => (
                  <tr key={c.row}>
                    <th scope="row">{c.row}</th>
                    <td className="is-highlight">{c.us}</td>
                    <td className="cell-unknown">{c.them}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="how-title">
        <div className="container">
          <SectionHead eyebrow="How it works" title="What you need to watch BexyTV" id="how-title" />
          <div className="grid grid--3">
            <div className="card">
              <div className="icon-badge"><Icon name="doc" /></div>
              <h3>Your BexyTV login</h3>
              <p>Once your <Link href="/order/">order</Link> is confirmed, support sends an Xtream Codes login or an M3U link, or a portal address if you use a MAG box.</p>
            </div>
            <div className="card">
              <div className="icon-badge"><Icon name="play" /></div>
              <h3>A compatible player</h3>
              <p>
                Any good IPTV player on your TV, stick, phone or computer. Not sure which login to use? Read{' '}
                <Link href="/blog/xtream-codes-vs-m3u/">Xtream Codes vs M3U</Link>.
              </p>
            </div>
            <div className="card">
              <div className="icon-badge"><Icon name="wifi" /></div>
              <h3>Your internet connection</h3>
              <p>
                Home broadband does the rest. A cable or 5 GHz Wi-Fi keeps the picture steady, as our{' '}
                <Link href="/blog/stop-iptv-buffering/">buffering guide</Link> explains.
              </p>
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        title="Judge BexyTV on your own TV"
        text="Ask for a free trial on WhatsApp, or go straight to the [plans and prices](/pricing/)."
        whatsappMessage={whatsappMessages.freeTrial}
        whatsappLabel="Ask for a free trial"
      />
    </>
  );
}

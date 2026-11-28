import Link from 'next/link';
import Icon from '@/components/Icon';
import PlayerShowcase from '@/components/PlayerShowcase';
import WhatsAppButton from '@/components/WhatsAppButton';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'BexyTV | 50,000+ Live Channels in 4K & Full HD';
const description =
  'BexyTV channels: 50,000+ live channels from around the world in 4K and Full HD, sorted by country with a TV guide, plus 200,000+ movies & series on demand.';
const path = '/channels/';

export const metadata = buildMetadata({ title, description, path });

export default function ChannelsPage() {
  const crumbs = [{ name: 'Channels', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'CollectionPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Channels & on demand"
        title="BexyTV channels: live TV, sport and 200,000+ titles"
        lead="BexyTV carries 50,000+ live channels and 200,000+ movies and series: US locals, sport, news, kids, documentaries and international TV, all sorted by country and category. Got a must-have channel? [Ask support](/contact/) and we will confirm it is in today’s line-up before you pay."
      >
        <div className="btn-row">
          <WhatsAppButton message={whatsappMessages.channels}>Check my channels</WhatsAppButton>
          <Link href="/pricing/" className="btn btn--secondary">See prices</Link>
        </div>
      </PageHero>

      <section className="section" aria-labelledby="lineup-title">
        <div className="container">
          <SectionHead eyebrow="Real player interface & 4K feeds" title="Inside the BexyTV player: live TV, sport and series" id="lineup-title" center>
            Real captures from the player rather than mock-ups: channels from all over the world sorted by country, US local stations, live sport, international news and full series collections, each with its own [TV guide](/blog/iptv-tv-guide-epg/). Filter by type or open any screenshot full size.
          </SectionHead>
          <PlayerShowcase />
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="related-title">
        <div className="container">
          <h2 id="related-title">Before you choose a plan</h2>
          <div className="grid grid--3">
            <Link href="/pricing/" className="card card--hover">
              <div className="icon-badge"><Icon name="plans" /></div>
              <h3>Plans &amp; pricing</h3>
              <p>3, 6 and 12-month plans for one, two or three screens.</p>
            </Link>
            <Link href="/faq/" className="card card--hover">
              <div className="icon-badge"><Icon name="info" /></div>
              <h3>Channel questions</h3>
              <p>How the line-up changes and how to check a channel.</p>
            </Link>
            <Link href="/blog/iptv-tv-guide-epg/" className="card card--hover">
              <div className="icon-badge"><Icon name="epg" /></div>
              <h3>How the TV guide works</h3>
              <p>Reading, refreshing and fixing the IPTV programme guide.</p>
            </Link>
          </div>
        </div>
      </section>

      <CtaBand
        title="Spotted the channels you watch?"
        text="Pick your [BexyTV plan](/pricing/), or send us a list of channels to double-check first."
        whatsappMessage={whatsappMessages.channels}
        whatsappLabel="Send my channel list"
      />
    </>
  );
}

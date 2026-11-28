import Link from 'next/link';
import Icon from '@/components/Icon';
import Reveal from '@/components/Reveal';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { deviceGroups } from '@/data/devices';
import { guides } from '@/data/guides';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'BexyTV | IPTV Setup Guides: Xtream, M3U & MAG Portal';
const description =
  'BexyTV setup guides for 10 devices: step-by-step Xtream Codes, M3U and MAG portal setup, TV guide loading, quick fixes for errors and 24/7 help on WhatsApp.';
const path = '/installation/';

export const metadata = buildMetadata({ title, description, path });

export default function InstallationIndex() {
  const crumbs = [{ name: 'Setup guides', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'CollectionPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Setup guides"
        title="Set up BexyTV on your device"
        lead="Pick the device you watch on and follow a short guide, from getting the player app to your first live channel. Most setups take under ten minutes, and if anything looks different on your screen, BexyTV [support](/support/) can talk you through it on WhatsApp at any hour."
      />

      <section className="section">
        <div className="container">
          {deviceGroups.map((g) => {
            const items = guides.filter((gd) => gd.device.group === g.id);
            if (!items.length) return null;
            return (
              <div key={g.id} className="device-group">
                <h2>{g.label}</h2>
                <div className="device-grid">
                  {items.map((gd, i) => (
                    <Reveal key={gd.slug} delay={(i % 4) * 0.05}>
                      <Link href={`/installation/${gd.slug}/`} className="device-card">
                        <div className="icon-badge"><Icon name={gd.device.icon} /></div>
                        <h3>{gd.device.name}</h3>
                        <p>{gd.steps.length} short steps · {gd.device.store ? gd.device.store : 'Portal setup, no app'}</p>
                        <span className="text-link">Start this guide <Icon name="arrow" /></span>
                      </Link>
                    </Reveal>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHead eyebrow="Checklist" title="Three things to have ready" />
          <div className="grid grid--3">
            <div className="card">
              <div className="icon-badge"><Icon name="doc" /></div>
              <h3>Your BexyTV login</h3>
              <p>Support sends it as soon as your plan or trial is active: an <Link href="/blog/xtream-codes-vs-m3u/">Xtream Codes login or M3U link</Link>, or a portal address for MAG boxes.</p>
            </div>
            <div className="card">
              <div className="icon-badge"><Icon name="wifi" /></div>
              <h3>Steady internet</h3>
              <p>
                Around 15–20 Mbps per Full HD stream and 25–30 Mbps or more for 4K. A cable beats Wi-Fi for TVs, as the <Link href="/blog/stop-iptv-buffering/">buffering guide</Link> shows.
              </p>
            </div>
            <div className="card">
              <div className="icon-badge"><Icon name="play" /></div>
              <h3>A player app</h3>
              <p>Support tells you which player works best on your hardware when you <Link href="/order/">place your order</Link>.</p>
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        title="Rather do it together?"
        text="Send BexyTV your device model through the [contact page](/contact/) and a team member will guide you through each screen."
        primary={{ href: '/pricing/', label: 'See the plans' }}
        whatsappMessage={whatsappMessages.support}
        whatsappLabel="Set it up with us"
      />
    </>
  );
}

import Link from 'next/link';
import { DeviceCard } from '@/components/Sections';
import Reveal from '@/components/Reveal';
import { CtaBand, JsonLd, PageHero } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { deviceGroups, supportedDevices } from '@/data/devices';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'BexyTV | IPTV on Firestick, Smart TV, MAG, Phone & PC';
const description =
  'BexyTV works on Fire TV Stick, Samsung & LG TVs, Android TV, Apple TV, MAG, iPhone, Android, Windows and Mac, with Xtream and M3U logins and up to 3 screens.';
const path = '/devices/';

export const metadata = buildMetadata({ title, description, path });

export default function DevicesPage() {
  const crumbs = [{ name: 'Devices', path }];
  const list = supportedDevices();
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Compatibility"
        title="BexyTV devices: one plan, every screen"
        lead="BexyTV plays through IPTV apps on televisions, streaming sticks, set-top boxes, phones, tablets and computers. Find yours below to see which app store to use, then follow its [setup guide](/installation/)."
      />
      <section className="section">
        <div className="container">
          {deviceGroups.map((g) => {
            const items = list.filter((d) => d.group === g.id);
            if (!items.length) return null;
            return (
              <div key={g.id} className="device-group">
                <h2>{g.label}</h2>
                <div className="device-grid">
                  {items.map((d, i) => (
                    <Reveal key={d.slug} delay={(i % 4) * 0.05}>
                      <DeviceCard device={d} />
                    </Reveal>
                  ))}
                </div>
              </div>
            );
          })}
          <p className="muted" style={{ marginTop: 40 }}>
            Can’t see your device? If it runs an IPTV player that accepts Xtream Codes or M3U, it will probably work. <Link href="/contact/">Ask support</Link> before you order, or read{' '}
            <Link href="/blog/xtream-codes-vs-m3u/">Xtream Codes vs M3U</Link>.
          </p>
        </div>
      </section>
      <CtaBand
        title="Not sure which device to use?"
        text="Tell [BexyTV support](/support/) what is plugged into your TV and we will suggest the smoothest way to watch."
        primary={{ href: '/installation/', label: 'Open the setup guides' }}
        whatsappMessage={whatsappMessages.support}
      />
    </>
  );
}

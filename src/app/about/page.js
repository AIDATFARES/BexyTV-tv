import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'BexyTV | About Us: 4K IPTV for the USA, Canada & Europe';
const description =
  'BexyTV is a 4K IPTV service with 50,000+ live channels, 200,000+ movies & series, setup on everyday devices, a free trial and real people on WhatsApp 24/7.';
const path = '/about/';

export const metadata = buildMetadata({ title, description, path });

const principles = [
  { icon: 'doc', title: 'Say it plainly', text: 'Prices, guides and [policies](/legal/terms/) are published in full, so you decide with all the facts.' },
  { icon: 'devices', title: 'Use what you own', text: 'No proprietary box. BexyTV runs on the [devices already in your home](/devices/), from sticks to laptops.' },
  { icon: 'guide', title: 'Setup without jargon', text: 'Each [setup guide](/installation/) covers one device only, so you read just the steps that apply to you.' },
  { icon: 'chat', title: 'A person, not a ticket', text: 'Messages reach a real team member who looks at your actual setup. Start on the [contact page](/contact/).' },
];

export default function AboutPage() {
  const crumbs = [{ name: 'About', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'AboutPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="About us"
        title="About BexyTV"
        lead="BexyTV is an [IPTV service](/features/) for people who want live TV, sport and films without a cable contract, and without needing to be a tech expert to get there."
      />

      <section className="section">
        <div className="container split">
          <div className="split__media">
            <div className="media-frame">
              <Image src="/images/sections/bexytv-multiscreen-desk.webp" alt="A television, a laptop and a phone on a desk, each showing a film library" width={1024} height={1024} sizes="(max-width: 900px) 100vw, 540px" />
            </div>
          </div>
          <div className="prose">
            <h2>What BexyTV does</h2>
            <p>
              BexyTV delivers live channels and an on-demand library over your home internet, in up to 4K. There is no dish to fit and no box to rent: you install a player app on a <Link href="/devices/">device you already have</Link>, enter the login we send, and the channels appear, sorted by country and category.
            </p>
            <h2>About the name</h2>
            <p>
              We write it as one word, BexyTV, and that is the spelling on the logo and on every page. Plenty of viewers say Bexy TV out loud and search for it that way, and some look for the domain, BexyTV.tv. All three lead to the same service and the same team.
            </p>
            <h2>Why it exists</h2>
            <p>
              Viewing habits changed long before TV bills did. People watch the game on the living-room TV, cartoons on a tablet and the news on a phone, often at the same time. BexyTV is built for that: <Link href="/pricing/">plans you can compare at a glance</Link>, a free trial before you pay, and help that does not assume you know what an M3U file is.
            </p>
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHead eyebrow="Our principles" title="Four promises we try to keep every day" />
          <CardGrid items={principles} cols={4} />
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <h2>What watching BexyTV feels like</h2>
          <p>
            Open the player and channels are already grouped: US locals, sport, news, kids, documentaries, international. A <Link href="/blog/iptv-tv-guide-epg/">built-in TV guide</Link> shows what is on now and later, and on-demand films and series sit in their own section with posters and a resume row.
          </p>
          <h2>Built for three regions</h2>
          <p>
            The service is aimed at viewers in the USA, Canada and Europe, with local and national channels from those markets alongside international ones. Not sure it covers what you watch? <Link href="/channels/">Look at the channels page</Link> or send us your list.
          </p>
          <h2>Help that stays with you</h2>
          <p>
            Every supported device has a short <Link href="/installation/">setup guide</Link>, and the same WhatsApp line that answered your first question is there after you subscribe, around the clock. Most setups are done in minutes; the rest we finish together.
          </p>
          <h2>Respect for rights holders</h2>
          <p>
            BexyTV keeps a published <Link href="/legal/dmca/">copyright policy</Link> and acts on valid notices from content owners.
          </p>
          <div className="btn-row" style={{ marginTop: 32 }}>
            <Link href="/pricing/" className="btn btn--primary">See the plans <Icon name="arrow" /></Link>
            <Link href="/faq/" className="btn btn--secondary">Browse the FAQ</Link>
          </div>
        </div>
      </section>

      <CtaBand title="Want to ask BexyTV something?" text="Send a message on WhatsApp. We are glad to help before you buy, and many answers are already in the [FAQ](/faq/)." whatsappMessage={whatsappMessages.general} />
    </>
  );
}

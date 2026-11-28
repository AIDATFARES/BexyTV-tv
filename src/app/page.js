import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Pricing from '@/components/Pricing';
import FaqAccordion from '@/components/FaqAccordion';
import WhatsAppButton from '@/components/WhatsAppButton';
import Reveal from '@/components/Reveal';
import { CardGrid, DeviceGrid, Steps } from '@/components/Sections';
import PlayerShowcase from '@/components/PlayerShowcase';
import { CtaBand, JsonLd, SectionHead } from '@/components/ui';
import Reviews from '@/components/Reviews';
import { facts, whatsappMessages } from '@/config/site';
import { features, reasons, tickerCategories } from '@/data/content';
import { homeFaq } from '@/data/faq';
import { activeDurations, formatMoney, getPrice, lowestPlanPrice } from '@/lib/pricing';
import { buildMetadata } from '@/lib/seo';
import { graph, serviceLd, webPageLd } from '@/lib/jsonld';

const homeFrom = formatMoney(lowestPlanPrice(1));
const title = 'BexyTV | Premium 4K IPTV for the USA, Canada & Europe';
const description =
  'BexyTV features: 50,000+ live channels, 200,000+ movies & series, 4K and Full HD, a full TV guide, 1 to 3 screens, 99.9% uptime, free trial and 24/7 support.';

export const metadata = buildMetadata({ title, description, path: '/' });

const heroDevices = [
  { href: '/installation/firestick/', label: 'Fire TV Stick', icon: 'stick' },
  { href: '/installation/android-tv/', label: 'Android TV', icon: 'tv' },
  { href: '/installation/samsung-tv/', label: 'Smart TVs', icon: 'tv' },
  { href: '/installation/apple-tv/', label: 'Apple TV', icon: 'box' },
  { href: '/installation/iphone/', label: 'Phones', icon: 'phone' },
];

export default function HomePage() {
  const monthly = activeDurations()
    .map((d) => ({ d, p: getPrice(1, d.id).price }))
    .filter((x) => x.p != null)
    .map((x) => x.p / x.d.months);
  const lowestMonthly = monthly.length ? formatMoney(Math.min(...monthly)) : null;

  return (
    <>
      <JsonLd data={graph(webPageLd({ path: '/', name: title, description }), serviceLd())} />

      {/* Hero */}
      <section className="hero" aria-labelledby="hero-title">
        <div className="container hero__grid">
          <div className="hero-enter">
            <div className="hero__pill">
              <b>4K</b> {homeFrom ? `Plans from ${homeFrom}` : 'Official BexyTV website'}
            </div>
            <h1 id="hero-title">
              <span className="gradient-text">BexyTV</span> – The Premier IPTV Provider for the USA, Canada, and Europe
            </h1>
            <p className="lead">
              Cut the cable bill, keep the TV you love. BexyTV puts 50,000+ <Link href="/channels/">live channels</Link> and a library of 200,000+ movies and series on your <Link href="/installation/firestick/">Fire TV Stick</Link>, Smart TV, phone or laptop, in up to 4K and on servers with 99.9% uptime. Pick 1, 2 or 3 screens, follow a short <Link href="/installation/">setup guide</Link> and you are watching in minutes.
            </p>
            <div className="btn-row">
              <Link href="/pricing/" className="btn btn--primary btn--lg">
                Explore subscription plans <Icon name="arrow" />
              </Link>
              {facts.freeTrial ? (
                <WhatsAppButton message={whatsappMessages.freeTrial} variant="outline" size="lg">Get a free trial</WhatsAppButton>
              ) : (
                <WhatsAppButton message={whatsappMessages.hero} variant="outline" size="lg">Talk to BexyTV</WhatsAppButton>
              )}
            </div>
            <ul className="hero__points">
              <li><Icon name="play" /> Up to 4K Ultra HD</li>
              <li><Icon name="screens" /> 1, 2 or 3 screens</li>
              <li><Icon name="chat" /> 24/7 WhatsApp help</li>
            </ul>
            <ul className="hero__devices" aria-label="Popular devices">
              {heroDevices.map((d) => (
                <li key={d.href}>
                  <Link href={d.href}><Icon name={d.icon} width="15" height="15" /> {d.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="hero__visual">
            <div className="hero__screen">
              <Image
                src="/images/hero/bexytv-player-live.webp"
                alt="The BexyTV player with the US news category open, channels showing now-playing programmes and a TV guide timeline under the live picture"
                width={1280}
                height={649}
                priority
                sizes="(max-width: 900px) 100vw, 680px"
              />
            </div>
            <div className="hero__float hero__float--a" aria-hidden="true">
              <Icon name="screens" /> {lowestMonthly ? `From ${lowestMonthly}/mo` : '1 to 3 screens'}
            </div>
            <div className="hero__float hero__float--b" aria-hidden="true">
              <Icon name="play" /> {facts.channelCount ? `${facts.channelCount.toLocaleString('en-US')}+ channels` : '24/7 support'}
            </div>
          </div>
        </div>
      </section>

      <div className="ticker" aria-hidden="true">
        <ul className="ticker__track">
          {[...tickerCategories, ...tickerCategories].map((c, i) => (
            <li key={`${c}-${i}`}>{c}</li>
          ))}
        </ul>
      </div>

      {/* Why BexyTV */}
      <section className="section" aria-labelledby="why-title">
        <div className="container">
          <SectionHead eyebrow="Before you choose" title="Four things worth knowing about BexyTV" center id="why-title">
            A good streaming service should be easy to test, clear about prices and quick to answer. Here is what you get from day one, before you even [pick a plan](/pricing/).
          </SectionHead>
          <CardGrid items={reasons} cols={4} />
        </div>
      </section>

      {/* How it works */}
      <section className="section section--alt" aria-labelledby="how-title">
        <div className="container">
          <SectionHead eyebrow="How it works" title="From order to first channel in three steps" id="how-title">
            No engineer visit, no contract, no box to return. You only need a [device you already own](/devices/) and a home internet connection.
          </SectionHead>
          <Steps />
        </div>
      </section>

      {/* Plans */}
      <section className="section section--glow" id="plans" aria-labelledby="plans-title">
        <div className="container">
          <SectionHead eyebrow="IPTV plans" title="Pick the BexyTV plan that fits your home" center id="plans-title">
            Every plan carries the full [channel line-up](/channels/), 4K and Full HD streams, the [TV guide](/blog/iptv-tv-guide-epg/) and [round-the-clock support](/support/). Choose how many screens play together, then 3, 6 or 12 months. The longer the plan, the lower the monthly cost.
          </SectionHead>
          <Pricing />
          <p className="plans-footnote">
            See every detail side by side on the <Link href="/pricing/">pricing page</Link>, or read the <Link href="/legal/refund/">5-day refund policy</Link>.
          </p>
        </div>
      </section>

      {/* Player showcase */}
      <section className="section section--alt" aria-labelledby="showcase-title">
        <div className="container">
          <SectionHead eyebrow="Real player interface & 4K feeds" title="See BexyTV before you subscribe" id="showcase-title" center>
            These are genuine screenshots from the player: channels from countries all over the world, US local stations, live sport and replays, international news and full series collections in 4K. Everything shown comes with one [BexyTV plan](/pricing/). Want to check a particular channel? [Browse the channel overview](/channels/) or [ask us directly](/contact/).
          </SectionHead>
          <PlayerShowcase />
          <div className="showcase-cta">
            <div className="showcase-cta__text">
              <p className="showcase-cta__title">Ready to watch these channels on your own screen?</p>
              <p>
                BexyTV runs on Fire TV, Android TV, Samsung, LG and Apple TV. Check the <Link href="/devices/">device list</Link> and the matching <Link href="/installation/">setup guide</Link>.
              </p>
            </div>
            <div className="btn-row">
              <Link href="/pricing/" className="btn btn--primary">See the plans <Icon name="arrow" /></Link>
              <WhatsAppButton message={whatsappMessages.channels} variant="outline">Ask about a channel</WhatsAppButton>
            </div>
          </div>
        </div>
      </section>

      {/* Experience split */}
      <section className="section" aria-labelledby="living-title">
        <div className="container split split--reverse">
          <Reveal className="split__media">
            <div className="media-frame">
              <Image
                src="/images/sections/bexytv-family-night.webp"
                alt="A family on the sofa watching a 4K film on a large wall-mounted TV in a warmly lit living room"
                width={1024}
                height={1024}
                sizes="(max-width: 900px) 100vw, 540px"
              />
            </div>
          </Reveal>
          <Reveal>
            <span className="eyebrow">Made for the living room</span>
            <h2 id="living-title">One subscription, the whole household</h2>
            <p className="lead">
              Sunday football on the big TV, cartoons on the tablet and the news on a phone in the kitchen. With a 2 or 3-screen plan they all play at once, from the same BexyTV login.
            </p>
            <ul className="check-list">
              <li><Icon name="check" /> <span>Sport, news, films, kids and international channels, grouped so they are easy to find</span></li>
              <li><Icon name="check" /> <span>A built-in <Link href="/blog/iptv-tv-guide-epg/">programme guide</Link> showing what is on now and next</span></li>
              <li><Icon name="check" /> <span>Up to 4K where the channel and your connection allow</span></li>
              <li><Icon name="check" /> <span>Works with <Link href="/blog/xtream-codes-vs-m3u/">Xtream Codes or M3U</Link> in the player you prefer</span></li>
            </ul>
            <div className="btn-row">
              <Link href="/features/" className="btn btn--secondary">All features <Icon name="arrow" /></Link>
              <Link href="/blog/iptv-plan-guide/" className="btn btn--ghost">How many screens do I need?</Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Features */}
      <section className="section section--alt" aria-labelledby="features-title">
        <div className="container">
          <SectionHead eyebrow="What is included" title="Everything that comes with your BexyTV subscription" id="features-title" />
          <CardGrid items={features} cols={4} />
        </div>
      </section>

      {/* Devices */}
      <section className="section" aria-labelledby="devices-title">
        <div className="container">
          <SectionHead eyebrow="Device support" title="Watch on the screens you already have" id="devices-title">
            BexyTV plays on [Fire TV Stick](/installation/firestick/), [Android TV](/installation/android-tv/), [Samsung](/installation/samsung-tv/) and [LG](/installation/lg-tv/) Smart TVs, Apple TV, MAG boxes, phones, tablets and computers. Every one has a plain-English setup guide.
          </SectionHead>
          <DeviceGrid limit={8} />
          <div className="btn-row" style={{ marginTop: 32 }}>
            <Link href="/devices/" className="btn btn--secondary">Every supported device <Icon name="arrow" /></Link>
            <Link href="/installation/" className="btn btn--ghost">Setup guides</Link>
          </div>
        </div>
      </section>

      <Reviews />

      {/* FAQ */}
      <section className="section section--alt" aria-labelledby="faq-title">
        <div className="container" style={{ maxWidth: 860 }}>
          <SectionHead eyebrow="Quick FAQ" title="Questions people ask before joining BexyTV" center id="faq-title" />
          <FaqAccordion items={homeFaq} />
          <p className="center" style={{ marginTop: 28 }}>
            <Link href="/faq/" className="text-link">Read every answer <Icon name="arrow" /></Link>
          </p>
        </div>
      </section>

      <CtaBand
        title="Ready to give BexyTV a go?"
        text="Choose a plan now, or [ask for a free trial](/contact/) on WhatsApp and judge the picture on your own TV first."
        primary={{ href: '/pricing/', label: 'View BexyTV plans' }}
        whatsappMessage={whatsappMessages.freeTrial}
        whatsappLabel="Ask for a free trial"
      />
    </>
  );
}

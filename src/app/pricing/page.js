import Link from 'next/link';
import Icon from '@/components/Icon';
import Pricing from '@/components/Pricing';
import ComparisonTable from '@/components/ComparisonTable';
import FaqAccordion from '@/components/FaqAccordion';
import { CtaBand, JsonLd, Notice, PageHero, SectionHead } from '@/components/ui';
import { pricingConfig } from '@/config/pricing';
import { whatsappMessages } from '@/config/site';
import { pricingFaq } from '@/data/faq';
import { formatMoney, hasAnyPrice, lowestPlanPrice } from '@/lib/pricing';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, serviceLd, webPageLd } from '@/lib/jsonld';

const title = 'BexyTV | IPTV Plans from $35: 4K, TV Guide & Up to 3 Screens';
const description =
  'BexyTV plans from $35 include every feature: 50,000+ channels, 200,000+ movies & series, 4K and Full HD, TV guide, 1 to 3 screens, free trial and 5-day refund.';
const path = '/pricing/';

export const metadata = buildMetadata({ title, description, path });

export default function PricingPage() {
  const crumbs = [{ name: 'Pricing', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs), serviceLd())} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Plans & pricing"
        title="BexyTV plans and prices"
        lead="Every BexyTV plan carries the same [line-up of live channels](/channels/) and on-demand titles, 4K and Full HD streams, the [TV guide](/blog/iptv-tv-guide-epg/), [setup guides](/installation/) and 24/7 WhatsApp help. Choose your screens, then your length. Twelve months costs the least per month."
      />

      <section className="section" aria-label="IPTV subscription plans">
        <div className="container">
          {!hasAnyPrice() && (
            <div style={{ maxWidth: 760, margin: '0 auto 32px' }}>
              <Notice variant="info">
                Prices are shared on request. Pick a plan to start an order, or ask on WhatsApp and BexyTV will reply with the price.
              </Notice>
            </div>
          )}
          <Pricing syncUrl planHeading="h2" />
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="compare-title">
        <div className="container">
          <SectionHead eyebrow="Compare" title="Every plan, side by side" id="compare-title">
            The full detail of each BexyTV plan for one, two or three [screens at once](/blog/iptv-plan-guide/).
          </SectionHead>
          {pricingConfig.deviceOptions.map((n) => (
            <div key={n} style={{ marginBottom: 40 }}>
              <h3>
                Plans for {n} device{n > 1 ? 's' : ''}
              </h3>
              <ComparisonTable devices={n} />
            </div>
          ))}
        </div>
      </section>

      <section className="section" aria-labelledby="next-title">
        <div className="container">
          <SectionHead eyebrow="Before you order" title="Three checks before you buy" id="next-title" />
          <div className="grid grid--3">
            <Link href="/devices/" className="card card--hover">
              <div className="icon-badge"><Icon name="devices" /></div>
              <h3>Your device</h3>
              <p>Make sure your TV, stick, phone or computer is on the supported list.</p>
            </Link>
            <Link href="/installation/" className="card card--hover">
              <div className="icon-badge"><Icon name="guide" /></div>
              <h3>The setup</h3>
              <p>Read the guide for your device and see how short the setup is.</p>
            </Link>
            <Link href="/contact/" className="card card--hover">
              <div className="icon-badge"><Icon name="chat" /></div>
              <h3>Your questions</h3>
              <p>Ask BexyTV about channels, payment or compatibility first.</p>
            </Link>
          </div>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="pfaq-title">
        <div className="container" style={{ maxWidth: 880 }}>
          <SectionHead eyebrow="FAQ" title="Questions about plans and payment" center id="pfaq-title" />
          <FaqAccordion items={pricingFaq} />
          <p className="center" style={{ marginTop: 24 }}>
            <Link href="/faq/" className="text-link">More answers in the FAQ <Icon name="arrow" /></Link>
          </p>
        </div>
      </section>

      <CtaBand
        title="Can’t decide between plans?"
        text="Tell us who watches and on which devices, and [BexyTV support](/support/) will suggest the right plan. Or start with a free trial."
        primary={{ href: '/order/', label: 'Start my order' }}
        whatsappMessage={whatsappMessages.general}
      />
    </>
  );
}

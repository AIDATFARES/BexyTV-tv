import { notFound } from 'next/navigation';
import Icon from '@/components/Icon';
import FaqAccordion from '@/components/FaqAccordion';
import WhatsAppButton from '@/components/WhatsAppButton';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { resellerConfig } from '@/config/pricing';
import { whatsappMessages } from '@/config/site';
import { formatMoney } from '@/lib/pricing';
import { whatsappUrl } from '@/lib/whatsapp';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, faqLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'BexyTV | IPTV Reseller Panel: Credits from 120 to 600';
const description =
  'BexyTV reseller panel: credit packages from 120 to 600 ($399 to $1,999), create and renew client lines yourself, sell the full 4K line-up, 24/7 backup.';
const path = '/reseller/';

export const metadata = buildMetadata({ title, description, path });

const advantages = [
  { icon: 'grid', title: 'Your own panel', text: 'Open, extend and manage every client line from a single dashboard. [Ask for a demo](/contact/) before you commit.' },
  { icon: 'plans', title: 'Prepaid credits', text: 'Buy credits once and use them as you sell, in the same lengths as our [retail plans](/pricing/).' },
  { icon: 'devices', title: 'Ready-made guides', text: 'Point clients to our [device list](/devices/) and [setup guides](/installation/) instead of writing your own.' },
  { icon: 'chat', title: 'Backup when you need it', text: 'The [BexyTV team](/support/) is on WhatsApp 24/7 for panel questions or a tricky client setup.' },
];

const resellerFaq = [
  { q: 'How are credits used?', a: `${resellerConfig.creditMeaning}. A 12-month line on one screen therefore costs 12 credits, matching the lengths of our [retail plans](/pricing/).` },
  { q: 'How do I buy credits?', a: 'Pick a package and send the order [on WhatsApp](/contact/). BexyTV confirms payment and opens your panel access.' },
  { q: 'Can I see the panel before buying?', a: 'Yes. Ask for a demo on WhatsApp first; [BexyTV support](/support/) is available around the clock.' },
  { q: 'Can I use my own brand name?', a: 'Talk to support about branding options before you order. Other general questions are covered in the [FAQ](/faq/).' },
];

export default function ResellerPage() {
  if (!resellerConfig.enabled) notFound();
  const crumbs = [{ name: 'Reseller', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs), faqLd(resellerFaq))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Reseller program"
        title="Become a BexyTV reseller"
        lead="Run your own IPTV client base with BexyTV behind you. Buy credits in advance, open and renew lines from your panel, and lean on our [24/7 support team](/support/) whenever you need it."
      >
        <div className="btn-row">
          <a href="#packages" className="btn btn--primary">View credit packages</a>
          <WhatsAppButton message={whatsappMessages.resellerDemo} variant="outline">Book a panel demo</WhatsAppButton>
        </div>
      </PageHero>

      <section className="section" id="packages" aria-labelledby="pkg-title">
        <div className="container">
          <SectionHead eyebrow="Packages" title="Reseller credit packages" center id="pkg-title">
            {`${resellerConfig.creditMeaning}. You pay once, up front, and spend credits as clients join. Compare with the [retail plans](/pricing/).`}
          </SectionHead>
          <div className="plans-grid" style={{ '--plans': resellerConfig.packages.length }}>
            {resellerConfig.packages.map((p) => {
              const price = formatMoney(p.price);
              return (
                <article key={p.credits} className="plan-card" aria-label={`${p.credits} credits, ${price}`}>
                  {p.badge && <span className="plan-card__badge">{p.badge}</span>}
                  <div className="plan-card__label">Reseller</div>
                  <h3>{p.credits} credits</h3>
                  <div className="plan-card__devices"><Icon name="plans" /> {p.credits} client-months</div>
                  <div className="plan-price">
                    <span className="plan-price__amount">{price}</span>
                    <div className="plan-price__note">About {formatMoney(p.price / p.credits)} a credit</div>
                  </div>
                  <ul className="plan-features">
                    <li><Icon name="check" /> Full panel access</li>
                    <li><Icon name="check" /> Open and extend client lines</li>
                    <li><Icon name="check" /> Xtream Codes and M3U logins</li>
                    <li><Icon name="check" /> WhatsApp backup 24/7</li>
                  </ul>
                  <div className="plan-card__actions">
                    <a className="btn btn--wa btn--block" href={whatsappUrl(whatsappMessages.reseller(p.credits, price))} target="_blank" rel="noopener noreferrer">
                      <Icon name="whatsapp" /> Buy {p.credits} credits
                      <span className="sr-only"> (opens WhatsApp in a new tab)</span>
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="adv-title">
        <div className="container">
          <SectionHead eyebrow="Why resell" title="What BexyTV resellers get" id="adv-title" />
          <CardGrid items={advantages} cols={4} />
        </div>
      </section>

      <section className="section" aria-labelledby="rfaq-title">
        <div className="container" style={{ maxWidth: 880 }}>
          <SectionHead eyebrow="FAQ" title="Reseller questions, answered" center id="rfaq-title" />
          <FaqAccordion items={resellerFaq} />
        </div>
      </section>

      <CtaBand
        title="Start reselling BexyTV"
        text="Book a panel demo or buy your first credits on WhatsApp. Prefer to read more first? See the [FAQ](/faq/)."
        primary={null}
        whatsappMessage={whatsappMessages.reseller()}
        whatsappLabel="Talk to the BexyTV team"
      />
    </>
  );
}

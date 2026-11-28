import FaqAccordion from '@/components/FaqAccordion';
import { CtaBand, JsonLd, PageHero } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { faqCategories } from '@/data/faq';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, faqLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'BexyTV | IPTV FAQ: Trial, 4K, Devices, Screens & Refunds';
const description =
  'BexyTV FAQ: how the free trial works, 4K and Full HD quality, supported devices, Xtream and M3U logins, screens per plan, payment and the 5-day refund window.';
const path = '/faq/';

export const metadata = buildMetadata({ title, description, path });

export default function FaqPage() {
  const crumbs = [{ name: 'FAQ', path }];
  const all = faqCategories.flatMap((c) => c.items);
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs), faqLd(all))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="FAQ"
        title="BexyTV questions and answers"
        lead="Everything people usually ask before and after joining BexyTV, grouped by topic. Nothing here answers yours? [Message us on WhatsApp](/contact/), day or night."
      >
        <nav aria-label="FAQ categories" className="chip-row" style={{ marginTop: 28 }}>
          {faqCategories.map((c) => (
            <a key={c.id} href={`#${c.id}`} className="chip">{c.title}</a>
          ))}
        </nav>
      </PageHero>

      <section className="section">
        <div className="container" style={{ maxWidth: 880 }}>
          {faqCategories.map((c) => (
            <div key={c.id} id={c.id} style={{ marginBottom: 48 }}>
              <h2 style={{ fontSize: '1.5rem' }}>{c.title}</h2>
              <FaqAccordion items={c.items} defaultOpen={-1} />
            </div>
          ))}
        </div>
      </section>

      <CtaBand
        title="Didn’t find your answer?"
        text="BexyTV support is a single WhatsApp message away at any hour. You can also try the [help center](/support/)."
        primary={{ href: '/contact/', label: 'Go to contact' }}
        whatsappMessage={whatsappMessages.general}
      />
    </>
  );
}

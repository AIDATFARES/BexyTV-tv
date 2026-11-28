import OrderForm from '@/components/OrderForm';
import { JsonLd, PageHero } from '@/components/ui';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'BexyTV | Order IPTV: Choose Plan, Screens & Device';
const description =
  'BexyTV order form: pick 3, 6 or 12 months, 1 to 3 screens and your device, then confirm on WhatsApp. Every plan includes 4K, the TV guide and 24/7 support.';
const path = '/order/';

export const metadata = buildMetadata({ title, description, path });

export default function OrderPage() {
  const crumbs = [
    { name: 'Pricing', path: '/pricing/' },
    { name: 'Order', path },
  ];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Order"
        title="Order your BexyTV plan"
        lead="Tell us which plan and device you want, then send it to BexyTV on WhatsApp. A team member confirms the price, the payment method and your activation in the same chat. You can still compare [every plan](/pricing/) or read the [refund policy](/legal/refund/) first."
      />
      <section className="section">
        <div className="container">
          <OrderForm />
        </div>
      </section>
    </>
  );
}

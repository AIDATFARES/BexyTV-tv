import { PostCard } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { posts } from '@/data/blog';
import { buildMetadata, absoluteUrl } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'BexyTV | IPTV Blog: Setup, 4K Streaming & TV Guide Tips';
const description =
  'BexyTV blog: guides to choosing an IPTV plan, smooth 4K streaming without buffering, using the TV guide (EPG) and picking between Xtream Codes and M3U.';
const path = '/blog/';

export const metadata = buildMetadata({ title, description, path });

export default function BlogIndex() {
  const crumbs = [{ name: 'Blog', path }];
  const sorted = [...posts].sort((a, b) => b.date.localeCompare(a.date));
  return (
    <>
      <JsonLd
        data={graph(
          { ...webPageLd({ path, name: title, description, type: 'CollectionPage' }), hasPart: sorted.map((p) => ({ '@id': `${absoluteUrl(`/blog/${p.slug}/`)}#article` })) },
          breadcrumbLd(crumbs),
        )}
      />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Blog"
        title="The BexyTV blog"
        lead="Long-form, practical articles from the BexyTV team: how to size a [plan](/pricing/), get it running with the [setup guides](/installation/) and keep the picture smooth once it is."
      />
      <section className="section">
        <div className="container">
          <div className="post-grid">
            {sorted.map((p) => (
              <PostCard key={p.slug} post={p} headingLevel="h2" />
            ))}
          </div>
        </div>
      </section>
      <CtaBand title="Want us to write about something?" text="Send your idea or question to BexyTV through the [contact page](/contact/)." whatsappMessage={whatsappMessages.general} />
    </>
  );
}

import Link from 'next/link';
import { notFound } from 'next/navigation';
import Icon from '@/components/Icon';
import FaqAccordion from '@/components/FaqAccordion';
import WhatsAppButton from '@/components/WhatsAppButton';
import { CtaBand, JsonLd, PageHero, RichText } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { getGuide, guides } from '@/data/guides';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, faqLd, graph, howToLd, plainText, webPageLd } from '@/lib/jsonld';

/** Per-device meta descriptions (unique per guide). */
const guideMeta = {
  "firestick": "BexyTV on Firestick: install the player, enter your login and start watching live TV and 4K films. Clear steps, quick fixes and 24/7 WhatsApp help.",
  "android-tv": "BexyTV on Android TV & Google TV: get a player from Google Play, sign in and watch 50,000+ channels on the big screen. Simple steps plus 24/7 WhatsApp help.",
  "samsung-tv": "BexyTV on Samsung Smart TV with no extra box: install a player from the Samsung app store, add your login and watch in up to 4K. Clear steps and 24/7 help.",
  "lg-tv": "BexyTV on LG Smart TV: watch live TV and 200,000+ movies & series without an extra box. Install a player app, add your login and follow our clear steps.",
  "apple-tv": "BexyTV on Apple TV: install a player from the App Store, add your login and enjoy live channels and 4K films with the Siri Remote. Easy steps and 24/7 help.",
  "mag": "BexyTV on MAG Box: send us the MAC address, add the portal we reply with, restart, and your channels load with the TV guide. Simple steps and 24/7 help.",
  "iphone": "BexyTV on iPhone & iPad: install a player from the App Store, sign in and take live channels and your favourite series wherever you go. Easy steps, 24/7 help.",
  "android": "BexyTV on Android phones & tablets: install a player from Google Play, sign in and watch live TV, sport and films anywhere. Easy steps and 24/7 WhatsApp help.",
  "windows": "BexyTV on Windows PC: watch live TV and 4K films on your laptop or desktop with a player app or VLC. Clear install steps, login help and 24/7 WhatsApp support.",
  "mac": "BexyTV on Mac: turn your MacBook or iMac into a TV with live channels and 200,000+ movies & series. Simple install steps, login help and 24/7 WhatsApp support.",
  "formuler": "BexyTV on Formuler Z8, Z10 & Z11: nothing to install. Add your portal or playlist to MYTVOnline and the channels and TV guide load in minutes. 24/7 help.",
  "enigma2": "BexyTV on Zgemma, Vu+ & Octagon: no app needed. Paste your playlist into the receiver’s web interface, reload the bouquets and watch. Clear steps, 24/7 help."
};

const guideTitle = (name) => {
  const long = `BexyTV | How to Install IPTV on ${name} – Easy Guide`;
  return long.length <= 60 ? long : `BexyTV | How to Install IPTV on ${name}`;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return guides.map((g) => ({ device: g.slug }));
}

export async function generateMetadata({ params }) {
  const { device } = await params;
  const g = getGuide(device);
  if (!g) return {};
  return buildMetadata({
    title: guideTitle(g.device.seoName || g.device.name),
    description: guideMeta[g.device.slug] || `BexyTV guide for ${g.device.seoName || g.device.name}: install a player, add your login and start watching, with 24/7 help on WhatsApp.`,
    path: `/installation/${g.slug}/`,
  });
}

export default async function GuidePage({ params }) {
  const { device } = await params;
  const g = getGuide(device);
  if (!g) notFound();
  const path = `/installation/${g.slug}/`;
  const crumbs = [
    { name: 'Setup guides', path: '/installation/' },
    { name: g.device.name, path },
  ];
  const related = g.related.map(getGuide).filter(Boolean);

  return (
    <>
      <JsonLd
        data={graph(
          webPageLd({ path, name: g.title, description: plainText(g.intro) }),
          breadcrumbLd(crumbs),
          howToLd(g),
          faqLd(g.faq),
        )}
      />
      <PageHero breadcrumbs={crumbs} eyebrow="Setup guide" title={g.title} lead={g.intro}>
        <div className="btn-row">
          <a href="#steps" className="btn btn--primary">Go to the steps</a>
          <WhatsAppButton message={whatsappMessages.installation(g.device.name)} variant="outline">
            Help me set this up
          </WhatsAppButton>
        </div>
      </PageHero>

      <section className="section">
        <div className="container guide-layout">
          <div>
            <div className="guide-section">
              <h2>Before you begin</h2>
              <ul className="req-list">
                {g.requirements.map((r) => (
                  <li key={r}><Icon name="check" /> {r}</li>
                ))}
              </ul>
            </div>

            <div className="guide-section" id="steps">
              <h2>Install BexyTV on {g.device.short}, step by step</h2>
              <ol className="step-list">
                {g.steps.map((s) => (
                  <li key={s.title}>
                    <h3>{s.title}</h3>
                    <p><RichText text={s.body} /></p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="guide-section">
              <h2>If something goes wrong on {g.device.short}</h2>
              <div className="grid" style={{ gap: 14 }}>
                {g.troubleshooting.map((t) => (
                  <div key={t.q} className="card" style={{ padding: 22 }}>
                    <h3 style={{ fontSize: '1.02rem' }}>{t.q}</h3>
                    <p><RichText text={t.a} /></p>
                  </div>
                ))}
              </div>
            </div>

            <div className="guide-section">
              <h2>Common {g.device.short} questions</h2>
              <FaqAccordion items={g.faq} defaultOpen={-1} />
            </div>
          </div>

          <aside className="guide-aside" aria-label="Guide navigation">
            <div className="card">
              <p className="heading-style guide-aside__title">Stuck on a step?</p>
              <p style={{ marginBottom: 16 }}>Send BexyTV your device model and a photo of the screen, or look through the <Link href="/support/">help center</Link>.</p>
              <WhatsAppButton message={whatsappMessages.installation(g.device.name)} block size="sm">
                Chat on WhatsApp
              </WhatsAppButton>
            </div>
            {related.length > 0 && (
              <div className="card">
                <p className="heading-style guide-aside__title">Similar devices</p>
                <ul>
                  {related.map((r) => (
                    <li key={r.slug}><Link href={`/installation/${r.slug}/`}>{r.device.name}</Link></li>
                  ))}
                </ul>
              </div>
            )}
            <div className="card">
              <p className="heading-style guide-aside__title">Handy pages</p>
              <ul>
                <li><Link href="/devices/">All supported devices</Link></li>
                <li><Link href="/pricing/">Plans &amp; pricing</Link></li>
                <li><Link href="/faq/">FAQ</Link></li>
                <li><Link href="/blog/xtream-codes-vs-m3u/">Xtream Codes vs M3U</Link></li>
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <CtaBand
        title={`Ready to watch on ${g.device.short}?`}
        text="Pick a [BexyTV plan](/pricing/) or [ask for a free trial](/contact/). Your login arrives on WhatsApp as soon as it is active."
        whatsappMessage={whatsappMessages.installation(g.device.name)}
        whatsappLabel="Ask us anything"
      />
    </>
  );
}

/**
 * BexyTV — central business configuration.
 *
 * Every commercial claim the website displays is read from this file (or from
 * ./pricing.js). Values set to `null` are UNCONFIRMED: the UI hides them or
 * shows a neutral "confirm with support" message instead of inventing a value.
 * Fill them in only with information that is true for BexyTV.
 */

export const site = {
  name: 'BexyTV',
  /** Other ways people search for the brand — used in structured data (Google site name / knowledge panel). */
  alternateNames: ['Bexy TV', 'BexyTV.tv'],
  /** Date the site content was last meaningfully updated — used as sitemap lastmod. */
  contentUpdated: '2026-11-27',
  /**
   * Search engine ownership verification. Paste ONLY the code (content="…" value)
   * from each tool, then rebuild and deploy:
   *  - google: Google Search Console → Add property → URL prefix → HTML tag
   *  - bing:   Bing Webmaster Tools → Add site → HTML Meta Tag (msvalidate.01)
   *  - yandex: Yandex Webmaster → Meta tag
   */
  verification: { google: null, bing: null, yandex: null },
  legalName: null, // e.g. registered company name — leave null until confirmed
  url: 'https://bexytv.tv',
  locale: 'en',
  ogLocale: 'en_US',
  tagline: 'Live TV, without the cable box.',
  description:
    'BexyTV is an IPTV subscription for viewers in the USA, Canada and Europe: live channels and on-demand titles in up to 4K, a built-in TV guide, a free trial and round-the-clock WhatsApp help.',
  ogImage: '/og/bexytv-share.png',
  themeColor: '#07080d',

  contact: {
    whatsappDisplay: '+213 552 069 874',
    whatsappE164: '+213552069874',
    whatsappDigits: '213552069874',
    email: null, // add a real support mailbox when one exists
  },

  social: [], // e.g. { name: 'Instagram', url: 'https://…' } — only real profiles
};

/**
 * Business facts. `null` = not confirmed → not shown on the site.
 * Never fill these with estimates.
 */
export const facts = {
  channelCount: 50000, // live TV channels — confirmed by owner (playbook)
  vodCount: 200000, // VOD movies & series — confirmed by owner (playbook)
  serverUptime: '99.9%', // infrastructure server uptime — confirmed by owner (playbook)
  maxQuality: '4K Ultra HD & Full HD', // confirmed by owner (playbook)
  epgAvailable: true, // confirmed by owner (playbook)
  catchUpAvailable: null,
  activationTime: null, // e.g. 'usually within 1 hour' — only if guaranteed operationally
  supportHours: '24/7', // confirmed by owner (playbook)
  paymentMethods: [], // e.g. ['PayPal', 'Bank card'] — only methods you accept
  refundWindowDays: 5, // technical-issue refund window, owner playbook
  freeTrial: true, // confirmed by owner (playbook) — requested over WhatsApp
  jurisdiction: null, // governing law for the Terms, e.g. 'Algeria'
  servingRegions: ['USA', 'Canada', 'Europe'], // markets served — confirmed by owner (playbook)
};

/** Prefilled WhatsApp messages, by context. */
export const whatsappMessages = {
  general: 'Hi BexyTV, could you tell me more about your plans?',
  header: 'Hi BexyTV, I have a quick question about the service.',
  hero: 'Hi BexyTV, I would like more information about your service.',
  support: 'Hi BexyTV, I need a hand with my setup.',
  installation: (device) => `Hi BexyTV, can you help me set up the service on my ${device}?`,
  plan: (planLabel, devices) =>
    `Hi BexyTV, I would like the ${planLabel} plan for ${devices} device${devices > 1 ? 's' : ''}. What are the next steps?`,
  channels: 'Hi BexyTV, can you check if a few channels I watch are included?',
  freeTrial: 'Hi BexyTV, I would like to try the service with a free trial first.',
  reseller: (credits, price) =>
    credits
      ? `Hi BexyTV, I would like to buy the ${credits}-credit reseller package (${price}).`
      : 'Hi BexyTV, I would like details about becoming a reseller.',
  resellerDemo: 'Hi BexyTV, could I see a demo of the reseller panel?',
  footer: 'Hi BexyTV, I would like more information.',
};

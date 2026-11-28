import { site, facts } from '@/config/site';

/**
 * Legal pages — starting drafts that match how this website really works
 * (no accounts, no cookies, no on-site payments, forms open WhatsApp).
 * The owner, and ideally a lawyer, should review them. While `legalReviewed`
 * is false, each page shows a short "pending review" note.
 */
export const legalReviewed = false;
export const legalUpdated = '2026-11-27';

const domain = site.url.replace('https://', '');
const operator = site.legalName ? `${site.legalName} (“BexyTV”, “we”, “our”)` : 'BexyTV (“BexyTV”, “we”, “our”)';
const emailLine = site.contact.email ? ` or email ${site.contact.email}` : '';

export const legalPages = {
  terms: {
    slug: 'terms',
    title: 'Terms of Service',
    seoTitle: 'BexyTV | Terms of Service – Clear Rules in Plain English',
    metaDescription: 'BexyTV terms in plain English: how ordering and payment work, screen limits, fair use, refunds and support, so you know what you get before you subscribe.',
    description: 'The rules that apply when you use this website and subscribe to a BexyTV plan.',
    sections: [
      { h: '1. Agreement', p: [`These terms cover your use of ${domain} and any subscription you buy from ${operator}. Placing an order means you accept them.`] },
      { h: '2. What we provide', p: ['BexyTV gives you access to an IPTV service over the internet. Once your order is confirmed, we send login details that you enter in a compatible player app made by a third party. We do not develop or control those apps.', 'Channel line-ups change from time to time. If one channel is essential for you, check with [support](/contact/) before buying, or look at the [channels page](/channels/).'] },
      { h: '3. Ordering and paying', p: ['You order by messaging BexyTV on WhatsApp, either directly or through the [order form](/order/), which simply prepares that message. No payment is taken on this website.', facts.paymentMethods.length ? `We accept: ${facts.paymentMethods.join(', ')}.` : 'Support confirms the available payment methods when you order.'] },
      { h: '4. Screens and personal use', p: ['Every [plan](/pricing/) has a fixed number of simultaneous screens. You can install the player on more devices, but only that many can stream at once.', 'Your login is for your own household. Sharing, reselling or publishing it is not allowed, and we may suspend access that is shared or resold.'] },
      { h: '5. Fair use', p: ['Do not use the service unlawfully, try to disrupt it, record or redistribute streams, or work around technical limits.'] },
      { h: '6. Refunds', p: ['Refund requests follow our [Refund Policy](/legal/refund/).'] },
      { h: '7. Availability', p: ['We work hard to keep the service running smoothly, but streaming also depends on things we cannot control, such as your connection, your device and third-party apps. We cannot guarantee uninterrupted viewing.'] },
      { h: '8. Copyright', p: ['We respect the rights of content owners. Our [DMCA & Copyright Policy](/legal/dmca/) explains how to raise a concern.'] },
      { h: '9. Limits of liability', p: ['As far as the law allows, BexyTV is not responsible for indirect or consequential losses linked to use of the service. These terms do not remove any rights you have under consumer law.'] },
      { h: '10. Updates', p: ['We may revise these terms. The date at the top of the page shows the current version.'] },
      { h: '11. Governing law', p: [facts.jurisdiction ? `The laws of ${facts.jurisdiction} govern these terms.` : 'The governing law will be added here once it has been confirmed.'] },
      { h: '12. Questions', p: [`Questions about these terms? Reach us on [WhatsApp](/contact/)${emailLine}.`] },
    ],
  },

  privacy: {
    slug: 'privacy',
    title: 'Privacy Policy',
    seoTitle: 'BexyTV | Privacy Policy – How We Handle Your Data',
    metaDescription: 'BexyTV privacy policy: what we collect on this site and in WhatsApp chats, why we need it, how long we keep it and how you can use your rights over your data.',
    description: 'What this website and BexyTV support collect, why, and the choices you have.',
    sections: [
      { h: '1. Who is responsible', p: [`This policy describes how ${operator} handles personal information when you visit ${domain} or get in touch with us.`] },
      { h: '2. What the website collects', p: ['There are no customer accounts on this website, and form entries are not saved on our servers. The [contact](/contact/) and [order](/order/) forms work inside your browser and open WhatsApp with a ready-made message. Nothing is sent until you press send in WhatsApp yourself.', 'Our hosting provider may process standard technical data, such as IP address, browser type and requested pages, to deliver the site securely.'] },
      { h: '3. Cookies', p: ['We do not use advertising or analytics cookies. If that ever changes, this policy will be updated and consent requested where the law requires it.'] },
      { h: '4. WhatsApp messages', p: ['When you write to us on WhatsApp, we see your number, your profile name and your messages. We use them to reply, handle your order and support you. WhatsApp is run by WhatsApp LLC / Meta, whose own privacy policy covers how messages are processed.'] },
      { h: '5. Subscription records', p: ['To run your subscription we keep what is needed to deliver and support it: your contact number, plan, start and end dates and, for MAG boxes, the device MAC address.'] },
      { h: '6. Retention', p: ['We hold subscription and support records only for as long as we need them to provide the service and meet legal duties. After that they are deleted.'] },
      { h: '7. Sharing', p: ['We never sell personal information. It is shared only with providers we need to run the service, or when the law requires it.'] },
      { h: '8. Your rights', p: [`To see, correct or delete your information, message us on [WhatsApp](/contact/)${emailLine}. Local laws may give you further rights.`] },
      { h: '9. Changes', p: ['This policy may be updated. The date at the top shows the latest version.'] },
    ],
  },

  refund: {
    slug: 'refund',
    title: 'Refund Policy',
    seoTitle: 'BexyTV | Refund Policy – 5-Day Money-Back Window',
    metaDescription: 'BexyTV refund policy: if a technical problem appears within 5 days of buying and our support team cannot fix it, you can ask for your money back. Here is how.',
    description: 'When a BexyTV subscription can be refunded, and how to ask.',
    sections: [
      { h: '1. Check before you buy', p: ['Read the [setup guide](/installation/) for your device and ask support about compatibility or channels before you pay. That prevents most problems, and a [free trial](/contact/) is available too.'] },
      { h: `2. ${facts.refundWindowDays ? `The ${facts.refundWindowDays}-day window` : 'Resolution window'}`, p: [facts.refundWindowDays ? `If a technical fault stops you using the service after activation, tell support within ${facts.refundWindowDays} days of purchase. If we cannot fix it within that time, you can ask for a refund.` : 'Support confirms the refund period in writing when you order.', 'To ask for a refund, message us on [WhatsApp](/contact/) with your order details and a short description of the fault.'] },
      { h: '3. When a refund may not apply', p: ['Refunds are meant for faults on our side that support cannot solve. They may not apply when the cause is an internet connection below the recommended speed, a device that cannot run a suitable player, or a plan used well beyond the first few days.'] },
      { h: '4. Let support try first', p: ['Most issues, including [login errors](/blog/xtream-codes-vs-m3u/), choosing an app and [buffering](/blog/stop-iptv-buffering/), are solved quickly. Please give support the chance to help before a refund is processed.'] },
      { h: '5. How the money is returned', p: ['Approved refunds go back through the original payment method wherever possible. How long it takes depends on that method.'] },
      { h: '6. Your statutory rights', p: ['Nothing here affects rights you have under consumer protection law.'] },
    ],
  },

  dmca: {
    slug: 'dmca',
    title: 'DMCA & Copyright Policy',
    seoTitle: 'BexyTV | DMCA & Copyright Policy',
    metaDescription: 'BexyTV DMCA and copyright policy: how rights holders can send a notice, what it must include, how counter-notices work and how we deal with repeat infringement.',
    description: 'How rights holders can raise copyright concerns with BexyTV, and how counter-notices work.',
    sections: [
      { h: '1. Our position', p: ['BexyTV respects the work of content owners and expects customers to do the same. We review every copyright notice and act on valid ones, which can include removing or disabling access to material.'] },
      { h: '2. Sending a notice', p: [`Send notices to us on [WhatsApp](/contact/)${emailLine}. Please include:`], list: ['A physical or electronic signature of the rights holder or their authorised agent', 'The copyrighted work you believe is being infringed', 'The material or channel concerned, described clearly enough for us to find it', 'Your name, postal address, phone number and email address', 'A statement that you believe in good faith the use is not authorised by the rights holder, its agent or the law', 'A statement that the notice is accurate and, under penalty of perjury, that you may act for the rights holder'] },
      { h: '3. Counter-notices', p: ['If you think material was removed by mistake, you can send a counter-notice with your contact details, the material concerned, a statement under penalty of perjury that it was removed in error, and your consent to the jurisdiction of the relevant court.'] },
      { h: '4. Repeat infringers', p: ['Subscriptions belonging to people who repeatedly infringe copyright may be suspended or closed.'] },
      { h: '5. Trademarks', p: ['Device and app names on this website belong to their owners and appear only to explain [compatibility](/devices/). Mentioning them does not suggest any endorsement.'] },
    ],
  },
};

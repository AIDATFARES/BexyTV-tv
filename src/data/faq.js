export const faqCategories = [
  {
    id: 'general',
    title: 'Getting to know BexyTV',
    items: [
      { q: 'What exactly is BexyTV?', a: 'BexyTV is an IPTV subscription: live TV channels and on-demand movies and series delivered over the internet instead of a cable or satellite line. You get a set of login details, add them to a player app on your TV, streaming stick, phone or computer, and the full line-up appears. The [setup guides](/installation/) show how on every device.' },
      { q: 'Do I still need cable, a dish or a set-top box?', a: 'No. Everything arrives through your home internet. A [supported device](/devices/), a player app and your BexyTV login are all it takes.' },
      { q: 'Can I try BexyTV before paying?', a: 'Yes. [Ask for a free trial on WhatsApp](/contact/) and watch on your own TV, with your own connection, before you choose a plan.' },
      { q: 'Where is BexyTV available?', a: 'The service is built for viewers in the USA, Canada and Europe. If you are elsewhere, [message support](/support/) and they will tell you honestly whether it will suit you.' },
      { q: 'What is the fastest way to reach BexyTV?', a: 'WhatsApp. A real person answers around the clock. The [contact page](/contact/) also has a short form that writes the message for you.' },
    ],
  },
  {
    id: 'subscription',
    title: 'Plans & subscriptions',
    items: [
      { q: 'How long can I subscribe for?', a: 'Choose 3, 6 or 12 months, each for 1, 2 or 3 screens at the same time. Every price is listed on the [pricing page](/pricing/).' },
      { q: 'What is a “connection” or “screen”?', a: 'It is how many devices can play BexyTV at the very same moment. A 2-screen plan lets two people watch different channels at once. You can install the app on as many devices as you like, but only that number can stream together. Our [plan guide](/blog/iptv-plan-guide/) helps you pick.' },
      { q: 'Can I add screens to my plan later?', a: 'Usually, yes. [Message support](/support/) with your current plan and they will explain your upgrade options.' },
      { q: 'Will my plan renew on its own?', a: 'No card is stored on this website, so nothing is charged automatically. Support reminds you before your plan ends, and you renew through WhatsApp when you are ready. Ask about this when you [place an order](/order/).' },
    ],
  },
  {
    id: 'devices',
    title: 'Devices',
    items: [
      { q: 'Which devices work with BexyTV?', a: 'Fire TV Stick and Fire TV, Android TV and Google TV, Samsung and LG Smart TVs, Apple TV, MAG boxes, iPhone and iPad, Android phones and tablets, Windows PCs and Macs. See them all on the [devices page](/devices/).' },
      { q: 'My device is not on the list. Will it work?', a: 'It may well. Any device that runs an IPTV player accepting [Xtream Codes or M3U logins](/blog/xtream-codes-vs-m3u/) is a candidate. Send support the model name and they will check before you buy.' },
    ],
  },
  {
    id: 'installation',
    title: 'Setup',
    items: [
      { q: 'How hard is it to set up?', a: 'Most people are watching within a few minutes: install a player, enter your login, wait for channels to load. Each device has its own [step-by-step guide](/installation/), and support can walk you through it on WhatsApp.' },
      { q: 'Which player app is best?', a: 'It depends on the device, and apps change over time. When you order, [support](/support/) suggests a current player that works well on your hardware.' },
      { q: 'Can someone set it up with me?', a: 'Of course. [Send a WhatsApp message](/contact/) with your device model and a team member will guide you step by step.' },
    ],
  },
  {
    id: 'channels',
    title: 'Channels & picture',
    items: [
      { q: 'Can I check a channel before I subscribe?', a: 'Yes. Look through the [channels page](/channels/), then send support the names you care about. They will confirm what is in the current line-up.' },
      { q: 'Is there a TV guide?', a: 'Yes. BexyTV includes an electronic programme guide (EPG) that your player loads automatically, so you can see what is on now and later. Read [how the TV guide works](/blog/iptv-tv-guide-epg/).' },
      { q: 'What quality are the streams?', a: 'Channels come in up to 4K Ultra HD and Full HD. What you actually see depends on the channel, your device and [your connection](/blog/stop-iptv-buffering/).' },
      { q: 'Does the channel list change?', a: 'Line-ups move over time, as they do with any TV provider. [Support](/support/) can tell you what is available today.' },
    ],
  },
  {
    id: 'payments',
    title: 'Payment & refunds',
    items: [
      { q: 'How do I pay?', a: 'You arrange payment with BexyTV directly on WhatsApp when you confirm your [order](/order/). This website never asks for card details.' },
      { q: 'What if it does not work for me?', a: 'If a technical fault stops you watching and support cannot solve it within 5 days of purchase, you can ask for a refund. The [refund policy](/legal/refund/) explains the details.' },
    ],
  },
  {
    id: 'troubleshooting',
    title: 'Fixing problems',
    items: [
      { q: 'The picture keeps buffering. What should I try?', a: 'Restart the device and the router, plug in an Ethernet cable if you can, close other apps that use the connection and make sure you are not over your screen limit. The [buffering guide](/blog/stop-iptv-buffering/) goes through every fix; if it continues, tell support.' },
      { q: 'How fast does my internet need to be?', a: 'Plan for about 15–20 Mbps per Full HD stream and 25–30 Mbps or more per 4K stream. Wired or 5 GHz Wi-Fi gives the steadiest picture. Households with several screens should read the [plan guide](/blog/iptv-plan-guide/).' },
      { q: 'My login is rejected', a: 'Check every character, because usernames and passwords are case-sensitive, and make sure the full server address is included. Still stuck? Send support a photo of the error. The [login guide](/blog/xtream-codes-vs-m3u/) covers the usual causes.' },
    ],
  },
  {
    id: 'support',
    title: 'Support',
    items: [
      { q: 'When can I get help?', a: 'Any time. BexyTV support works 24/7 on WhatsApp. Everything is on the [contact page](/contact/).' },
      { q: 'What does support help with?', a: 'Anything to do with your service: picking a plan, ordering, installing on your device, login errors and playback issues. Start at the [support center](/support/).' },
      { q: 'What should I send when I ask for help?', a: 'Your device model, the player app, what you were doing and a photo of any error on screen. The [contact form](/contact/) asks for each of these.' },
    ],
  },
];

/** Short selection for the homepage. */
export const homeFaq = [
  faqCategories[0].items[0], // what is BexyTV
  faqCategories[0].items[2], // free trial
  faqCategories[1].items[1], // connections
  faqCategories[2].items[0], // devices
  faqCategories[3].items[0], // setup
  faqCategories[6].items[1], // internet speed
  faqCategories[7].items[0], // support hours
];

export const pricingFaq = [
  faqCategories[1].items[0],
  faqCategories[1].items[1],
  faqCategories[1].items[3],
  faqCategories[5].items[0],
  faqCategories[5].items[1],
];

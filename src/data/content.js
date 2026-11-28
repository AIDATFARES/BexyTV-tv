/** Marketing content blocks. Every statement must stay true for BexyTV. */

/** Category words scrolling under the homepage hero. */
export const tickerCategories = ['LIVE SPORTS', 'NEWS 24/7', 'CINEMA 4K', 'KIDS & FAMILY', 'DOCUMENTARIES', 'SERIES ON DEMAND', 'INTERNATIONAL', 'LOCAL CHANNELS', 'MUSIC', 'PPV EVENTS'];

export const features = [
  { icon: 'play', title: '4K and Full HD picture', text: 'Many channels stream in 4K Ultra HD, the rest in sharp Full HD. Your final picture also depends on the channel, the device and [your connection](/blog/stop-iptv-buffering/).' },
  { icon: 'epg', title: 'TV guide built in', text: 'Scroll through what is on now, next and later tonight. The [electronic programme guide](/blog/iptv-tv-guide-epg/) loads into your player automatically.' },
  { icon: 'devices', title: 'Fire TV, Smart TVs and more', text: 'Use your plan on any [supported device](/devices/): Fire TV, Android TV, Samsung and LG TVs, Apple TV, MAG boxes, phones, tablets and computers.' },
  { icon: 'doc', title: 'Xtream Codes or M3U', text: 'Sign in with an [Xtream Codes login or a single M3U link](/blog/xtream-codes-vs-m3u/), whichever suits the player you like.' },
  { icon: 'grid', title: 'Tidy channel categories', text: 'Sport, news, films, kids and international channels are grouped by type and country, so the [line-up](/channels/) never feels like a maze.' },
  { icon: 'guide', title: 'Setup in plain English', text: 'Short, illustrated-by-steps [setup guides](/installation/) take you from installing an app to watching your first channel.' },
  { icon: 'chat', title: 'Humans on WhatsApp, 24/7', text: 'Questions at midnight? The [BexyTV support team](/support/) answers setup, account and playback messages around the clock.' },
  { icon: 'clock', title: 'Free trial first', text: 'Not sure yet? [Ask for a free trial](/contact/) and test BexyTV on your own TV and internet before paying a cent.' },
];

/** "Before you choose" cards on the homepage. */
export const reasons = [
  { icon: 'play', title: 'Free trial on request', text: 'Message us from the [contact page](/contact/) and try the service on your own screen before you spend anything.' },
  { icon: 'plans', title: 'Plans from $35', text: 'Fixed [3, 6 and 12-month plans](/pricing/) with the price, length and screen count shown up front. No contracts, no hidden extras.' },
  { icon: 'shield', title: '5-day refund window', text: 'If a technical fault stops you watching and support cannot fix it within 5 days of buying, you can ask for a refund under our [refund policy](/legal/refund/).' },
  { icon: 'screens', title: 'USA, Canada & Europe', text: 'Built for viewers on both sides of the Atlantic, on 1, 2 or 3 screens at once. Our [plan guide](/blog/iptv-plan-guide/) helps you size it.' },
];

export const steps = [
  { n: 1, title: 'Choose a plan', text: 'Decide how many screens should play at once and pick 3, 6 or 12 months. Unsure? The [plan guide](/blog/iptv-plan-guide/) walks you through it.', href: '/pricing/', cta: 'Compare plans' },
  { n: 2, title: 'Get your login', text: 'Confirm your order on WhatsApp. As soon as your plan is active, BexyTV sends your [Xtream Codes or M3U details](/blog/xtream-codes-vs-m3u/).', href: '/order/', cta: 'Start your order' },
  { n: 3, title: 'Install and press play', text: 'Open the guide for your device, add your login and the channels appear. If anything is unclear, [support is on WhatsApp 24/7](/support/).', href: '/installation/', cta: 'Open the setup guides' },
];

/** Factual trust points shown while there are no published reviews. */
export const trustPoints = [
  { icon: 'chat', title: 'One direct line', text: 'You speak to BexyTV on a single WhatsApp line, listed on the [contact page](/contact/), before you buy and for as long as you subscribe.' },
  { icon: 'doc', title: 'Policies in plain view', text: 'Our [terms](/legal/terms/), [privacy](/legal/privacy/), [refund](/legal/refund/) and [copyright](/legal/dmca/) policies are public. Nothing is hidden at checkout.' },
  { icon: 'guide', title: 'Guides you can read first', text: 'Every [device setup guide](/installation/) is open to everyone, so you can confirm your TV or stick is supported before ordering.' },
];

/** Real customer reviews only. Leave empty until there are genuine, consented reviews. */
export const reviews = [];

/**
 * Real BexyTV player screenshots (owner-supplied captures).
 * Captions describe only what can be seen in each image.
 */
export const showcaseFilters = [
  { id: 'all', label: 'All screenshots' },
  { id: 'tv', label: 'Live TV & news' },
  { id: 'sports', label: 'Sports' },
  { id: 'vod', label: 'Series on demand' },
];

export const showcase = [
  { id: 'abc-local-stations-guide', cat: 'tv', tag: 'US locals', image: '/images/player/abc-local-stations-guide.webp', title: 'ABC local stations with a TV guide', text: 'ABC stations from cities across the US, with a timeline guide under the player showing the morning shows.' },
  { id: 'espn-live-sports', cat: 'sports', tag: 'Live sports', image: '/images/player/espn-live-sports.webp', title: 'ESPN channels with live games', text: 'The US ESPN category with college football playing, and what is on now listed under each channel.' },
  { id: 'netflix-series-4k', cat: 'vod', tag: 'Series in 4K', image: '/images/player/netflix-series-4k.webp', title: 'Netflix series in 4K', text: 'A 4K series category sorted by date added, with posters, ratings and dozens of collections down the side.' },
  { id: 'uk-general-entertainment', cat: 'tv', tag: 'Worldwide', image: '/images/player/uk-general-entertainment.webp', title: 'General entertainment from every region', text: 'Entertainment channels grouped by country, from Europe and the Americas to Asia, Africa and the Middle East, here showing BBC One and BBC Two with the current programme.' },
  { id: 'canada-tsn-hockey', cat: 'sports', tag: 'Canada', image: '/images/player/canada-tsn-hockey.webp', title: 'Canadian sport on TSN', text: 'TSN channels with NHL hockey playing live, the guide underneath and the full Canadian sport list on the left.' },
  { id: 'anime-series', cat: 'vod', tag: 'Anime', image: '/images/player/anime-series.webp', title: 'A full anime collection', text: 'An English anime category with more than 300 shows, from classics to new releases, each with poster and rating.' },
  { id: 'mlb-package', cat: 'sports', tag: 'MLB', image: '/images/player/mlb-package.webp', title: 'MLB baseball package', text: 'Every MLB game feed in one category, with the matchup and start time shown for each channel.' },
  { id: 'cbs-local-stations-guide', cat: 'tv', tag: 'US locals', image: '/images/player/cbs-local-stations-guide.webp', title: 'CBS local stations by city', text: 'CBS affiliates listed by city with the programme guide below the player.' },
  { id: 'formula-1-motogp', cat: 'sports', tag: 'Motorsport', image: '/images/player/formula-1-motogp.webp', title: 'Formula 1 and MotoGP', text: 'A motorsport category with F1 feeds in several languages and the session schedule for each channel.' },
  { id: 'disney-plus-series', cat: 'vod', tag: 'Disney+', image: '/images/player/disney-plus-series.webp', title: 'Disney+ series', text: 'Disney+ shows in their own category, next to Hulu, HBO Max, Apple TV+ and other streaming collections.' },
  { id: 'uk-news', cat: 'tv', tag: 'News', image: '/images/player/uk-news.webp', title: 'International news, live', text: 'News channels from around the world in their own categories, here Sky News and BBC News playing live beside the channel list.' },
  { id: 'champions-league-replays', cat: 'sports', tag: 'Replays', image: '/images/player/champions-league-replays.webp', title: 'Champions League replays', text: 'Full match replays of European football in their own category, so a missed game is still there to watch.' },
  { id: 'nba-package', cat: 'sports', tag: 'NBA', image: '/images/player/nba-package.webp', title: 'NBA package', text: 'A dedicated NBA category with a channel for each game and live event listings.' },
  { id: 'hbo-max-originals', cat: 'tv', tag: 'HBO Max', image: '/images/player/hbo-max-originals.webp', title: 'HBO Max originals channels', text: 'A US HBO Max category with originals channels and the player in full view.' },
  { id: 'sky-sports-plus', cat: 'sports', tag: 'Sport', image: '/images/player/sky-sports-plus.webp', title: 'Sports networks from every country', text: 'Sports channels sorted by country and network, here the Sky Sports+ feeds listed one by one.' },
  { id: 'football-replay-player', cat: 'sports', tag: 'Football', image: '/images/player/football-replay-player.webp', title: 'Football replays in HD', text: 'A match replay playing in the built-in player, with the replay list and player controls alongside.' },
];

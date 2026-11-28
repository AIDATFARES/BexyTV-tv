/**
 * Device compatibility.
 * BexyTV works through IPTV player apps: you receive login details and enter
 * them in a player, so a device is supported when a compatible player runs on it.
 * Set `supported: false` to hide a device everywhere (cards, guides, sitemap).
 */
export const devices = [
  {
    slug: 'firestick',
    name: 'Amazon Fire TV & Fire TV Stick',
    short: 'Fire TV Stick',
    seoName: 'Firestick & Fire TV',
    group: 'tv',
    icon: 'stick',
    store: 'Amazon Appstore',
    summary: 'The most popular way to watch BexyTV in North America: add a player app from the Amazon Appstore and type in your [Xtream or M3U login](/blog/xtream-codes-vs-m3u/).',
    supported: true,
  },
  {
    slug: 'android-tv',
    name: 'Android TV & Google TV',
    short: 'Android TV',
    group: 'tv',
    icon: 'tv',
    store: 'Google Play Store',
    summary: 'Sony, TCL, Hisense and Philips sets, Chromecast with Google TV and NVIDIA Shield all use Google Play, just like [Android phones](/installation/android/).',
    supported: true,
  },
  {
    slug: 'samsung-tv',
    name: 'Samsung Smart TV',
    short: 'Samsung TV',
    group: 'tv',
    icon: 'tv',
    store: 'Samsung Smart Hub (Apps)',
    summary: 'No extra box needed on most Tizen models: pick a player from Samsung Apps and sign in. Owners of [LG TVs](/installation/lg-tv/) follow almost the same path.',
    supported: true,
  },
  {
    slug: 'lg-tv',
    name: 'LG Smart TV',
    short: 'LG TV',
    group: 'tv',
    icon: 'tv',
    store: 'LG Content Store (Apps)',
    summary: 'webOS TVs get their player from the LG Content Store, then BexyTV loads straight onto the big screen — much like [Samsung](/installation/samsung-tv/).',
    supported: true,
  },
  {
    slug: 'apple-tv',
    name: 'Apple TV',
    short: 'Apple TV',
    group: 'tv',
    icon: 'box',
    store: 'App Store',
    summary: 'A smooth tvOS experience with a player from the App Store; the same apps often sync with your [iPhone and iPad](/installation/iphone/).',
    supported: true,
  },
  {
    slug: 'mag',
    name: 'MAG set-top boxes',
    short: 'MAG box',
    seoName: 'MAG Box',
    group: 'tv',
    icon: 'box',
    store: null,
    summary: 'No apps to install: register the box’s MAC address with support and enter the [portal URL](/blog/xtream-codes-vs-m3u/) in the system settings.',
    supported: true,
  },
  {
    slug: 'iphone',
    name: 'iPhone & iPad',
    short: 'iPhone & iPad',
    group: 'mobile',
    icon: 'phone',
    store: 'App Store',
    summary: 'Take live channels with you on iOS and iPadOS — handy for the commute, and a natural match for [Apple TV](/installation/apple-tv/) at home.',
    supported: true,
  },
  {
    slug: 'android',
    name: 'Android phones & tablets',
    short: 'Android mobile',
    seoName: 'Android Phone & Tablet',
    group: 'mobile',
    icon: 'tablet',
    store: 'Google Play Store',
    summary: 'Phones and tablets from Samsung, Google, Xiaomi and others run the same players as [Android TV](/installation/android-tv/), so one login covers both.',
    supported: true,
  },
  {
    slug: 'windows',
    name: 'Windows PC',
    short: 'Windows',
    group: 'computer',
    icon: 'laptop',
    store: 'Microsoft Store',
    summary: 'Watch at your desk with a desktop player from the Microsoft Store, or open your [M3U playlist](/blog/xtream-codes-vs-m3u/) in a media player such as VLC.',
    supported: true,
  },
  {
    slug: 'mac',
    name: 'Mac',
    short: 'Mac',
    group: 'computer',
    icon: 'laptop',
    store: 'Mac App Store',
    summary: 'MacBooks and iMacs can run a native player from the Mac App Store or stream a playlist in VLC, exactly as on [Windows](/installation/windows/).',
    supported: true,
  },
];

export const deviceGroups = [
  { id: 'tv', label: 'TVs & streaming devices' },
  { id: 'mobile', label: 'Phones & tablets' },
  { id: 'computer', label: 'Computers' },
];

export const supportedDevices = () => devices.filter((d) => d.supported);

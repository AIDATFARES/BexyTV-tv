import { devices } from './devices';

/**
 * Setup guides — one per supported device.
 * Steps stay app-neutral on purpose: BexyTV support tells each customer which
 * login type applies (Xtream Codes, M3U playlist or MAG portal) and which
 * player currently works best on their hardware.
 */

const loginStep = {
  title: 'Sign in with your BexyTV details',
  body: 'In the player, pick the [login type](/blog/xtream-codes-vs-m3u/) that matches what BexyTV sent you: an Xtream Codes login (server address, username, password) or a single M3U playlist link. Copy every character carefully. Logins are case-sensitive, and a stray space is the most common reason a sign-in fails.',
};

const firstLoadStep = {
  title: 'Give the first load a moment',
  body: 'On the very first sign-in the player downloads the full channel list and the [TV guide](/blog/iptv-tv-guide-epg/), which can take a minute or two. After that, open a category, start a channel and mark your regulars as favourites so they are one click away next time.',
};

const sharedRequirements = [
  'An active BexyTV plan or free trial, plus the login details from support',
  'A steady internet connection (for TVs, an Ethernet cable beats Wi-Fi)',
  'Space on the device for one player app',
];

const sharedFixes = [
  {
    q: 'The player says my login is wrong',
    a: 'Type the details in again by hand. Watch for capital letters, zeros versus the letter O, and the complete server address including “http://” and the port number. If it still refuses, send a photo of the message through the [contact page](/contact/).',
  },
  {
    q: 'Channels stutter or freeze',
    a: 'Restart the device and the router, switch to a cable connection if you can, and close anything else that is streaming or downloading. Also check that you are within the screen count of [your plan](/pricing/). The [buffering guide](/blog/stop-iptv-buffering/) has the full checklist.',
  },
  {
    q: 'The TV guide shows nothing',
    a: 'Guide data often needs a few minutes after the first sign-in. If it is still blank, find “Update EPG” or “Refresh guide” in the player settings. Our [EPG article](/blog/iptv-tv-guide-epg/) explains the other fixes.',
  },
];

const deviceGuides = {
  firestick: {
    intro:
      'A Fire TV Stick turns almost any TV with an HDMI port into a BexyTV screen. You add one player app from the Amazon Appstore, sign in once with your [login details](/blog/xtream-codes-vs-m3u/), and the whole line-up sits on your home screen from then on.',
    requirements: ['A Fire TV Stick, Fire TV Cube or Fire TV-powered television, signed in to Amazon'],
    steps: [
      { title: 'Search the Appstore', body: 'On the Fire TV home screen select Find, then Search. You can also hold the microphone button on the remote and say the name of the player support suggested.' },
      { title: 'Download the player', body: 'Choose the app, select Get or Download and wait for it to install, then press Open. If you are not sure which player to choose, [ask support](/support/) first.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The player is sluggish or closes by itself', a: 'Open Settings → Applications → Manage Installed Applications, select the player, then Clear cache and Force stop. Restart the stick from Settings → My Fire TV → Restart. If it keeps happening, the [buffering guide](/blog/stop-iptv-buffering/) covers memory and network fixes.' },
    ],
  },
  'android-tv': {
    intro:
      'Android TV and Google TV run on a long list of [devices](/devices/): Sony, TCL, Hisense and Philips televisions, Chromecast with Google TV and the NVIDIA Shield among them. All of them use Google Play, so BexyTV is a few clicks away.',
    requirements: ['An Android TV or Google TV device signed in to a Google account'],
    steps: [
      { title: 'Open the app store', body: 'On Google TV go to the Apps tab and choose Search for apps. On classic Android TV, open the Google Play Store from your apps row.' },
      { title: 'Install the player', body: 'Search for the player [support](/support/) recommended, select Install, then Open when it is ready.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The app hangs or crashes', a: 'Go to Settings → Apps, choose the player and clear its cache, then restart from Settings → System → Restart. The [support center](/support/) lists more quick fixes.' },
    ],
  },
  'samsung-tv': {
    intro:
      'Samsung Smart TVs use the Tizen system and its own app store. You will find several IPTV players there. Some take your BexyTV login directly on the TV; others show a device code that you link on the player’s website. The process is very close to that on [LG Smart TVs](/installation/lg-tv/).',
    requirements: ['A Samsung Smart TV (Tizen) online and signed in to a Samsung account'],
    steps: [
      { title: 'Go to Apps', body: 'Press Home on the remote, open Apps and use the magnifying glass to search for the player support named.' },
      { title: 'Install and open it', body: 'Select Install, then Open. If the player displays a device ID or MAC address when it starts, write it down.' },
      { title: 'Connect your BexyTV playlist', body: 'If you see a sign-in screen, enter your BexyTV details there. If you see a device ID instead, follow the on-screen instructions to add your playlist on the player’s website, or send the ID to [BexyTV support](/contact/) and we will help.' },
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The player is not in my app store', a: 'Which apps appear depends on the TV’s model year and region. [Support](/support/) can suggest another player for your model. A [Fire TV Stick](/installation/firestick/) is also a cheap, reliable alternative.' },
    ],
  },
  'lg-tv': {
    intro:
      'LG Smart TVs run webOS and get their apps from the LG Content Store. Setting up BexyTV mirrors the [Samsung method](/installation/samsung-tv/): install a player, connect your playlist and start watching.',
    requirements: ['An LG Smart TV (webOS) connected to the internet'],
    steps: [
      { title: 'Open the app store', body: 'Press Home and open Apps (older sets call it LG Content Store). Search for the player support recommended.' },
      { title: 'Install the player', body: 'Choose Install, then Launch. If a device ID or MAC address appears, keep it to hand.' },
      { title: 'Connect your BexyTV playlist', body: 'Type your BexyTV login into the player or, for players that use a device ID, add the playlist on the player’s website as shown on screen. [Support](/contact/) can help with either.' },
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'Motion looks jerky', a: 'Turn off TruMotion (motion smoothing) in the picture settings and, if possible, connect the TV by Ethernet. Our [network tips](/blog/stop-iptv-buffering/) explain why that helps.' },
    ],
  },
  'apple-tv': {
    intro: 'On Apple TV, BexyTV runs inside a player from the App Store and is controlled entirely with the Siri Remote. It is one of the smoothest ways to watch in the living room. Other devices are in the [setup guides](/installation/).',
    requirements: ['An Apple TV HD or Apple TV 4K on a current version of tvOS'],
    steps: [
      { title: 'Open the App Store', body: 'From the home screen open the App Store and go to Search.' },
      { title: 'Get the player', body: 'Find the player [support](/support/) recommended, select Get and open it when the download finishes.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The app will not open after a tvOS update', a: 'Hold the TV button and choose Restart, or go to Settings → System → Restart. If the app still fails, [let support know](/contact/).' },
    ],
  },
  mag: {
    intro:
      'MAG boxes do not use apps. They load BexyTV from a portal that recognises the box by its MAC address. Support links your box to your plan and sends you the [portal address](/blog/xtream-codes-vs-m3u/) to type in.',
    requirements: ['A MAG box connected to your TV and the internet', 'The MAC address from the sticker under the box (it begins 00:1A:79)'],
    steps: [
      { title: 'Send us the MAC address', body: 'Message the MAC address from the sticker to BexyTV [on WhatsApp](/contact/). Support registers it on your plan and replies with your portal address.' },
      { title: 'Find the portal settings', body: 'On the box open Settings → System settings → Servers → Portals.' },
      { title: 'Add the portal', body: 'Give Portal 1 a name such as “BexyTV”, type the portal URL exactly as sent and press OK to save.' },
      { title: 'Restart the box', body: 'Choose Restart portal, or unplug the box for ten seconds. BexyTV loads as soon as it starts up again.' },
    ],
    troubleshooting: [
      { q: '“Authentication failed” on screen', a: 'Make sure the MAC address you sent matches the sticker exactly and the portal URL has no typing errors, then restart. The [login guide](/blog/xtream-codes-vs-m3u/) explains how portals work.' },
    ],
  },
  iphone: {
    intro: 'With a player from the App Store, BexyTV goes wherever your iPhone or iPad goes: the kitchen, the garden, a hotel room. At home it pairs nicely with [Apple TV](/installation/apple-tv/).',
    requirements: ['An iPhone or iPad on a recent version of iOS or iPadOS'],
    steps: [
      { title: 'Install a player', body: 'Open the App Store, search for the player [support](/support/) suggested and tap Get.' },
      loginStep,
      firstLoadStep,
      { title: 'Optional: send it to the TV', body: 'Most players support AirPlay. Tap the AirPlay icon in the player, or open Control Center and choose Screen Mirroring.' },
    ],
    troubleshooting: [
      { q: 'Streams stop on mobile data', a: 'Check that the player may use mobile data under Settings → Mobile Data (Cellular). Live TV uses a lot of data, so see the [speed advice in the FAQ](/faq/).' },
    ],
  },
  android: {
    intro: 'Android phones and tablets have plenty of IPTV players on Google Play, so BexyTV fits in your pocket as long as you have a [decent connection](/blog/stop-iptv-buffering/).',
    requirements: ['An Android phone or tablet with Google Play'],
    steps: [
      { title: 'Install a player', body: 'Open Google Play, search for the player [support](/support/) recommended and tap Install.' },
      loginStep,
      firstLoadStep,
      { title: 'Optional: cast to the TV', body: 'If the player supports Chromecast, tap the cast icon while a channel plays to move it to your TV.' },
    ],
    troubleshooting: [
      { q: 'Playback stops when the screen locks', a: 'Go to Settings → Apps → your player → Battery and allow unrestricted background activity.' },
    ],
  },
  windows: {
    intro: 'On a Windows computer you can use a dedicated IPTV player from the Microsoft Store or open your playlist in a media player such as VLC. The [Mac guide](/installation/mac/) follows almost the same steps.',
    requirements: ['A PC running Windows 10 or Windows 11'],
    steps: [
      { title: 'Pick a player', body: 'Install the IPTV player support suggested from the Microsoft Store, or download VLC from its official website.' },
      { title: 'Load your playlist', body: 'In an IPTV player, sign in as described in the next step. In VLC, go to Media → Open Network Stream, paste your [M3U link](/blog/xtream-codes-vs-m3u/) and press Play.' },
      loginStep,
      { title: 'Find your channels', body: 'In VLC press Ctrl + L to show the playlist with every channel. A dedicated IPTV player adds categories, favourites and the TV guide.' },
    ],
    troubleshooting: [
      { q: 'VLC plays only one channel', a: 'Open View → Playlist (Ctrl + L) to see the full list and switch channels.' },
    ],
  },
  mac: {
    intro: 'Mac owners can watch BexyTV in a native player from the Mac App Store, or open the playlist in VLC, exactly as on a [Windows PC](/installation/windows/).',
    requirements: ['A Mac on a recent version of macOS'],
    steps: [
      { title: 'Pick a player', body: 'Install the player support recommended from the Mac App Store, or download VLC from its official website.' },
      { title: 'Load your playlist', body: 'In an IPTV player, enter your BexyTV login. In VLC, choose File → Open Network, paste your [M3U link](/blog/xtream-codes-vs-m3u/) and click Open.' },
      loginStep,
      { title: 'Find your channels', body: 'In VLC open Window → Playlist to see every channel. Dedicated players add categories, favourites and the guide.' },
    ],
    troubleshooting: [
      { q: 'macOS blocks the app', a: 'Apps from outside the App Store may need approval in System Settings → Privacy & Security. Stick to the App Store or the developer’s own website, and [ask support](/support/) if you are unsure.' },
    ],
  },
};

const relatedMap = {
  firestick: ['android-tv', 'samsung-tv', 'lg-tv'],
  'android-tv': ['firestick', 'android', 'samsung-tv'],
  'samsung-tv': ['lg-tv', 'firestick', 'android-tv'],
  'lg-tv': ['samsung-tv', 'firestick', 'android-tv'],
  'apple-tv': ['iphone', 'mac', 'firestick'],
  mag: ['android-tv', 'firestick', 'samsung-tv'],
  iphone: ['apple-tv', 'android', 'mac'],
  android: ['android-tv', 'iphone', 'windows'],
  windows: ['mac', 'android', 'firestick'],
  mac: ['windows', 'iphone', 'apple-tv'],
};

export const guides = devices
  .filter((d) => d.supported && deviceGuides[d.slug])
  .map((d) => {
    const g = deviceGuides[d.slug];
    return {
      slug: d.slug,
      device: d,
      title: `How to install IPTV on ${d.name}`,
      intro: g.intro,
      requirements: [...sharedRequirements, ...g.requirements],
      steps: g.steps,
      troubleshooting: [...g.troubleshooting, ...sharedFixes],
      faq: [
        {
          q: `What is the best player for ${d.short}?`,
          a: 'Player apps come and go, so [BexyTV support](/support/) suggests one that currently works well on your exact model. Ask on WhatsApp whenever you like.',
        },
        {
          q: `Can I use one plan on ${d.short} and another device?`,
          a: 'Yes. Install the player on as many devices as you like; how many can stream at the same moment depends on the [screen count of your plan](/pricing/).',
        },
      ],
      related: (relatedMap[d.slug] || []).filter((s) => deviceGuides[s]),
    };
  });

export const getGuide = (slug) => guides.find((g) => g.slug === slug);

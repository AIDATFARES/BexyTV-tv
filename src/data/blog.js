import { countWords, readingMinutes } from '@/lib/article';
import iptvPlanGuide from './posts/iptv-plan-guide';
import stopIptvBuffering from './posts/stop-iptv-buffering';
import iptvTvGuideEpg from './posts/iptv-tv-guide-epg';
import xtreamCodesVsM3u from './posts/xtream-codes-vs-m3u';
import bestIptvPlayerApps from './posts/best-iptv-player-apps';
import watchLiveSportIptv from './posts/watch-live-sport-iptv';

/**
 * Blog articles. Each lives in ./posts/<slug>.js, written in the light
 * Markdown-style format parsed by lib/article.js.
 * If a slug ever changes, add a 301 in ./blog-redirects.mjs.
 */
export const posts = [bestIptvPlayerApps, watchLiveSportIptv, iptvPlanGuide, stopIptvBuffering, iptvTvGuideEpg, xtreamCodesVsM3u].map((p) => ({
  ...p,
  wordCount: countWords(p.body),
  readMinutes: readingMinutes(p.body),
}));

export const getPost = (slug) => posts.find((p) => p.slug === slug);

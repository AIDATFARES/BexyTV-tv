# BexyTV website

Official website for **BexyTV**: https://bexytv.tv/

- **Stack:** Next.js 16 (App Router) · React 19 · JavaScript/JSX only
- **Node:** ≥ 20.9

```bash
npm install
npm run dev                  # http://localhost:3000
npm run build && npm start
npm run assets               # rebuild icons, favicon and the social share image from the logo
npm run images:nanobanana    # optional: regenerate section artwork with Nano Banana (needs GEMINI_API_KEY)
```

## Where things live

| File | What it controls |
|---|---|
| `src/config/site.js` | Brand, domain, WhatsApp number, confirmed facts, prefilled WhatsApp messages, search-console verification codes |
| `src/config/pricing.js` | Plan prices (3/6/12 months × 1/2/3 screens), badges, reseller packages |
| `src/data/content.js` | Homepage cards, steps, ticker words and the player screenshot showcase |
| `src/data/faq.js`, `guides.js`, `devices.js`, `legal.js` | FAQ, setup guides, device list and legal pages |
| `src/data/posts/*.js` | Blog articles (Markdown-style, parsed by `src/lib/article.js`) |
| `src/styles/tokens.css`, `bexy.css` | Colours, fonts and the BexyTV visual layer |

Values left as `null` in `facts` are unconfirmed and stay hidden. Only genuine, consented reviews go in `reviews`. Set `legalReviewed = true` in `src/data/legal.js` once the policies have been checked.

The WhatsApp number is only used inside `wa.me` links and is never printed on the page.

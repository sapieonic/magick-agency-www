# magick-agency.com

Marketing site for Magick Agency, the power dialer for BPOs, call centres and collection agencies. Built with
[Astro](https://astro.build) and shipped as fully static HTML, so search engines and LLMs read every word without
running JavaScript. The stack and checks follow `magickvoice-www`; the design is its own (see Design).

## Develop

Requires Node 22.12+ (see `.nvmrc`).

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # type-check + static build into dist/
npm run preview   # serve dist/
```

Before pushing:

```bash
npm run format      # Prettier + ESLint autofix
npm run ci          # lint + type-check + build + validate (same gates as GitHub Actions)
npm run lighthouse  # optional: Lighthouse on the built site (needs Chrome)
```

Copy `.env.example` to `.env` for local overrides.

## Where things live

| What                                                   | Where                                                             |
| ------------------------------------------------------ | ----------------------------------------------------------------- |
| **All copy, facts, FAQs, use cases, screenshot slots** | `src/data/site.ts` — single source of truth                       |
| Homepage sections, in page order                       | `src/components/home/*`, `src/pages/index.astro`                  |
| Section heading, numbered steps                        | `src/components/SectionHead.astro`, `src/components/Steps.astro`  |
| Product screen: still or loop, browser or phone shape  | `src/components/Screen.astro`, styles in `src/styles/screen.css`  |
| Use-case landing pages                                 | `src/pages/use-cases/[slug].astro` (one per entry in `USE_CASES`) |
| Privacy / Terms text (drafts, review before launch)    | `src/content/legal/*.html`                                        |
| Design tokens (colours, type, bands)                   | `src/styles/global.css`                                           |
| Fonts, and the script that builds them                 | `src/assets/fonts/*`, `scripts/build-fonts.sh`                    |
| Social card (`public/brand/og-card.png`) source        | `scripts/og-card.html`                                            |
| `<head>` meta, Open Graph, Twitter                     | `src/components/Seo.astro`                                        |
| schema.org JSON-LD                                     | `src/lib/schema.ts`                                               |
| Analytics API and boot                                 | `src/lib/track.ts`, `src/scripts/boot.ts`                         |
| Icons (add an import and an entry to use a new one)    | `src/components/Icon.astro`                                       |

Change a fact in `site.ts` and it updates the page, the JSON-LD, `/llms.txt` and `/llms-full.txt` together. Bump
`SITE.lastUpdated` when marketing content changes, `SITE.homeUpdated` when only the home page changes, and
`SITE.legalUpdated` when the Privacy Policy or Terms change.

Only claim what the product does today. The copy was checked against the `magick-agency` repo; when the product
changes, update `site.ts` with it.

## Design

The idea is "Ready before they say hello": the word "hello" in six Indian languages, set large around the card an
agent sees as a call connects.

- **Bands.** A section picks its ground with `on-sun`, `on-lilac` or `on-ink` (none means white). The class swaps text,
  rules, focus rings and buttons together, so don't set those colours by hand. White sections may follow each other; two neighbours on the same colour should not.
- **Colour.** Marigold is the field, aubergine the ink, the logo's violet the signal. Violet on marigold is 3.2:1, so use
  it there only at display sizes.
- **Type.** Anek throughout. The rupee sign has a small file of its own. The Indian-script fonts hold only the letters of "hello"; to change those words, edit
  `HELLOS` in `site.ts` and `scripts/build-fonts.sh` together, and have a native reader check the result.
- **For crawlers and AI agents.** The headline and what the product is come first in the HTML, before the picture. The
  hellos are `aria-hidden` with their own `lang`, and carry no facts. Keep it that way.

## Product screens

Every product screen on the site is a slot in `SCREENSHOTS` (`src/data/site.ts`), served from `public/screens/`.
The console loops were recorded from the app's own React pages with made-up data, so they show the real product.
Use demo data only, never real customers or numbers.

**A still** needs `<name>.webp` (under 200 KB) and a half-width copy named `<name>-<width/2>.webp`. Set the slot's
`src`, `width` and `height` to the image's own size; the frame takes its shape from them.

**A loop** has `animated: true` and four files, at 1600 × 856:

| File                    | What it is                                    | Limit  |
| ----------------------- | --------------------------------------------- | ------ |
| `<name>.webp`           | Animated WebP, looping, 6 to 11 seconds       | 600 KB |
| `<name>-800.webp`       | The same at half width                        | 600 KB |
| `<name>-still.webp`     | One clear frame, shown first and while paused | 200 KB |
| `<name>-still-800.webp` | The same at half width                        | 200 KB |

The page loads only the still. The loop is fetched once the screen is on view, and never plays by itself for
visitors who prefer reduced motion or have data saver on. `npm run validate` checks the limits and that every file is there.

Browsers keep `/screens/*` for 30 days, so once an image has been published, give its replacement a new name
(`<name>-v2.webp`) instead of overwriting it.

Keep features that customers can't use yet in the `COMING_NEXT` section, and move them out when they go live.

## Hosting

The site is static, so any static host works. Both are set up:

- **Vercel:** `vercel.json` holds the headers, redirects and the apex-to-www redirect.
- **Cloudflare (Workers):** `wrangler.jsonc` serves `dist/` as static assets, and `public/_headers` and
  `public/_redirects` hold the same rules as `vercel.json`. In the dashboard, import this repo with build command
  `npm run build` and deploy command `npx wrangler deploy` (Cloudflare reads `.nvmrc`). Add both
  `www.magick-agency.com` and `magick-agency.com` as custom domains, then add a Redirect Rule sending
  `magick-agency.com/*` to `https://www.magick-agency.com/${1}` (301, keep the query string), since `_redirects`
  can't match on host.

Either way, set any `PUBLIC_*` variables (see `.env.example`) in the host's build settings: they are read at build time.

## Search and AI visibility

Once the domain is live:

1. Verify it in [Google Search Console](https://search.google.com/search-console) and
   [Bing Webmaster Tools](https://www.bing.com/webmasters) (Bing also feeds ChatGPT search and Copilot). Choose the
   HTML-tag method and paste only the `content` token into `SITE.verification` in `src/data/site.ts`.
2. Submit `https://www.magick-agency.com/sitemap.xml` in both.
3. Add Magick Agency's own profile URLs (LinkedIn, Crunchbase, G2, Capterra, app store listings) to `PROFILES`. They
   go into the JSON-LD `sameAs` and `/llms.txt`, so search and AI engines can tie them to this site.
   MagickVoice's profiles live in `PARENT` and go out as the Organization's `parentOrganization`.

## Contact form

The "Request a demo" form POSTs to `CONTACT.formEndpoint` (`https://appi.magickvoice.com/contact`), the MagickVoice
backend's public contact endpoint. It relays each request to the sales Slack channel, allows 5 per minute per IP, and
answers only once Slack has accepted the message. Requests show `Source: magick_agency_website`. If the endpoint is
emptied, the form opens the visitor's email app with the request addressed to `CONTACT.salesEmail` instead.

## Analytics

Off until `SITE.gaMeasurementId` and `SITE.cookieHubId` are set (GA4 with Consent Mode v2 and a CookieHub banner).
PostHog also needs `PUBLIC_POSTHOG_KEY` and only runs on the production host after consent.

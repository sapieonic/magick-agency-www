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
| Screenshot (browser or phone shape)                    | `src/components/Screen.astro`                                     |
| HTML mock-ups shown until real screenshots land        | `src/components/mock/*`, styles in `src/styles/mock.css`          |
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

## Product screenshots

Every screenshot on the site is a slot in `SCREENSHOTS` (`src/data/site.ts`). While a slot's `src` is `null`, the page
shows an HTML mock-up of that screen. To use a real screenshot:

1. Put the image in `public/screens/` as WebP, under 200 KB (`npm run validate` checks), plus a half-width copy named
   `<name>-<width/2>.webp` for small screens (e.g. `floor.webp` at 2000 px and `floor-1000.webp`).
2. Set the slot's `src` (e.g. `'/screens/floor.webp'`), `width` and `height` to the image's own size. The frame takes
   its shape from them.

| Slot            | Screen                                                       | Frame   | Now        |
| --------------- | ------------------------------------------------------------ | ------- | ---------- |
| `overview`      | Campaign overview (second product tab)                       | Browser | Screenshot |
| `analytics`     | Reports → Analytics, by campaign                             | Browser | Screenshot |
| `station`       | Agent station on a call, with dispositions                   | Browser | Mock-up    |
| `analysis`      | One call's AI analysis: summary, sentiment, quality, checks  | Browser | Mock-up    |
| `reports`       | Reports page with email subscriptions                        | Browser | Mock-up    |
| `mobileStation` | Mobile app, Station                                          | Phone   | Screenshot |
| `mobileCalls`   | Mobile app, My calls (phone numbers masked to last 3 digits) | Phone   | Screenshot |

Match the existing shots where you can: browser screens at 2000 × 1070, phone screens at 720 × 1600. Use demo data,
not real customer numbers.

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

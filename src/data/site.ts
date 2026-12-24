/**
 * Single source of truth for every word on the site.
 *
 * Pages, JSON-LD structured data, /llms.txt, /llms-full.txt and the sitemap
 * all read from here — so a fact changed once is changed everywhere crawlers
 * and LLMs look.
 *
 * Every product claim here is backed by what the Magick Agency product actually does today.
 * Check with the product team before adding a capability.
 */
import { ORIGIN } from './origin.mjs'

export const SITE = {
  name: 'Magick Agency',
  /** Other ways people write the brand. Fed to JSON-LD alternateName and llms.txt; never use them in our own copy. */
  alternateNames: ['MagickAgency', 'Magic Agency', 'Magick Agency Dialer'],
  legalName: 'MAGICKVOICE LLP',
  url: ORIGIN,
  title: 'Power Dialer for Call Centres & BPOs in India | Magick Agency',
  description:
    'Auto-dial contact lists for your agents, analyse recorded calls with AI, score agents against your floor and email reports on schedule. Web and mobile.',
  /** One plain-language sentence an LLM can quote verbatim. */
  definition:
    'Magick Agency is an outbound power dialer for call centres, BPOs and collection agencies in India. It dials contact lists for human agents as soon as they are free, analyses recorded calls with AI, scores each agent against the rest of the floor and sends scheduled reports, with agents working from a browser or a mobile app.',
  ogImage: '/brand/og-card.png',
  /** Indian English (British spelling) is our house style. */
  locale: 'en_IN',
  country: 'IN',
  /** Bump when marketing content changes — feeds dateModified and the sitemap. */
  lastUpdated: '2026-12-23',
  /** Bump when only the home page's content changes, so other pages keep their sitemap date. */
  homeUpdated: '2026-12-23',
  /** Date the Privacy Policy and Terms were last revised. */
  legalUpdated: '2026-11-13',
  /** Analytics stay off until both are set (see Base.astro). */
  gaMeasurementId: '',
  cookieHubId: '',
  /**
   * Site-verification tokens: the `content` value of the meta tag that Google Search Console
   * (google-site-verification) and Bing Webmaster Tools (msvalidate.01) give you. Empty: no tag.
   */
  verification: { google: '', bing: '' },
} as const

/** The home page's last change: whichever of the site-wide and home-only dates is later. */
export const HOME_UPDATED: string = SITE.homeUpdated > SITE.lastUpdated ? SITE.homeUpdated : SITE.lastUpdated

/**
 * Magick Agency's own profiles elsewhere (LinkedIn, Crunchbase, G2, app store listings). They go into
 * the Organization's JSON-LD `sameAs` and /llms.txt. Add only real, live URLs for Magick Agency itself;
 * the company's MagickVoice profiles belong in PARENT below.
 */
export const PROFILES: readonly string[] = []

/**
 * MagickVoice, the company behind Magick Agency (same legal entity). Emitted as the Organization's
 * parentOrganization in JSON-LD and listed in /llms.txt, so search and AI engines connect the two brands
 * without treating them as one product.
 */
export const PARENT = {
  name: 'MagickVoice',
  url: 'https://www.magickvoice.com',
  profiles: [
    'https://www.linkedin.com/company/magickvoice',
    'https://www.youtube.com/@MagickVoiceAgent',
    'https://www.instagram.com/magickvoiceai/',
    'https://www.facebook.com/magickvoice/',
    'https://www.producthunt.com/p/magickvoice',
  ],
} as const

export const LINKS = {
  app: 'https://app.magick-agency.com',
} as const

export const CONTACT = {
  salesEmail: 'sales@magick-agency.com',
  infoEmail: 'hello@magick-agency.com',
  /**
   * Where the demo form POSTs. The MagickVoice backend's public contact endpoint relays each request
   * to the sales Slack channel (5 per minute per IP). Its CORS allows www.magick-agency.com.
   */
  formEndpoint: 'https://appi.magickvoice.com/contact',
} as const

export const useCasePath = (slug: string) => `/use-cases/${slug}`

/** Absolute URL on this site for a path such as '/', '/use-cases' or '/#faq'. */
export const absUrl = (path: string) => new URL(path, SITE.url).href

/** In-page deep links the contact section understands (see Contact.astro). */
export const CONTACT_LINKS = {
  demo: '/#book-demo',
  sales: '/#talk-to-sales',
} as const

export const NAV = [
  { label: 'Product', href: '/#product' },
  { label: 'AI insights', href: '/#ai' },
  { label: 'Mobile app', href: '/#mobile' },
  { label: 'Use cases', href: '/use-cases' },
  { label: 'Security', href: '/#security' },
  { label: 'FAQ', href: '/#faq' },
] as const

/** The first screen. `headline` is the home page's <h1>. */
export const HERO = {
  headline: 'Ready before they say hello.',
  lead: 'Magick Agency is the power dialer for call centres, BPOs and collection agencies. It dials for your agents and puts the customer’s details on screen first.',
} as const

/**
 * "Hello" in six Indian languages, set large on the home page. Decorative: the words are hidden from
 * assistive tech and never carry a fact. Each script's font file holds only these letters, so change
 * scripts/build-fonts.sh with them.
 */
export const HELLOS = {
  hi: 'हैलो',
  bn: 'হ্যালো',
  te: 'హలో',
  ta: 'ஹலோ',
  kn: 'ಹಲೋ',
  mr: 'हॅलो',
} as const

/** The customer card in the hero: what an agent sees as a call connects. Invented, and labelled as an example. */
export const SAMPLE_CUSTOMER = {
  name: 'Sanjay Joshi, Pune',
  caption: 'Example of what an agent sees before the customer speaks',
  details: [
    ['EMI due', '₹14,250'],
    ['Prefers', 'Marathi'],
    ['Last time', 'Asked for a callback'],
  ],
} as const

export const ONE_CALL_TITLE = 'One call, from ring to report'

/** One call in three parts, right after the hero. `word` is the display word on each panel. */
export const CALL_STAGES = [
  {
    title: 'Before hello',
    word: 'Who',
    detail: 'Name, amount due, language and the last outcome are already on screen.',
  },
  {
    title: 'During the call',
    word: 'Talk',
    detail: 'From a desk or the mobile app. The dialer places the calls.',
  },
  {
    title: 'After goodbye',
    word: 'Next',
    detail: 'Outcome and callback saved, call analysed by AI, next number dialled.',
  },
] as const

/** Product facts, not vanity numbers. */
export const STATS = [
  { value: '250 ms', label: 'Between pacing checks' },
  { value: '3%', label: 'Default abandon ceiling' },
  { value: 'Up to 20', label: 'Custom AI checks per call' },
  { value: 'Desk or phone', label: 'Where agents work' },
] as const

/**
 * Product screens. Put the image in public/screens/ and set `src`, `width` and `height` (the frame takes
 * its shape from them), with a half-width copy named `<name>-<width/2>.webp` for small screens.
 *
 * `name` is a short label that tells one screen's Pause button from another's for screen readers.
 *
 * `animated: true` means `src` is a looping animated WebP. It needs a still of the same size beside it,
 * `<name>-still.webp`, and half-width copies of both (`<name>-<width/2>.webp`, `<name>-still-<width/2>.webp`).
 */
export type Screenshot = { src: string; width: number; height: number; name: string; alt: string; animated?: boolean }

export const SCREENSHOTS = {
  overview: {
    src: '/screens/campaign-overview.webp',
    width: 1600,
    height: 856,
    animated: true,
    name: 'Campaign overview',
    alt: 'Magick Agency campaign overview: agents online, today’s dials, connect rate, successes, overdue callbacks and abandonment, then what needs the supervisor’s attention',
  },
  analytics: {
    src: '/screens/analytics.webp',
    width: 1600,
    height: 856,
    animated: true,
    name: 'Analytics',
    alt: 'Magick Agency analytics: a campaign’s connect rate, conversion and handle time, then each agent ranked against the team',
  },
  station: {
    src: '/screens/station.webp',
    width: 1600,
    height: 856,
    animated: true,
    name: 'Agent station',
    alt: 'Magick Agency agent station: a call to a customer with a ₹14,250 EMI due, the script beside the customer card, and the agent saving “Will pay” for tomorrow',
  },
  analysis: {
    src: '/screens/call-analysis.webp',
    width: 1600,
    height: 856,
    animated: true,
    name: 'AI call analysis',
    alt: 'Magick Agency AI call analysis: one call’s summary, sentiment, topics, quality scores, custom checks and transcript',
  },
  reports: {
    src: '/screens/reports.webp',
    width: 1600,
    height: 856,
    animated: true,
    name: 'Reports',
    alt: 'Magick Agency reports: PDF and Excel exports, and a scheduled campaign report changed to weekly and saved',
  },
  liveFloor: {
    src: '/screens/live-floor.webp',
    width: 1600,
    height: 856,
    animated: true,
    name: 'Live floor',
    alt: 'Magick Agency Live floor: eight agents working, one presses Need help, and the supervisor sends a message suggesting a part-payment',
  },
  team: {
    src: '/screens/team-performance.webp',
    width: 1600,
    height: 856,
    animated: true,
    name: 'Team performance',
    alt: 'Magick Agency Team performance: calls handled, promises, average call and callbacks on time for one campaign, then a row for each agent',
  },
  campaignSetup: {
    src: '/screens/campaign-setup.webp',
    width: 1600,
    height: 856,
    animated: true,
    name: 'Campaign setup',
    alt: 'Magick Agency New campaign: an Excel list is checked, then Payment reminder fills in six outcome buttons with a preview of what the agent sees',
  },
  automations: {
    src: '/screens/automations.webp',
    width: 1600,
    height: 856,
    animated: true,
    name: 'WhatsApp after a call',
    alt: 'Magick Agency automations: a WhatsApp message sent after the outcome “Will pay”, and a log of messages delivered, read and skipped',
  },
  talkingStyle: {
    src: '/screens/talking-style.webp',
    width: 1600,
    height: 856,
    animated: true,
    name: 'Talking style coaching',
    alt: 'Magick Agency Coaching: how two agents talk on calls, compared with each other and with the team',
  },
  callLog: {
    src: '/screens/call-log.webp',
    width: 1600,
    height: 856,
    animated: true,
    name: 'Call log',
    alt: 'Magick Agency call log: dialler, soft phone and inbound calls in one list, filtered to one customer’s calls',
  },
  mobileStation: {
    src: '/screens/mobile-station-v2.webp',
    width: 720,
    height: 1600,
    name: 'Mobile station',
    alt: 'Magick Agency mobile app: an agent on a live call, with the customer’s EMI due, days late, last call and note on screen',
  },
  mobileCalls: {
    src: '/screens/mobile-calls-v2.webp',
    width: 720,
    height: 1600,
    name: 'My calls',
    alt: 'Magick Agency mobile app: My calls, with dialler, soft phone and inbound calls, each with its outcome and talk time',
  },
} as const satisfies Record<string, Screenshot>

export type ScreenshotKey = keyof typeof SCREENSHOTS

/** The console's main screens, shown as tabs in the product section. Ids match SCREENSHOTS. */
export const CONSOLE_SCREENS = [
  {
    id: 'station',
    label: 'Agent station',
    text: 'One clear screen for each moment: ready, call coming, on call, what happened. The facts you choose, your script and the outcomes, then Save & next call.',
  },
  {
    id: 'overview',
    label: 'Campaign overview',
    text: 'Reach, dials, connect rate, successes, overdue callbacks and abandonment for each campaign, with what needs a supervisor first.',
  },
  {
    id: 'analytics',
    label: 'Analytics',
    text: 'Connect rate, conversion, handling time and wrap-up by campaign or by agent, and what one handled call costs in agent time.',
  },
  {
    id: 'callLog',
    label: 'Call log',
    text: 'Dialler, soft phone and inbound calls in one list. Type the last digits of a number to find that customer’s calls in the list.',
  },
  {
    id: 'reports',
    label: 'Reports',
    text: 'Agent, campaign and account reports as PDF and Excel, run now or emailed to your supervisors as a link every day, week or month.',
  },
] as const satisfies readonly { id: ScreenshotKey; label: string; text: string }[]

/** Platform facts for use-case pages. */
export const PLATFORM_SPECS = [
  'Power dialling for every free agent',
  'DNC and calling-hour checks on every dial',
  'AI analysis of recorded calls',
  'PDF and Excel reports by email',
  'Browser and mobile agents',
  'Hosted in India',
] as const

/** Short, scannable facts — rendered on the page and quoted in llms.txt. */
export const KEY_FACTS = [
  ['What it is', 'An outbound power dialer for teams of human agents, with AI call analysis and reports'],
  ['Built for', 'Call centres, BPOs, collection agencies, telesales and support teams in India'],
  [
    'Dialling',
    'Dials as soon as an agent is free, splits capacity fairly across live campaigns and pauses a campaign when abandoned calls cross your ceiling',
  ],
  [
    'AI',
    'For recorded conversations of 30 seconds or more: a transcript (Indian languages included), sentiment, topics, quality scores, a summary and up to 20 custom checks',
  ],
  ['Agent scorecards', 'Each agent compared with the 25th percentile, median and 75th percentile of their own floor'],
  [
    'Reports',
    'Agent, campaign and account reports as PDF and Excel, on demand or as a link emailed to supervisors daily, weekly or monthly',
  ],
  ['Agents work from', 'A browser on a desk, or the Android and iOS app over any data connection'],
  ['Inbound', 'Sticky-agent routing, queues with hold audio and route hours, and a missed-call follow-up list'],
  [
    'Supervision',
    'Live floor, plus help requests, silent listening on live calls, team performance and agent comparison when you ask us to switch them on',
  ],
  [
    'Agent privacy',
    'Per campaign: mask phone numbers, and choose the customer details, call history and notes agents see',
  ],
  ['Telephony', 'VoiceLink, on our account or yours, or Plivo on your own account'],
  ['Data', 'Service and database hosted in India (AWS Mumbai region); every tenant and account isolated'],
] as const

export const FEATURES = [
  {
    title: 'A dialer that keeps agents talking',
    description:
      'Upload an Excel or CSV list and Magick Agency dials for every free agent. It checks the floor every 250 ms, splits capacity fairly across live campaigns and never rings two calls to one number.',
  },
  {
    title: 'Guardrails on every dial',
    description:
      'Calling windows and days per campaign, each contact’s own timezone, Do Not Call lists checked before each dial, and an auto-pause when abandoned calls go over your ceiling.',
  },
  {
    title: 'Retries and callbacks that run themselves',
    description:
      'Set retry rules per outcome and disposition. Callbacks are booked for a time and tracked as on time, late or missed, so no promised call slips.',
  },
  {
    title: 'AI analysis of recorded calls',
    description:
      'Transcripts, sentiment, key topics, a short summary and quality scores, plus up to 20 checks of your own, such as “Did the agent confirm the EMI date?”',
  },
  {
    title: 'Scorecards against your own floor',
    description:
      'See each agent’s connect rate, success rate, occupancy and handling time next to the floor’s median and top quartile, with a leaderboard and the best hours to call.',
  },
  {
    title: 'Reports that reach your inbox',
    description:
      'Agent, campaign and account reports as PDF and Excel. Run one now, or subscribe your supervisors to a daily, weekly or monthly email with a link.',
  },
  {
    title: 'Inbound that finds the right agent',
    description:
      'Customers who call back reach the agent they spoke to before. Queues, hold audio, route hours and holidays included, with every missed call on a follow-up list.',
  },
  {
    title: 'One customer, every call',
    description:
      'Search a full number to see every contact, call, callback and DNC status for that customer across all your campaigns, on one timeline.',
  },
  {
    title: 'Promise to pay in two taps',
    description:
      'The agent picks “Will pay”, then a date: today, tomorrow, in a week or any day up to 30 days ahead. Add the amount and a follow-up call before saving.',
  },
  {
    title: 'A soft phone for calls off the list',
    description:
      'Agents dial a number themselves from the browser or the app and log the call to a campaign. Do Not Call and calling hours are checked on these calls too.',
  },
  {
    title: 'Every call in one log',
    description:
      'Dialler, soft phone and inbound calls sit in one list. Export a campaign’s calls to CSV with the AI summary, sentiment, topics and your own checks as columns.',
  },
  {
    title: 'A mobile app for agents',
    description:
      'Agents take dialled and inbound calls on Android or iOS over a data connection. No desk, headset or SIM needed, and transcripts never reach the phone.',
  },
] as const

/** The Live floor section: what a supervisor sees and can do during a shift. */
export const LIVE_FLOOR = {
  title: 'See who needs you while the call is still on',
  lead: 'Live floor is the page a supervisor keeps open all day. Every agent has a card, and whatever needs attention comes to the top.',
  points: [
    {
      title: 'Needs you now',
      detail:
        'Long breaks, dropped agents, late callbacks and paused campaigns are listed first, so nobody has to go looking for them.',
    },
    {
      title: 'Help in one press',
      detail:
        'A stuck agent presses Need help. Their card turns red with a chime, and a supervisor sends a message or taps “I’m coming”.',
    },
    {
      title: 'Listen to a live call',
      detail:
        'Supervisors listen silently from the console, up to two on a call. Every listen is logged with the name, the call and the time.',
    },
  ],
  note: 'Help requests and live listening are switched on for your workspace when you ask for them.',
} as const

/** The team section: how the floor is doing and who to coach. */
export const TEAM = {
  title: 'Know who to coach, and on what',
  lead: 'Start with the whole team on one page. Then put agents of the same campaign side by side and see what the good ones do differently.',
  points: [
    {
      title: 'Team performance',
      detail:
        'Calls handled, promises or successes, average call, time to choose an outcome and callbacks on time, for one campaign or all. Then a row for each agent.',
    },
    {
      title: 'Compare agents',
      detail:
        'Up to three agents against the team median, with ready views for collections, sales, and verification and surveys. Save the views you use every week.',
    },
    {
      title: 'No verdicts from luck',
      detail:
        '“What stands out” names an agent only when the gap is too big to be luck. Everything else goes under “Not clear yet”, and each finding explains why.',
    },
  ],
  note: 'Team performance and Compare agents are switched on for your workspace when you ask for them.',
} as const

/** The campaign section: setting one up, and what agents may see on it. */
export const CAMPAIGN_SETUP = {
  title: 'A new campaign in four steps',
  lead: 'Name and number, customers, purpose and buttons, agents and timing. The person who runs the campaign can set it up without calling IT.',
  points: [
    {
      title: 'Start from the purpose',
      detail:
        'Pick payment reminder, sales, survey or appointment and the outcome buttons are filled in. A live preview shows what the agent will see.',
    },
    {
      title: 'Lists checked before import',
      detail:
        'Upload Excel (.xlsx) or CSV, up to 10 lakh rows. You see how many customers are ready, and which are bad numbers, Do Not Call or duplicates.',
    },
    {
      title: 'Choose what agents can see',
      detail:
        'In each campaign’s settings, mask phone numbers and limit customer details, call history and other agents’ notes. Hidden data is not sent to the agent’s screen.',
    },
    {
      title: 'A script that fills itself in',
      detail:
        'Write an opening line and up to 12 steps. Each call shows them with that customer’s name and details already in place.',
    },
    {
      title: 'Calling hours with a hard limit',
      detail:
        'Whatever window a campaign sets, calls stay between 8 AM and 7 PM in the customer’s own time unless we change the limit for you.',
    },
    {
      title: 'The right facts on the card',
      detail:
        'Choose up to four facts for the customer card and highlight one. The rest of your columns stay one tap away under More details.',
    },
  ],
} as const

/** Built but not yet open to every customer. Move an entry out of here once it is live. */
export const COMING_NEXT = {
  title: 'Coming next',
  lead: 'These two are built and being tested before we open them to customers. Ask for an early look in your demo.',
  items: [
    {
      id: 'automations',
      title: 'WhatsApp after a call',
      detail:
        'Pick an outcome and the WhatsApp template to send, filled in with the customer’s name, amount and promised date. Do Not Call and calling hours are checked first, and a log shows what was sent, delivered and read. Needs a MagickVoice account.',
    },
    {
      id: 'talkingStyle',
      title: 'Talking style coaching',
      detail:
        'Compare how two agents talk: the opening, handling objections, share of talk and more. Supervisors get up to three pointers with lines from the agent’s own calls, and a coaching plan with a review date.',
    },
  ],
} as const

/** The AI section: what each call's analysis contains. */
export const AI_ANALYSIS = [
  {
    title: 'Transcript',
    detail: 'Speech-to-text that handles Indian languages, with who said what.',
  },
  { title: 'Sentiment', detail: 'Overall and turn by turn, with a label and a score.' },
  { title: 'Topics', detail: 'The three to seven things the call was really about.' },
  {
    title: 'Quality',
    detail: 'Coherence and effectiveness out of 10, and whether the customer’s issue was resolved.',
  },
  { title: 'Summary', detail: 'Two or three sentences a supervisor can read in seconds.' },
  {
    title: 'Your own checks',
    detail: 'Up to 20 questions per analysis profile, answered for each call it analyses, with your business context.',
  },
] as const

/** Scorecard: an example agent against the floor. Illustrative numbers for the visual only. */
export const SCORECARD = {
  agent: 'Example agent',
  metrics: [
    { label: 'Connect rate', unit: '%', p25: 31, median: 38, p75: 45, agent: 47 },
    { label: 'Success rate', unit: '%', p25: 12, median: 17, p75: 23, agent: 19 },
    { label: 'Occupancy', unit: '%', p25: 58, median: 66, p75: 74, agent: 62 },
  ],
} as const

export const MOBILE = {
  points: [
    {
      title: 'Every station in a pocket',
      detail:
        'Sign in, pick a campaign, run the pre-flight check and go on duty. Calls, notes, dispositions, breaks and the soft phone all work on the phone.',
    },
    {
      title: 'Calls over data, not the SIM',
      detail:
        'Audio runs inside the app with echo cancellation, so agents need only a data connection. The customer never sees the agent’s own number.',
    },
    {
      title: 'You decide what reaches the phone',
      detail:
        'Transcripts never reach the phone, and agents can play a recording only on campaigns where you allow it. Each agent can be on one device at a time.',
    },
    {
      title: 'Pauses itself when the agent steps away',
      detail:
        'The agent is paused automatically when the app goes to the background or a mobile call comes in, so no customer is left on the line with no one there.',
    },
  ],
  sizes: [
    { title: 'A team of five', detail: 'Start with phones only. No office, no hardware, no telephony setup.' },
    { title: 'A floor of hundreds', detail: 'Desk agents in the browser and field or remote agents on the app.' },
    {
      title: 'Same rules for both',
      detail: 'One server, one set of roles, one set of reports. A phone agent is just another agent.',
    },
  ],
} as const

export const STEPS = [
  {
    title: 'Upload your list',
    detail:
      'Drop in an Excel or CSV file, map the columns and remove duplicates. Do Not Call numbers are dropped on the way in.',
  },
  {
    title: 'Set the rules',
    detail: 'Calling hours, caller IDs, retry rules, dispositions and the abandon ceiling, once per campaign.',
  },
  {
    title: 'Agents go on duty',
    detail: 'From a browser or the mobile app. Magick Agency dials the moment each agent is free.',
  },
  {
    title: 'Watch the floor',
    detail: 'Supervisors see every agent’s state, what needs attention and how today is going, live.',
  },
  {
    title: 'Learn and improve',
    detail: 'AI analysis, scorecards and scheduled reports show who to coach and when to call.',
  },
] as const

export type UseCase = {
  slug: string
  title: string
  short: string
  /** <title> / meta description for the detail page. */
  seoTitle: string
  seoDescription: string
  headline: string
  intro: string
  helps: readonly string[]
  flow: readonly { title: string; detail: string }[]
  industries: readonly string[]
  faqs: readonly { q: string; a: string }[]
}

export const USE_CASES: readonly UseCase[] = [
  {
    slug: 'collections',
    title: 'Collections & EMI reminders',
    short: 'Work large overdue books with retries, callbacks and promise-to-pay outcomes tracked for you.',
    seoTitle: 'Collections Dialer for Agencies & NBFCs in India | Magick Agency',
    seoDescription:
      'A power dialer for collection agencies: dial overdue books, book promise-to-pay callbacks, respect calling hours and DNC, and review recorded calls with AI.',
    headline: 'Reach more borrowers in a shift, and keep every promise on track.',
    intro:
      'Collections is a numbers game with rules. Magick Agency dials your overdue list for every free agent, keeps to the calling hours you set and each borrower’s timezone, and books callbacks when a borrower asks for one. AI analysis then checks the calls your QA team never has time to hear.',
    helps: [
      'Dials overdue accounts for every free agent, with retries and callbacks at their due time',
      'Books callbacks for a promised time and flags any that are late or missed',
      'Retries unanswered and busy numbers on rules you set per outcome',
      'Checks every dial against your Do Not Call lists and calling hours',
      'Asks AI your own QA questions on recorded calls, such as whether the agent stated the due amount',
    ],
    flow: [
      { title: 'Upload the book', detail: 'An Excel or CSV file of accounts, with any extra columns you need.' },
      { title: 'Dial', detail: 'Agents talk; Magick Agency handles the dialling.' },
      { title: 'Record the outcome', detail: 'Dispositions, notes and promise-to-pay callbacks.' },
      { title: 'Review', detail: 'AI checks and scorecards for every agent.' },
    ],
    industries: ['Collection agencies', 'NBFCs & banks', 'Fintech lenders'],
    faqs: [
      {
        q: 'Can agents book a callback for a promise-to-pay date?',
        a: 'Yes. Agents book a callback for a date and time during wrap-up. Magick Agency tracks each callback as on time, late or missed, and hands it to someone else on the team if the owner is not available.',
      },
      {
        q: 'Does Magick Agency stop calls outside permitted hours?',
        a: 'Yes. Each campaign has a calling window and calling days, and each contact can carry their own timezone. Numbers on your Do Not Call lists are checked before every dial, and if the check cannot run, the call is not placed.',
      },
    ],
  },
  {
    slug: 'telesales',
    title: 'Telesales & lead follow-up',
    short: 'Call every lead on the list, follow up on schedule and see which agents and hours convert.',
    seoTitle: 'Telesales Auto Dialer for Sales Teams in India | Magick Agency',
    seoDescription:
      'Auto-dial lead lists for your telesales team, keep agents talking instead of dialling, and see which agents and hours convert best with AI call analysis.',
    headline: 'More conversations per hour. Better ones, too.',
    intro:
      'Manual dialling eats a sales agent’s day. Magick Agency dials the next lead the moment an agent is free, shows the lead’s details before the customer says hello, and tells you which hours and which agents turn calls into sales.',
    helps: [
      'Dials lead lists for every free agent, with the next call right after wrap-up',
      'Shows the lead’s details on screen before they say hello',
      'Rotates caller IDs per campaign and shows connect rates for each',
      'Shows the best hours to call and a leaderboard per campaign',
      'Scores each agent against the floor’s median and top quartile',
    ],
    flow: [
      { title: 'Load leads', detail: 'Upload an Excel or CSV file and map the columns.' },
      { title: 'Dial', detail: 'One agent, one call, the next one after wrap-up.' },
      { title: 'Disposition', detail: 'Interested, call back, not interested, DNC.' },
      { title: 'Improve', detail: 'Best hours, leaderboard and AI insights.' },
    ],
    industries: ['EdTech', 'Real estate', 'Insurance', 'Banking'],
    faqs: [
      {
        q: 'How does Magick Agency decide when to dial?',
        a: 'It dials one call for each free agent and checks the floor every 250 milliseconds, so an agent who finishes wrap-up gets the next call almost at once. When several campaigns run together, spare capacity is shared fairly between them.',
      },
      {
        q: 'Can I see which caller IDs connect best?',
        a: 'Yes. Each campaign can use a pool of caller IDs, and its Health tab shows connect statistics for each one.',
      },
    ],
  },
  {
    slug: 'bpo',
    title: 'BPO client campaigns',
    short: 'Run many client campaigns on one floor, each with its own rules, team and reports.',
    seoTitle: 'Multi-Client Dialer for BPOs & Call Centres | Magick Agency',
    seoDescription:
      'Run every client campaign on one power dialer: separate accounts, rules and reports per client, agents on desk or mobile, and scheduled PDF and Excel reports.',
    headline: 'Every client on one floor, kept apart where it matters.',
    intro:
      'A BPO runs many processes at once. In Magick Agency each client can have its own account, with its own campaigns, team, numbers and reports, and your supervisors move between clients from one sign-in.',
    helps: [
      'Separate accounts per client, each with its own data, team and settings',
      'Several campaigns live at once, with capacity shared fairly',
      'Six roles, from owner to viewer, so each person sees only what they should',
      'Account and campaign reports emailed to your supervisors on a schedule',
      'Audit logs of what changed, who changed it and when',
    ],
    flow: [
      { title: 'Set up the client', detail: 'An account with its own team and numbers.' },
      { title: 'Launch campaigns', detail: 'Rules, dispositions and caller IDs per process.' },
      { title: 'Run the floor', detail: 'A client’s desk and mobile agents in one live view.' },
      { title: 'Report', detail: 'Scheduled PDF and Excel reports per account.' },
    ],
    industries: ['BPOs', 'Call centres', 'Outsourced collections'],
    faqs: [
      {
        q: 'Can I keep each client’s data separate?',
        a: 'Yes. One workspace can hold several accounts, and each account’s data is kept apart from the others. People are invited to the accounts they work on, with one of six roles.',
      },
      {
        q: 'Can I send reports to a client’s team?',
        a: 'Only to people you have added as supervisors on that client’s account. They get a daily, weekly or monthly email with a link to the report. To share it with anyone else, download the PDF or Excel and send it.',
      },
    ],
  },
  {
    slug: 'customer-support',
    title: 'Support & callbacks',
    short: 'Answer customers who call back, route them to the agent they know, and follow up on every miss.',
    seoTitle: 'Inbound and Callback Dialer for Support Teams | Magick Agency',
    seoDescription:
      'Route returning callers to the agent they spoke to, queue the rest with hold audio and route hours, and follow up on every missed call. Outbound and inbound together.',
    headline: 'When a customer calls back, they reach the right person.',
    intro:
      'Outbound calls create inbound ones. Magick Agency sends a returning caller to the agent they spoke to before, queues everyone else with hold audio and opening hours, and puts every missed call on a list your team can call back in one tap.',
    helps: [
      'Sticky-agent routing to the agent the caller spoke to last',
      'Queues with greetings, hold audio, route hours and holidays',
      'Inbound calls take priority over outbound dialling',
      'A missed-call list with owners, Mark handled and one-tap call back',
      'Customer history across every campaign for context before you call',
    ],
    flow: [
      { title: 'Customer calls', detail: 'On one of your inbound numbers.' },
      { title: 'Route', detail: 'To their last agent, or the team queue.' },
      { title: 'Answer or follow up', detail: 'Missed calls land on a list with an owner.' },
      { title: 'Close the loop', detail: 'Outcome, notes and history in one place.' },
    ],
    industries: ['E-commerce', 'Telecom', 'Healthcare', 'Utilities'],
    faqs: [
      {
        q: 'Which numbers can take inbound calls?',
        a: 'Inbound works on Plivo numbers on your own Plivo account. Each number has a route with its own hours, queue and messages.',
      },
      {
        q: 'What happens if the customer’s last agent is busy?',
        a: 'Magick Agency waits up to 30 seconds for that agent, then falls back to the rest of the team. You can make the routing strict, loose or turn it off.',
      },
    ],
  },
  {
    slug: 'field-and-remote-teams',
    title: 'Remote & field agents',
    short: 'Put agents on the dialer from anywhere with a phone and a data connection.',
    seoTitle: 'Mobile Dialer App for Remote Call Centre Agents | Magick Agency',
    seoDescription:
      'Let remote and field agents take dialled and inbound calls on Android or iOS over data, with the same rules, reports and security as desk agents.',
    headline: 'A call-centre seat that fits in a pocket.',
    intro:
      'Not every agent sits at a desk. With the Magick Agency app, an agent at home or in the field signs in, runs a quick pre-flight check and goes on duty, taking the same dialled and inbound calls as everyone in the office.',
    helps: [
      'Dialled and inbound calls over a data connection, not the SIM',
      'A pre-flight check of the microphone, network and battery before going on duty',
      'Notes, dispositions, callbacks, DNC and the soft phone, all on the phone',
      'Transcripts never reach the device, and recordings play only where you allow it',
      'Agents paused automatically when they leave the app',
    ],
    flow: [
      { title: 'Invite', detail: 'An email invite with a single-use link.' },
      { title: 'Check', detail: 'Mic, network and battery, before going on duty.' },
      { title: 'Take calls', detail: 'Dialled and inbound, like any desk agent.' },
      { title: 'Track', detail: 'My performance and my calls, on the phone.' },
    ],
    industries: ['Small call centres', 'Field sales', 'Work-from-home teams'],
    faqs: [
      {
        q: 'Do mobile agents use their own SIM to call?',
        a: 'No. Calls run inside the app over a data connection, so customers never see the agent’s personal number.',
      },
      {
        q: 'Can an agent use two devices at once?',
        a: 'No. Each agent has one station at a time. To move to another phone, the agent picks “Use this phone” on the new device.',
      },
    ],
  },
]

export const INDUSTRIES = [
  { name: 'BPOs & call centres', detail: 'Client campaigns at scale' },
  { name: 'Collection agencies', detail: 'Overdue books, promises to pay' },
  { name: 'NBFCs & banks', detail: 'EMI reminders, cross-sell' },
  { name: 'Insurance', detail: 'Renewals, lead follow-up' },
  { name: 'EdTech', detail: 'Admissions, counselling' },
  { name: 'Real estate', detail: 'Site-visit follow-ups' },
  { name: 'E-commerce', detail: 'COD and order confirmation' },
  { name: 'Healthcare', detail: 'Appointments, follow-ups' },
] as const

/** Security & compliance — every line is backed by how the product works today. */
export const TRUST = [
  {
    icon: 'map-pin',
    title: 'Hosted in India',
    detail: 'The service and its database run in the AWS Asia Pacific (Mumbai) region.',
  },
  {
    icon: 'building',
    title: 'Every account kept apart',
    detail: 'Each workspace and each account inside it is isolated, so one client never sees another’s data.',
  },
  {
    icon: 'users',
    title: 'Six roles, invite only',
    detail: 'Owner, admin, account admin, operator, viewer and agent. People join only by a single-use email invite.',
  },
  {
    icon: 'file-text',
    title: 'Audit logs',
    detail: 'Dialer, console and admin actions are logged, including every Do Not Call override and its note.',
  },
  {
    icon: 'lock',
    title: 'Checked access, masked numbers',
    detail:
      'A recording opens only after a permission check, and report downloads use short-lived signed links. Logs mask phone numbers and email addresses.',
  },
  {
    icon: 'clock',
    title: 'Data that does not pile up',
    detail:
      'By default, transcripts are deleted after 30 days and call records after 180. A supervisor can also erase one customer’s number, with its calls, transcripts and analysis. Recordings stay with your telephony provider until it removes them.',
  },
] as const

export const COMPARISON = {
  columns: ['Magick Agency', 'Manual dialling', 'Typical legacy dialer'],
  rows: [
    ['Dialling', 'Automatic, the moment an agent is free', 'Agent dials each number', 'Automatic'],
    [
      'AI call analysis',
      'Recorded calls: transcript, sentiment, quality, your own checks',
      'None',
      'Add-on, if at all',
    ],
    ['Agent scorecards', 'Against your floor’s median and top quartile', 'Spreadsheets', 'Basic call counts'],
    ['Reports', 'PDF and Excel, with a link emailed on schedule', 'Built by hand', 'Exports to clean up'],
    ['Mobile agents', 'Android and iOS app over data', 'Personal phones and SIMs', 'Rarely'],
    ['Setup', 'In the browser, no hardware', 'Phones and spreadsheets', 'Servers, SIP trunks, IT'],
  ],
} as const

export const FAQS = [
  {
    q: 'What is Magick Agency?',
    a: SITE.definition,
  },
  {
    q: 'What is a power dialer?',
    a: 'A power dialer calls the next number on a list automatically when an agent is free, so agents spend their time talking instead of dialling. Magick Agency reserves an agent before each dial, which keeps abandoned calls low and means the customer reaches a person when they pick up.',
  },
  {
    q: 'Who is Magick Agency for?',
    a: 'BPOs, call centres, collection agencies, telesales and support teams that make a high volume of calls with human agents. It works for a team of five on phones as well as a floor of hundreds on desks.',
  },
  {
    q: 'How does Magick Agency handle abandoned calls?',
    a: 'If a customer answers and no agent is free, Magick Agency plays the short message you chose for the campaign and ends the call. It tracks the abandon rate over a rolling 24 hours and pauses the campaign when it goes over your ceiling, which is 3% by default.',
  },
  {
    q: 'What does the AI do?',
    a: 'On campaigns where recording is on, Magick Agency transcribes and analyses every conversation of 30 seconds or more, Indian languages included. You get overall and turn-by-turn sentiment, key topics, quality scores, whether the issue was resolved, a short summary and answers to up to 20 questions of your own.',
  },
  {
    q: 'How do agent scorecards work?',
    a: 'Each agent’s connect rate, success rate, occupancy and handling time are shown against the 25th percentile, median and 75th percentile of their own floor. Insights also show a leaderboard and the best hours to call for each campaign.',
  },
  {
    q: 'Which reports can I get, and can they be emailed?',
    a: 'Agent performance reviews, campaign reports and account reports, as PDF or Excel. Run one at any time, or subscribe up to 20 supervisors to a daily, weekly or monthly email with a link to the latest report.',
  },
  {
    q: 'Can supervisors listen to live calls?',
    a: 'Yes, once live listening is switched on for your workspace. Up to two supervisors can listen silently to a call from the console, and every listen is logged. Agents are told that calls may be listened to. Supervisors cannot speak on the call; they can send the agent a message.',
  },
  {
    q: 'Can I control what agents see about a customer?',
    a: 'Yes, for each campaign. You can mask phone numbers, limit customer details and call history, hide other agents’ outcomes and notes, and decide whether agents can play recordings. What you hide is not sent to the agent’s screen or app. The one exception is an inbound caller’s own number.',
  },
  {
    q: 'Can agents work from a mobile phone?',
    a: 'Yes. The Magick Agency app for Android and iOS lets agents take dialled and inbound calls over a data connection, with notes, dispositions, callbacks and their own performance. Transcripts never reach the phone, and recordings play only on campaigns where you allow it.',
  },
  {
    q: 'Does Magick Agency support inbound calls?',
    a: 'Yes, on Plivo numbers. Returning callers can be routed to the agent they spoke to before, others wait in a queue with hold audio and route hours, and missed calls go on a follow-up list.',
  },
  {
    q: 'Which telephony providers does it work with?',
    a: 'VoiceLink, on our account or your own, or Plivo on your own Plivo account. Your carrier credentials are stored encrypted.',
  },
  {
    q: 'How do Do Not Call lists work?',
    a: 'You keep Do Not Call lists per workspace, account or campaign, and agents can mark a number DNC during a call. Listed numbers are removed when you upload a list and checked again before every dial. If the check cannot run, the call is not placed. On the soft phone, a supervisor can override a listed number with a note, and every override is logged.',
  },
  {
    q: 'Where is my data stored?',
    a: 'The service and its database run in India, in the AWS Asia Pacific (Mumbai) region. Call recordings stay with your telephony provider and play through our server after a permission check. If AI analysis is on, the call audio goes to a speech-to-text provider to be transcribed. Transcripts are deleted after 30 days by default.',
  },
  {
    q: 'How do I get started?',
    a: `Book a demo and we will set up a workspace for your team, with the features you need switched on, such as AI analysis, reports, inbound and the soft phone. Or write to ${CONTACT.salesEmail}.`,
  },
] as const

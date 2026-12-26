// Everything Google, AI assistants and link previews read about each page lives here.
// title: aim for 60 characters or less. desc: 155 or less. slug: the page address.
export const SITE = 'https://www.ameenh.com';
export const NAME = 'Ameen Aamir';

export const HOME = {
  path: '/', keyword: 'Ameen Aamir', updated: '2026-12-25',
  title: 'Ameen Aamir | Growth Marketer Portfolio',
  desc: 'Ameen Aamir is a growth marketer with case studies in lifecycle, direct mail, email and product marketing for TurboTax, HelloFresh, Ricoh and more.'
};

export const PAGES = {
  bobabud: {
    path: '/work/bobabud-go-to-market', keyword: 'hardware startup go-to-market case study', updated: '2026-12-25',
    title: 'BobaBud Go-to-Market Case Study | Ameen Aamir',
    desc: 'How I built go-to-market for a hardware startup with no budget: 17 A/B tests, waitlist conversion up from 16% to 23%, plus pricing and compliance.',
    problem: 'The problem: a prototype with no way to sell it', did: 'What I did: go-to-market from scratch'
  },
  turbotax: {
    path: '/work/turbotax-lifecycle-marketing', keyword: 'TurboTax lifecycle marketing case study', updated: '2026-12-25',
    title: 'TurboTax Lifecycle Marketing Case Study | Ameen Aamir',
    desc: 'A lifecycle marketing case study: how a 9-segment, 13-touchpoint win-back journey raised late-season TurboTax filings 12% and click-through rate 18%.',
    problem: 'The problem: the same win-back email for everyone', did: 'What I did: a segmented lifecycle journey'
  },
  hellofresh: {
    path: '/work/hellofresh-direct-mail-marketing', keyword: 'HelloFresh direct mail marketing case study', updated: '2026-12-25',
    title: 'HelloFresh Direct Mail Marketing Case Study | Ameen Aamir',
    desc: 'How I lifted HelloFresh Canada\u2019s direct mail conversion 39% across 15M+ pieces with 40+ A/B tests, postal code targeting and a 7-day forecast.',
    problem: 'The problem: falling conversion rates', did: 'What I did: direct mail testing and targeting'
  },
  ricoh: {
    path: '/work/ricoh-sales-enablement', keyword: 'Ricoh sales enablement case study', updated: '2026-12-25',
    title: 'Ricoh Sales Enablement Case Study | Ameen Aamir',
    desc: 'How 29 sales enablement and product marketing assets, tailored by persona, took Ricoh\u2019s inbound lead qualification rate from 5% to 11%.',
    problem: 'The problem: too little sales content', did: 'What I did: sales enablement by persona and stage'
  },
  explorerhop: {
    path: '/work/explorerhop-email-segmentation', keyword: 'email segmentation case study education', updated: '2026-12-25',
    title: 'ExplorerHop Email Segmentation Case Study | Ameen Aamir',
    desc: 'How segmented, persona-based email campaigns for 18 education programs hit 103% of enrollment target and lifted conversions 23% on almost no budget.',
    problem: 'The problem: one generic email for everyone', did: 'What I did: segmented, persona-based email'
  },
  rippel: {
    path: '/work/rippel-customer-validation', keyword: 'customer validation interviews case study', updated: '2026-12-25',
    title: 'Rippel Customer Validation Case Study | Ameen Aamir',
    desc: 'How 61 customer validation interviews shaped a civic tech app before launch, then turned into 6 MP endorsements and a 4,000-person waitlist.',
    problem: 'The problem: an unproven app before launch', did: 'What I did: validation interviews, then a waitlist'
  },
  gofleet: {
    path: '/work/gofleet-b2b-lead-nurturing', keyword: 'B2B lead nurturing case study telematics', updated: '2026-12-25',
    title: 'GoFleet B2B Lead Nurturing Case Study | Ameen Aamir',
    desc: 'How a 5-stage B2B lead nurturing funnel for fleet telematics nearly tripled lead qualification, from 0.8% to 2.3%, and built a $50k pipeline.',
    problem: 'The problem: cold calls that rushed buyers', did: 'What I did: a 5-stage lead nurturing funnel'
  },
  suffah: {
    path: '/projects/suffah-islamic-learning-app', keyword: 'Suffah Islamic learning app', updated: '2026-12-25',
    title: 'Suffah: Islamic Learning App Case Study | Ameen Aamir',
    desc: 'How I shaped the product, brand and design of Suffah, an Islamic micro-learning app with five-minute daily lessons, from idea to beta testing.',
    imageAlt: 'Three Suffah app screens: the welcome page, the home page with a Continue card, and a lesson path for The Rashidun'
  },
  marifah: {
    path: '/projects/marifah-islamic-books-app', keyword: 'Islamic books app design case study', updated: '2026-12-25',
    title: 'Marifah: Islamic Books App Case Study | Ameen Aamir',
    desc: 'An app concept for reading full Islamic books in 20 minutes a day by scrolling, swiping or listening. Market sizing, positioning and app design.',
    imageAlt: 'Three Marifah app screens: a book page for Purification of the Heart, the home page with a reading tracker, and Listen mode'
  },
  tajdid: {
    path: '/projects/tajdid-islamic-habit-app', keyword: 'Islamic habit app design case study', updated: '2026-12-25',
    title: 'Tajdid: Islamic Habit App Case Study | Ameen Aamir',
    desc: 'Designing an Islamic habit app with no streaks, built around the five daily prayers. Personas, positioning, brand voice and full app design.',
    imageAlt: 'Three Tajdid app screens: the welcome page, a day timeline built around the five prayers, and weekly stats'
  }
};

// Links between related pages. Each sentence is added to the end of the named section.
export const RELATED = [
  ['bobabud', 'Built an outbound funnel with no budget', 'I\u2019d grown a pre-launch waitlist before: see how <a href="@rippel">customer validation interviews at Rippel</a> led to 4,000+ signups.'],
  ['turbotax', 'Split the base into 9 segments', 'For another take on segmentation, see how I ranked 68 customer segments for <a href="@hellofresh">HelloFresh direct mail</a>.'],
  ['hellofresh', 'Ran 40+ A/B tests across creative, audience and offer', 'I also ran 24 single-variable tests on <a href="@gofleet">B2B lead nurturing at GoFleet</a>.'],
  ['ricoh', 'Tailored it by persona and industry', 'I also built personas and battle cards for <a href="@gofleet">GoFleet\u2019s B2B sales funnel</a>.'],
  ['explorerhop', 'Won back past customers with their own purchase history', 'I later worked on win-back at a larger scale: a <a href="@turbotax">9-segment lifecycle journey for TurboTax</a>.'],
  ['rippel', 'Turned interviews into launch momentum', 'I later built another waitlist, this time for <a href="@bobabud">a hardware startup\u2019s go-to-market</a>.'],
  ['gofleet', 'Tested messaging, audience and timing', 'I later ran 40+ A/B tests on a consumer channel: <a href="@hellofresh">direct mail at HelloFresh</a>.'],
  ['suffah', 'Testing and what changed', 'My <a href="@tajdid">Islamic habit app, Tajdid</a>, also leaves streaks out.'],
  ['marifah', 'The idea', 'For short lessons instead of full books, see <a href="@suffah">Suffah, an Islamic micro-learning app</a>.'],
  ['tajdid', 'Positioning', 'We also dropped streaks from <a href="@suffah">Suffah, an Islamic micro-learning app</a>, after testing.']
];

// Old addresses that must keep working.
export const OLD_PATHS = { 'family-app': '/#projects', 'habit-app': '/#projects', 'kalima-clash': '/#projects' };

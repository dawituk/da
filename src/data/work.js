// Case studies shown on the home page. Each one renders with a CSS/SVG visual (no screenshots).
//
// Only publish real projects with real numbers: under the UK DMCC Act 2024, invented case studies
// or results count as misleading. Entries with published: false only show in `npm run dev`.
//
// visual: 'wp' (browser + WordPress block list), 'food' (restaurant site on phone + desktop),
//         'calendar' (date converter widget)
// metrics: big numbers (only measured ones). facts: short label/value rows.

export const cases = [
  {
    id: 'lexacom',
    published: true,
    visual: 'wp',
    eyebrow: 'WordPress · Education · Legal',
    title: 'Lexacom',
    summary: 'Lexacom, led by solicitor David Hutchins, teaches English common law to lawyers from civil-law countries and to legal translators. I built a WordPress website that sets out the courses, webinars and dates clearly for an international audience, and is simple to keep up to date.',
    facts: [
      ['Client', 'David Hutchins, Lexacom'],
      ['Audience', 'Lawyers and legal translators'],
      ['Built with', 'WordPress, custom theme'],
    ],
    did: ['WordPress build', 'Course pages', 'Webinar listings', 'Editable content', 'Mobile-first layout', 'On-page SEO'],
    url: 'Lexacom · English law courses',
    blocks: ['Courses', 'Webinars', 'Course dates', 'Contact'],
  },
  {
    id: 'roti-king',
    published: true,
    visual: 'food',
    eyebrow: 'Web design · Restaurant · WordPress',
    title: 'Roti King',
    summary: 'Roti King serves Malaysian and Singaporean street food from four London restaurants. I designed the website around the food and the locations, so hungry visitors on a phone can see the menu and find their nearest branch in a couple of taps, and built it as a custom WordPress theme.',
    facts: [
      ['Client', 'Amman Samsoodeen, General Manager'],
      ['Restaurants', 'Euston, Spitalfields, Waterloo, Battersea'],
      ['Built with', 'Custom WordPress theme'],
    ],
    did: ['Website design', 'Menu pages', 'Branch pages', 'Custom theme', 'Mobile-first layout', 'Brand styling'],
    branches: ['Euston', 'Spitalfields', 'Waterloo', 'Battersea'],
  },
  {
    id: 'calendar-converter',
    published: true,
    visual: 'calendar',
    eyebrow: 'Web app · Calendar · Date converter',
    title: 'Calendar web app',
    summary: 'Alex Aberham needed a fast, reliable calendar and date converter for the Ethiopian calendar, with its 13 months and its own leap years. I built a custom web app where every date is worked out on the server, so pages load quickly and rank well, and the converter answers instantly in the browser.',
    // Measured with Lighthouse (mobile) on 11 December 2026.
    metrics: [
      { value: '94', label: 'Lighthouse performance score on mobile' },
      { value: '100', label: 'Lighthouse SEO and best practices scores' },
      { value: '1.1s', label: 'Largest Contentful Paint on mobile' },
    ],
    did: ['Custom web app', 'Date conversion logic', 'Server-rendered dates', 'No jQuery', 'Accessible forms', 'Schema markup'],
    // Example shown in the visual (11 Dec 2026 = Tahsas 2, 2019 EC)
    example: { gc: ['11', 'December', '2026'], ec: ['2', 'Tahsas', '2019'] },
  },
];

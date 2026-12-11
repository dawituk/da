// Client testimonials. A block appears on every page (inside the layout, above the contact CTA).
//
// IMPORTANT: only publish genuine reviews in the client's own words, with their permission.
// Under the UK DMCC Act 2024, fake or invented reviews are banned outright.
// The quotes below are SUGGESTED WORDING: send each one to the client, edit it to match what they
// actually say (or get their OK), then set published: true. Unpublished entries never show on the live site.
//
// tags decide which pages show a testimonial first:
//   'web' → home · 'design' → /web-design-london · 'wp' → /wordpress-developer
//   'support' → /wordpress-support-services · 'speed' → speed work

export const testimonials = [
  {
    published: false, // set to true once David has approved this wording
    quote: 'Our courses are aimed at lawyers and translators all over Europe, so the website has to be clear and look professional. Dawit understood that straight away. He was patient with my changes, explained things without jargon, and I can now update course dates myself in a few minutes.',
    name: 'David Hutchins',
    role: 'Solicitor',
    company: 'Lexacom',
    tags: ['wp', 'support', 'web'],
  },
  {
    published: false, // set to true once Amman has approved this wording
    quote: 'Most of our customers find us on their phones, often while they’re already nearby and hungry. Dawit got that. The new site puts the menu and our four restaurants front and centre, and it finally looks as good as the food.',
    name: 'Amman Samsoodeen',
    role: 'General Manager',
    company: 'Roti King',
    tags: ['design', 'web', 'wp'],
  },
  {
    published: false, // set to true once Alex has approved this wording
    quote: 'Converting between calendars sounds simple until you get into leap years and the thirteenth month. Dawit got the logic right first time and the site is really quick, even on a slow mobile connection. Traffic has grown steadily since launch.',
    name: 'Alex Aberham',
    role: 'Founder',
    company: 'Calendar web app',
    tags: ['web', 'speed', 'design'],
  },
];

// Which tag to prefer on each page
export const pageTag = {
  '/': 'web',
  '/web-design-london': 'design',
  '/wordpress-developer': 'wp',
  '/wordpress-support-services': 'support',
};

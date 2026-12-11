// Guide prices. Shown on the home page (overview) and on each service page (tiers).
// These are starting points for a conversation, not quotes. Every project still gets a fixed quote.
// TODO before going live: confirm the ranges, and whether prices include VAT.

export const priceNote = 'Guide prices to help you plan. After a free call you get a fixed quote, broken down by stage, before any work starts.';

export const pricing = {
  '/': {
    heading: 'Guide prices',
    intro: 'Typical ranges for the work I do most. Your fixed quote depends on scope, content and integrations.',
    compact: true,
    items: [
      { name: 'Web design', price: '£1,800 - £4,500', text: 'Bespoke design and build for a small business site.', service: 'web-design' },
      { name: 'WordPress development', price: '£2,500 - £8,000', text: 'Custom theme and blocks, no page builder.', service: 'wordpress' },
      { name: 'E-commerce website', price: '£4,500 - £12,000', text: 'WooCommerce shop with payments and shipping.', service: 'ecommerce' },
      { name: 'Astro website', price: '£1,500 - £5,000', text: 'Static site on Cloudflare, hosting from £0 a month.', service: 'astro' },
      { name: 'Core Web Vitals fix', price: '£600 - £2,500', text: 'Audit and fixes until your key pages pass.', service: 'speed' },
      { name: 'WordPress support', price: '£60 - £250/month', text: 'Updates, backups, security and fixes.', service: 'support' },
    ],
  },

  '/web-design-london': {
    heading: 'Web design prices',
    intro: 'Three typical starting points. Most small business websites fall into the first two.',
    items: [
      {
        name: 'Starter', price: '£1,800 - £3,000', text: 'A focused site to get a new business online properly.',
        includes: ['Up to 5 pages', 'Bespoke design', 'Mobile-first build', 'On-page SEO basics', 'Contact form'],
      },
      {
        name: 'Business', price: '£3,000 - £6,000', featured: true, text: 'A fuller site built to win enquiries and rank locally.',
        includes: ['Up to 15 pages', 'Design system and reusable blocks', 'Blog or case studies', 'Schema and technical SEO', 'Analytics and Search Console'],
      },
      {
        name: 'Custom', price: 'From £6,000', text: 'Larger sites, shops, bookings or integrations.',
        includes: ['Shop or booking system', 'CRM and API integrations', 'Content migration', 'Accessibility audit', 'Training for your team'],
      },
    ],
  },

  '/wordpress-developer': {
    heading: 'WordPress development prices',
    intro: 'Guide ranges for custom WordPress builds. No page builders, so every site is quick and easy to edit.',
    items: [
      {
        name: 'Brochure site', price: '£2,500 - £4,500', text: 'A custom WordPress theme for a small business.',
        includes: ['Custom theme', 'Editable blocks', 'Up to 10 pages', 'SEO plugin setup', 'Editor training'],
      },
      {
        name: 'Custom build', price: '£4,500 - £8,000', featured: true, text: 'Bespoke features, content types and integrations.',
        includes: ['Custom post types', 'Bespoke Gutenberg blocks', 'Third-party integrations', 'Content migration', 'Speed and Core Web Vitals'],
      },
      {
        name: 'WooCommerce', price: '£4,500 - £12,000', text: 'An online shop that is fast and simple to run.',
        includes: ['Product and checkout design', 'Stripe or PayPal payments', 'Shipping and tax setup', 'Stock and order emails', 'Fast product pages'],
      },
    ],
  },

  '/wordpress-support-services': {
    heading: 'WordPress support plans',
    intro: 'Monthly plans with no long contract. One-off fixes are available too, from £95.',
    items: [
      {
        name: 'Essential', price: '£60/month', text: 'Keeps a brochure site safe and up to date.',
        includes: ['Core, theme and plugin updates', 'Daily backups', 'Uptime and security monitoring', 'Monthly report'],
      },
      {
        name: 'Business', price: '£120/month', featured: true, text: 'For sites that need regular small changes.',
        includes: ['Everything in Essential', '1 hour of development a month', 'Speed checks', 'Next working day response'],
      },
      {
        name: 'Priority', price: '£250/month', text: 'For busy sites and WooCommerce shops.',
        includes: ['Everything in Business', '3 hours of development a month', 'WooCommerce checks', 'Same-day response'],
      },
    ],
  },
};

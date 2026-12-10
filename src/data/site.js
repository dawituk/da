// Global site settings. Edit these before deploying.
export const site = {
  name: 'Dawit',
  url: 'https://dawit.co.uk',
  email: 'hello@dawit.co.uk',
  phone: '',            // e.g. '+44 7700 900000' (leave empty to hide)
  whatsapp: '',         // e.g. '447700900000' (digits only, leave empty to hide)
  calendar: '',         // booking link, e.g. Calendly / Google Calendar. Falls back to #contact
  linkedin: '',         // full URL, leave empty to hide
  github: '',           // full URL, leave empty to hide
  city: 'London',
  country: 'GB',
  since: 2011,          // first year of professional web development, shown in the footer
};

// Service landing pages. Used by the "More services" list at the foot of each page.
export const services = [
  { href: '/', label: 'Web development services in London' },
  { href: '/wordpress-developer', label: 'WordPress developer in London' },
  { href: '/wordpress-support-services', label: 'WordPress support services' },
];

// Shown in the scrolling logo strip. Swap for client logos later if you like.
export const techLogos = [
  'Astro', 'Vue.js', 'WordPress', 'WooCommerce', 'Cloudflare', 'Node.js', 'PHP', 'Figma', 'Stripe', 'TypeScript',
];

export const bookingHref = () => site.calendar || '#contact';

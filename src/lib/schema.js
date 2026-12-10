import { site } from '../data/site.js';

const strip = (html) => html.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();

export const business = () => ({
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': `${site.url}/#business`,
  name: 'Dawit – Web Developer in London',
  url: `${site.url}/`,
  email: site.email,
  logo: `${site.url}/apple-touch-icon.png`,
  image: `${site.url}/og.png`,
  description: 'Freelance web developer in London building bespoke websites, web apps and WordPress sites for businesses across the UK.',
  founder: { '@type': 'Person', name: 'Dawit', jobTitle: 'Web Developer', url: `${site.url}/` },
  ...(site.phone ? { telephone: site.phone } : {}),
  ...([site.linkedin, site.github].filter(Boolean).length ? { sameAs: [site.linkedin, site.github].filter(Boolean) } : {}),
  address: { '@type': 'PostalAddress', addressLocality: site.city, addressCountry: site.country },
  areaServed: [{ '@type': 'City', name: 'London' }, { '@type': 'Country', name: 'United Kingdom' }],
  knowsAbout: ['Web development', 'Website development', 'Web design', 'E-commerce', 'Astro', 'Vue.js', 'Cloudflare Pages', 'WordPress', 'WooCommerce', 'Core Web Vitals', 'Technical SEO'],
});

export const service = (p) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: p.serviceName,
  serviceType: p.serviceName,
  url: `${site.url}${p.path}`,
  description: p.description,
  provider: { '@id': `${site.url}/#business` },
  areaServed: [{ '@type': 'City', name: 'London' }, { '@type': 'Country', name: 'United Kingdom' }],
});

export const faq = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items.map(([q, a]) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: strip(a) },
  })),
});

export const breadcrumbs = (name, path) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: `${site.url}/` },
    { '@type': 'ListItem', position: 2, name, item: `${site.url}${path}` },
  ],
});

// Home page copy. Targets web development / website development queries:
// web developer, hire web developer, web development (services), website
// development (services), bespoke / custom web development, web development
// London, SEO website development.
// HTML strings are rendered as-is, so internal links and <strong> tags work.
export const home = {
  path: '/',
  title: 'Web Developer London | Bespoke Web Development Services | Dawit',
  description:
    'Freelance web developer in London offering bespoke website development, web design, e-commerce, Astro and Vue web apps, and SEO-friendly sites with excellent Core Web Vitals.',
  serviceName: 'Web development',

  hero: {
    h1: 'Bespoke web development in London',
    cta: 'Hire a web developer',
    labels: ['Designer', 'Developer', 'Client'],
  },

  featured: {
    cardTitle: 'Fast, custom websites built to rank and convert',
    cardText:
      'No templates and no bloated page builders. Every site is planned, designed and coded for your business, then tuned until it loads almost instantly on a phone.',
    tag: 'h2',
    heading: 'A freelance web developer you can hire directly',
    text:
      'I’m Dawit, a London web developer with more than fifteen years of building websites and web apps for small businesses, agencies and in-house teams. You work with <strong>one developer from the first call to launch day</strong>, so decisions are quick, nothing gets lost in hand-offs and the finished site does exactly what you need.',
    button: 'Book a call',
  },

  // Service grid. Cards with an href link to their landing page.
  servicesHeading: 'Web development services',
  services: [
    {
      title: 'WordPress development',
      text: 'Custom WordPress themes and plugins, Gutenberg blocks and WooCommerce, without page builders.',
      tags: ['WordPress', 'Gutenberg', 'ACF'],
      href: '/wordpress-developer',
    },
    {
      title: 'WordPress support and maintenance',
      text: 'Updates, backups, security and speed, plus quick help when something breaks.',
      tags: ['Updates', 'Security', 'Backups'],
      href: '/wordpress-support-services',
    },
    {
      title: 'Bespoke website development',
      text: 'Custom websites designed and coded around your content, goals and brand. Built from scratch, never a bought theme.',
      tags: ['HTML', 'CSS', 'JavaScript'],
    },
    {
      title: 'Web design',
      text: 'Clear, accessible interfaces designed in Figma, prototyped early and tested with real content before a line of code is written.',
      tags: ['Figma', 'UX', 'Design systems'],
    },
    {
      title: 'E-commerce website development',
      text: 'Online shops that load quickly, take payments smoothly and stay simple to run as your catalogue grows.',
      tags: ['WooCommerce', 'Stripe', 'Headless'],
    },
    {
      title: 'Astro websites',
      text: 'Static-first sites that ship almost no JavaScript. Ideal for marketing sites, documentation and content-heavy pages.',
      tags: ['Astro', 'Markdown', 'Islands'],
    },
    {
      title: 'Cloudflare Pages and edge hosting',
      text: 'Global hosting on Cloudflare’s network, with preview deploys, redirects, security headers and serverless functions.',
      tags: ['Pages', 'Workers', 'CDN'],
    },
    {
      title: 'Vue.js web apps',
      text: 'Dashboards, portals and interactive tools built as fast single page apps, with a clean API behind them.',
      tags: ['Vue', 'TypeScript', 'Vite'],
    },
    {
      title: 'Backend and admin UI',
      text: 'Admin areas, dashboards and content editing screens your team will actually enjoy using, backed by solid APIs.',
      tags: ['Node.js', 'PHP', 'REST'],
    },
    {
      title: 'Website speed and performance optimisation',
      text: 'Slow pages fixed at the source: images, fonts, scripts, caching and hosting, measured before and after.',
      tags: ['Caching', 'Images', 'Fonts'],
    },
    {
      title: 'Core Web Vitals',
      text: 'LCP, INP and CLS audits with a prioritised fix list, so your pages pass Google’s field data on real phones.',
      tags: ['LCP', 'INP', 'CLS'],
    },
    {
      title: 'SEO website development',
      text: 'Technical SEO built in from day one: semantic markup, structured data, clean URLs and redirects that protect rankings.',
      tags: ['Schema', 'Sitemaps', 'Redirects'],
    },
    {
      title: 'Headless CMS and integrations',
      text: 'Content managed in WordPress or another headless CMS and delivered to any front end. CRM, booking and payment integrations too.',
      tags: ['APIs', 'CMS', 'Webhooks'],
    },
    {
      title: 'AI features and automation',
      text: 'Practical AI on your site: smart search, content assistants and chat that answer from your own data, built with care.',
      tags: ['LLM APIs', 'Search', 'Automation'],
    },
    {
      title: 'Accessibility audits',
      text: 'WCAG 2.2 reviews and fixes for keyboard, screen reader and colour contrast issues, so everyone can use your site.',
      tags: ['WCAG 2.2', 'ARIA', 'Testing'],
    },
  ],

  prose: `
<h2>Web development services for UK businesses</h2>
<p>Most businesses don’t need more website. They need a better one: a site that loads instantly, explains clearly what you do, ranks for the searches your customers make and is easy for your team to update. That’s what my web development services are built around, for clients in London and right across the UK.</p>
<p>I don’t sell packages. Each project starts with what the site has to achieve and who it’s for. The technology follows from that. Sometimes it’s WordPress, sometimes it’s a static Astro site on Cloudflare Pages, and sometimes it’s a Vue web app with a custom backend.</p>
<h3>What bespoke web development means here</h3>
<ul>
<li>A design made for your brand and content, not a template with the logo swapped.</li>
<li>Hand-written, semantic HTML, CSS and JavaScript, with no heavy frameworks unless the project needs them.</li>
<li>A content editing experience shaped around how your team actually works.</li>
<li>Performance budgets set at the start, so speed is designed in rather than patched on.</li>
<li>Accessible markup that meets WCAG 2.2 AA.</li>
<li>Clean, documented code that another developer could pick up tomorrow.</li>
</ul>
<h3>Website development that ranks</h3>
<p>SEO website development starts long before launch. I plan the page structure around real search data, write clean markup with structured data, keep URLs tidy and map every redirect when replacing an old site. Combined with fast hosting and strong Core Web Vitals, it gives your content the best possible chance to rank.</p>
<h3>Custom web development, from sites to apps</h3>
<p>Not every project is a website. I also build customer portals, booking tools, internal dashboards and admin interfaces, usually with Vue.js on the front end and a Node.js or PHP API behind it. If you have a spreadsheet or a manual process that’s holding the business back, it can probably be turned into a simple web app.</p>
`,

  stats: [
    {
      big: '15+',
      text: 'Years of professional web development, from one-page sites to multisite networks and custom web apps.',
    },
    {
      big: 'Fast by default',
      small: true,
      text: 'Lightweight code, modern image formats, self-hosted fonts and edge hosting. Speed is part of the brief from the first call.',
    },
  ],

  process: {
    tag: 'h2',
    stepTag: 'h3',
    heading: 'How website development works',
    intro:
      'Every project moves through the same clear stages. You see the work at each one and sign it off before we move on.',
    steps: [
      {
        title: 'Discovery and scope',
        text: 'We talk through goals, audience, content and integrations. You get a written scope, a timeline and a fixed quote before any work starts.',
      },
      {
        title: 'Web design and prototyping',
        text: 'Layouts are designed mobile-first in Figma and tested with real content, so long headlines and awkward product names are caught early.',
      },
      {
        title: 'Front-end development',
        text: 'Pages are built with hand-written, semantic code, then checked across browsers and devices. Interactive parts only load JavaScript when they need it.',
        quote:
          '<strong>The fastest JavaScript is the JavaScript you never send.</strong> Most marketing pages need very little of it, which is why static-first tools like Astro make such a difference to speed.',
      },
      {
        title: 'Backend, CMS and integrations',
        text: 'Content editing, forms, payments, CRM and booking integrations are set up and tested, with an admin area your team can use without training manuals.',
      },
      {
        title: 'SEO and performance',
        text: 'Structured data, metadata, sitemaps and redirects are configured, and every template is tuned for Core Web Vitals before launch.',
      },
      {
        title: 'Launch and support',
        text: 'The site goes live through a staging environment with a controlled release. Afterwards I can keep it updated, secure and fast with ongoing support.',
      },
    ],
  },

  deliverables: {
    heading: 'What you get at launch',
    intro: 'When the site goes live, it’s yours. Every project includes:',
    items: [
      'A designed, built and published website',
      'Full source code in your own Git repository',
      'Responsive layouts tested on real devices',
      'An editing set-up shaped around your content',
      'Technical SEO, schema and sitemaps',
      'Redirects mapped from your old site',
      'Analytics and Search Console set up',
      'Core Web Vitals checked before launch',
      'Hosting, DNS and SSL configured',
      'Written documentation and a training session',
    ],
  },

  proseAfter: `
<h3>Technologies I work with</h3>
<ul class="tags">
<li>HTML5</li><li>CSS</li><li>JavaScript</li><li>TypeScript</li><li>Astro</li><li>Vue.js</li><li>Vite</li><li>Node.js</li><li>PHP</li><li>WordPress</li><li>WooCommerce</li><li>Headless CMS</li><li>REST APIs</li><li>MySQL</li><li>Cloudflare Pages</li><li>Cloudflare Workers</li><li>Stripe</li><li>Figma</li><li>Git</li>
</ul>
<h3>Web development in London and across the UK</h3>
<p>I’m based in London and happy to meet in person, but most projects run smoothly over video calls and a shared project board. I work with businesses all over the UK and Europe, and with agencies that need a reliable developer to build their designs. If you’re looking to hire a web developer who cares about the details, <a href="#contact">get in touch</a>.</p>
`,

  faq: {
    heading: 'Web development FAQs',
    items: [
      ['How much does website development cost?', 'It depends on scope. A small business website costs far less than an e-commerce shop or a custom web app. After a short call I’ll send a fixed quote broken down by stage, so you know exactly what you’re paying for before work starts. The first conversation is free.'],
      ['How long does it take to build a website?', 'A typical business website takes four to six weeks once the scope is agreed. Web apps and larger builds with integrations take longer. Content is often the biggest factor, so I’ll tell you early on what I need from you and when.'],
      ['Should my site use WordPress, Astro or something else?', 'If your team publishes often and wants a familiar editor, <a href="/wordpress-developer">WordPress</a> is usually the right choice. If speed, security and low running costs matter most, a static Astro site on Cloudflare Pages is hard to beat. I’ll recommend the simplest option that fits.'],
      ['Why hire a freelance web developer rather than an agency?', 'You work directly with the person building your site. That means quicker answers, fewer hand-offs and lower overheads. For larger projects I bring in trusted specialists, but you always have one point of contact.'],
      ['Will my new website be good for SEO?', 'Yes. Technical SEO is part of every build: semantic markup, structured data, fast load times, clean URLs and redirects from your old site. I can also set up Search Console and analytics so you can track progress.'],
      ['Can you fix my Core Web Vitals?', 'Usually, yes. I audit LCP, INP and CLS using real field data, then fix the causes, whether that’s heavy images, render-blocking scripts, layout shifts or slow hosting.'],
      ['Do I own the code and the website?', 'Yes, completely. You get the source code in your own repository, plus every login and hosting detail. There’s no lock-in.'],
      ['Do you only work with clients in London?', 'No. I’m based in London, but I work with businesses all over the UK and abroad. Most projects are run remotely without any problems.'],
    ],
  },

  zero: {
    heading: 'Brief to launch',
    lead: 'I work closely with every client to build websites that fit the business, not a template.',
    text: 'One developer from the first call to launch day means nothing gets lost in translation, and you always know who’s responsible.',
    button: 'Book a call',
    caption: 'Based in London and working with businesses across the UK and Europe.',
  },

  team: {
    heading: 'A developer who',
    highlight: 'loves the web.',
    button: 'How I work',
    href: '#process',
    tools: [
      { icon: 'astro', label: ['Astro'] },
      { icon: 'figma', label: ['Design', 'in Figma'] },
      { icon: 'vue', label: ['Vue.js'] },
      { icon: 'wordpress', label: ['WordPress'] },
      { icon: 'git', label: ['Version', 'control'] },
      { icon: 'cloudflare', label: ['Cloudflare', 'Pages'] },
    ],
    bubbles: [
      { from: 'Client', text: 'Could we add online booking?', when: 'yesterday' },
      { from: 'Dawit', text: 'New landing page is live.', when: 'today' },
      { from: 'Client', text: 'Checkout feels so much quicker.', when: 'two weeks ago' },
      { from: 'Dawit', text: 'All Core Web Vitals green.', when: 'two weeks ago' },
    ],
  },

  details: {
    heading: ['The details', 'make the difference'],
    text: 'Design and development aren’t separate jobs. The best sites come from thinking about how a page looks, how fast it loads and how easy it is to edit, all at once.',
    button: 'Start a project',
    bubbles: [
      { text: 'Let’s try a wider grid.', when: 'two weeks ago' },
      { text: 'Fonts now load locally.', when: 'yesterday' },
    ],
  },
};

// Content for the service landing pages.
// HTML strings are rendered as-is, so internal links and <strong> tags work.
// Heading levels are set per page so the keyword headings from the
// current WordPress pages are carried over exactly.

export const pages = {
  /* ------------------------------------------------------------------ */
  'wordpress-developer': {
    path: '/wordpress-developer',
    title: 'WordPress Developer in London | Freelance WordPress Web Developer',
    description:
      'Freelance WordPress developer in London with 15+ years of experience. Custom themes and plugins, fast, SEO-friendly sites and support after launch.',
    serviceName: 'WordPress development',
    hero: {
      h1: 'WordPress developer in London',
      cta: 'Hire a WordPress web developer',
      labels: ['Developer', 'Designer', 'Client'],
    },
    featured: {
      cardTitle: 'Fast, secure WordPress sites that are easy to manage',
      cardText:
        'I build every site from a blank theme, so there’s no template to fight and no page builder slowing things down. You get clean code, a tidy admin area and a site that loads quickly on a phone with one bar of signal.',
      tag: 'h2',
      heading: 'Freelance WordPress developer, based in London',
      text:
        'I’m Dawit, a freelance WordPress developer in London with more than fifteen years of building sites for small businesses, agencies and in-house teams. I plan, design and code each project myself, which means <strong>fewer hand-offs, quicker answers and a site that does exactly what you need</strong>.',
      button: 'Book a call',
    },
    prose: `
<h2>WordPress solutions</h2>
<p>Most people who contact me already know WordPress is the right platform. What they want is someone who will build it properly: a site that’s quick, secure, ranks well and doesn’t fall apart the first time a plugin updates. That’s the work I do, for London businesses and for clients right across the UK.</p>
<p>I don’t sell off-the-peg packages. Each project starts with what the site has to achieve, who it’s for and how your team will look after it once it’s live. The technical decisions follow from that, not the other way round.</p>
<h3>WordPress websites I build</h3>
<ul>
<li><strong>Brochure websites</strong> that explain what you do and turn visitors into enquiries.</li>
<li><strong>E-commerce websites</strong> on WooCommerce, from small catalogues to thousands of products.</li>
<li><strong>Event management</strong> sites with listings, tickets and registrations.</li>
<li><strong>Travel websites</strong> with booking and itinerary features.</li>
<li><strong>Multisite networks</strong> run from a single WordPress installation.</li>
<li><strong>Single page apps</strong> and <strong>headless WordPress</strong> with a Vue.js front end.</li>
<li><strong>Membership websites</strong> and <strong>learning management systems (LMS)</strong>.</li>
<li><strong>Booking and appointment systems</strong> tied into your calendar.</li>
<li><strong>Community and forum platforms</strong>.</li>
<li><strong>Website redesigns and replatforming</strong> from Wix, Squarespace or older WordPress builds.</li>
</ul>
<p class="callout">If you’re after one of the above, or something that doesn’t fit neatly on the list, <a href="/contact">get in touch</a>.</p>
<h3>What custom WordPress development means here</h3>
<p>“Custom” gets used loosely. When I say it, I mean:</p>
<ul>
<li>A theme written for your site, not a bought theme with the logo swapped.</li>
<li>Editing through the Gutenberg block editor, with blocks designed around your content.</li>
<li>Advanced Custom Fields (ACF) where structured content makes life easier.</li>
<li>Custom plugins only when an off-the-shelf one would add weight or risk.</li>
<li>Custom post types for case studies, team members, events and the like.</li>
<li>Hand-written HTML, CSS and JavaScript without heavy frameworks.</li>
<li>Code that another developer could pick up and understand.</li>
</ul>
<p>I stay close to WordPress core and its coding standards. It keeps the site easy to update, cheaper to maintain and far less likely to break when a new version of WordPress comes out. Not sure WordPress is right for you? See my wider <a href="/web-design-london">web design</a> service.</p>
<h3>New builds, redesigns and migrations</h3>
<p>Some clients come to me with nothing but a domain name. Others have a WordPress site that has grown slow and fragile after years of plugins, or they’re moving from another platform entirely. Before suggesting anything, I look at what you have, what’s worth keeping and where your traffic comes from, so your rankings don’t drop when the new site goes live.</p>
<h3>Who I work with</h3>
<p>Owner-run businesses that need a site they can update without ringing a developer every week. Marketing teams that want landing pages they can build themselves. Agencies and designers in London who need a dependable WordPress developer to turn their Figma files into working themes, under their own brand if they prefer.</p>
`,
    stats: [
      {
        big: '15+',
        text: 'More than fifteen years of web development, most of it on WordPress, from one-page sites to multisite networks. Long enough to know which shortcuts come back to bite you, and to avoid them from day one.',
      },
      {
        big: 'No page builders',
        small: true,
        text: 'No Elementor, no Divi, no bloated themes. Lightweight code, fewer plugins and an editing experience made for the way your team actually works.',
      },
    ],
    process: {
      tag: 'h2',
      stepTag: 'h3',
      heading: 'WordPress development services',
      intro:
        'Every project moves through the same stages. You see the work at each one and sign it off before we move on, so nothing turns up at the end that you weren’t expecting.',
      steps: [
        {
          title: 'WordPress consultation and strategy',
          text: 'We start with goals, audience and the technical side: content structure, user roles, integrations, SEO and performance targets. You come away with a clear scope, a timeline and a fixed quote.',
        },
        {
          title: 'WordPress design and prototyping',
          text: 'I build layouts from your wireframes or design files, or design them from scratch. Everything is mobile-first and tested against real content rather than placeholder text, so awkward headlines and long product names get spotted early.',
        },
        {
          title: 'Custom WordPress development',
          text: 'Lightweight, hand-written HTML, CSS and JavaScript. No heavy frameworks and no page builders. Pages are built for small screens first and scaled up with care, so the desktop version is just as considered.',
        },
        {
          title: 'WordPress backend development',
          text: 'The part most developers rush. I set up custom fields, flexible content blocks and a simple admin layout so your team can add pages, swap images and publish news without breaking the design.',
          quote:
            '<strong>Gutenberg is WordPress’s built-in block editor.</strong> Each paragraph, image or button is a block you can move, reuse and restyle, so editing feels more like arranging a page than filling in a form.',
        },
        {
          title: 'WordPress SEO and performance optimisation',
          text: 'Technical SEO is built in, not bolted on: clean semantic markup, schema, sensible URLs, strong Core Web Vitals and accessibility best practice. Images are compressed, scripts deferred and caching configured before launch.',
        },
        {
          title: 'Testing and quality assurance',
          text: 'Every template is checked across browsers and devices. I test forms and interactions, run accessibility checks and benchmark performance. Then you get time on a staging site to try everything yourself.',
        },
        {
          title: 'Deployment and ongoing support',
          text: 'Launches go through a staging environment with a controlled release and redirects mapped from the old site. Afterwards I can keep things running with updates, security monitoring, backups and performance work through my <a href="/wordpress-support-services">WordPress support services</a>.',
        },
        {
          title: 'Additional WordPress services',
          text: 'Site migrations, WooCommerce stores, custom plugins, API integrations with CRMs and booking tools, accessibility fixes and performance audits for existing sites. <a href="/contact">Get in touch</a> if you need something specific.',
        },
      ],
    },
    deliverables: {
      heading: 'What you get at handover',
      intro: 'When the site goes live, it’s yours. Handover includes:',
      items: [
        'A designed, built and published WordPress website',
        'A custom theme, with its source code',
        'Gutenberg blocks made for your content',
        'Responsive layouts tested on real devices',
        'A configured admin area with clear content types',
        'Content migrated from your old site',
        'Redirects mapped to protect your rankings',
        'Analytics, Search Console and SEO basics set up',
        'Forms and any agreed third-party integrations',
        'A training session for your team',
        'Written documentation',
        'A post-launch warranty period for bug fixes',
      ],
    },
    proseAfter: `
<h2>WordPress expertise</h2>
<p>Fifteen years of web development covers a lot of ground. These are the areas clients most often hire me for:</p>
<ul>
<li>Custom theme and plugin development</li>
<li>Gutenberg and Advanced Custom Fields (ACF)</li>
<li>Custom post types and membership systems</li>
<li>WooCommerce development</li>
<li>Headless WordPress and the REST API</li>
<li>Security hardening and maintenance</li>
<li>Speed optimisation and Core Web Vitals</li>
<li>Minimal plugins and clean code</li>
<li>Technical SEO</li>
<li>Integrations with marketing, CRM and payment tools</li>
<li>Responsive and accessible design</li>
</ul>
<h3>Web development skills</h3>
<ul class="tags">
<li>HTML5</li><li>CSS3</li><li>SASS/SCSS</li><li>Tailwind CSS</li><li>JavaScript (ES6+)</li><li>Vue.js</li><li>Node.js</li><li>PHP</li><li>WordPress REST API</li><li>MySQL</li><li>Figma</li><li>Photoshop</li><li>Git</li><li>Vite</li><li>CDN and caching</li><li>Core Web Vitals</li><li>HTML email</li><li>Stripe</li><li>CRM integrations</li><li>Hosting and DNS</li><li>SSL</li><li>Staging environments</li><li>Security hardening</li><li>Backups</li>
</ul>
<h3>Security and continuity</h3>
<p>A website isn’t finished on launch day. WordPress needs regular updates, reliable backups and someone keeping an eye out for problems. I offer ongoing <a href="/wordpress-support-services">WordPress support</a> for sites I’ve built and for sites built by others, so you have one person to call when something needs doing.</p>
`,
    faq: {
      heading: 'WordPress developer FAQs',
      items: [
        ['How much does a WordPress developer in London cost?', 'It depends on scope. A small brochure site costs far less than a WooCommerce store with custom integrations. After a short call I’ll send a fixed quote broken down by stage, so you know exactly what you’re paying for before any work starts. As a guide, a brochure site costs £2,500 - £4,500, a custom build £4,500 - £8,000 and a WooCommerce shop £4,500 - £12,000. See <a href="#pricing">guide prices</a>. The first conversation is free.'],
        ['How long does it take to build a WordPress website?', 'A straightforward business site usually takes four to six weeks once the scope is agreed. Larger builds with custom functionality, e-commerce or migrations take longer. Content is often the biggest factor, so I’ll tell you early on what I need from you and when.'],
        ['Do you use Elementor, Divi or other page builders?', 'No. Page builders add a lot of code to every page, which slows sites down and makes them harder to maintain. I build with the Gutenberg block editor and custom blocks, which gives your team flexible editing without the extra weight.'],
        ['Will I be able to update the site myself?', 'Yes. The admin area is set up around your content, with clear labels and only the options you need. You’ll get a training session and written notes, and most clients are publishing pages on their own within a day.'],
        ['Can you redesign my existing WordPress site?', 'Yes. I review the current site first: what’s working, what’s slowing it down and which pages bring in traffic. Sometimes a careful rebuild of the theme is enough. Other times it makes sense to start fresh while keeping your content and URLs.'],
        ['Can you move my site to WordPress from another platform?', 'I regularly migrate sites from Wix, Squarespace, Joomla and older custom systems. Content is moved across, URLs are mapped with 301 redirects and metadata comes with it, so search engines understand what has changed.'],
        ['Do you work with agencies and designers?', 'A good share of my work is white-label development for London agencies and freelance designers. I build from your Figma or XD files, fit in with your processes and stay in the background if you’d rather I did.'],
        ['Is WordPress secure?', 'WordPress core is well maintained and secure. Most problems come from outdated plugins, weak passwords and cheap hosting. I keep plugin counts low, harden the install, set up backups and can handle updates for you after launch.'],
        ['Do I own the code and the website?', 'Yes, completely. You get the theme, any custom plugins, admin access and hosting details. There’s no lock-in, and the code is written so another developer could take it over if you ever needed them to.'],
        ['Do you only work with clients in London?', 'No. I’m based in London and happy to meet in person, but I work with businesses all over the UK and abroad. Most projects run smoothly over video calls, email and a shared project board.'],
      ],
    },
    dark: {
      tag: 'h2',
      heading: 'Hire a WordPress developer you can trust',
      text: 'If you need a fast, secure WordPress site and a developer who still picks up the phone after launch, let’s talk. I work with businesses, agencies and designers who care about getting the details right.',
      button: 'Get in touch',
    },
  },

  /* ------------------------------------------------------------------ */
  'wordpress-support-services': {
    path: '/wordpress-support-services',
    title: 'WordPress Support Services UK | WordPress Help, Fixes & Maintenance',
    description:
      'WordPress support and maintenance for UK businesses from a London-based developer. Updates, security, backups, speed fixes and urgent help when your site breaks.',
    serviceName: 'WordPress support and maintenance',
    hero: {
      h1: 'WordPress Support Services',
      cta: 'Get WordPress help',
      labels: ['Support', 'Developer', 'Client'],
    },
    featured: {
      cardTitle: 'Your site kept updated, online and fast',
      cardText:
        'Plugins need updating, backups need checking and things break at the worst possible moment. I take care of all of it, so your website keeps working while you get on with running the business.',
      tag: 'h2',
      heading: 'WordPress support',
      text:
        'Ongoing WordPress support and maintenance for businesses in London and across the UK. Whether I built your site or someone else did, <strong>you get one experienced developer who knows your site and fixes problems properly</strong>, not a ticket number. Need a new site instead? See <a href="/wordpress-developer">WordPress development</a>.',
      button: 'Book a call',
    },
    prose: `
<h2>WordPress support for UK businesses</h2>
<p>A WordPress site is a bit like a car. It’ll run for a while without attention, but skip the servicing for long enough and something expensive goes wrong. Usually it’s a plugin conflict after an update, a hack through an outdated extension or a host that quietly stopped taking backups months ago.</p>
<p>My support plans are there to stop that happening. I look after the technical side every month, keep an eye on security and speed, and I’m on hand when you need changes made or something fixed in a hurry. It’s the kind of WordPress help most small businesses need but rarely have in-house.</p>
<h3>Problems I can help with</h3>
<ul>
<li>White screens, critical errors and sites that won’t load.</li>
<li>Hacked or malware-infected WordPress sites.</li>
<li>Plugin and theme conflicts after updates.</li>
<li>Slow pages and poor Core Web Vitals scores.</li>
<li>Broken contact forms and emails that never arrive.</li>
<li>WooCommerce checkout and payment problems.</li>
<li>Hosting moves, domain and DNS issues, SSL errors.</li>
<li>Layout bugs and content changes you can’t make yourself.</li>
</ul>
<h3>Urgent WordPress help</h3>
<p>If your site is down right now, email me the address and a short description of what happened. Support clients go to the front of the queue, but I also take on one-off emergency fixes for new clients when I have capacity. The first job is always to get the site back online. The second is working out why it went down, so it doesn’t happen again.</p>
<h3>What a monthly plan looks like</h3>
<p>At the start of each month I take a backup, update WordPress core, plugins and themes on a staging copy, check the important pages and forms, then push the changes live. Security scans and uptime checks run in the background all month. When you need something changed, you email me and it gets done. At the end of the month you get a short report, so you can see exactly what your plan has paid for.</p>
<h3>Who it’s for</h3>
<p>Small and medium-sized businesses without an in-house developer. Agencies that would rather hand maintenance to someone they trust. Site owners whose original developer has moved on and who need a WordPress expert to take over an existing build without starting from scratch.</p>
`,
    stats: [
      {
        big: '1 developer',
        small: true,
        text: 'The same person looks after your site every month. No call centre, and no explaining the same problem three times to three different people.',
      },
      {
        big: 'No lock-in',
        small: true,
        text: 'Monthly plans you can cancel with notice. You keep full ownership of your site, your hosting and every login the whole time.',
      },
    ],
    process: {
      tag: 'h2',
      stepTag: 'h3',
      heading: 'Website maintenance services',
      intro:
        'Every support plan covers the essentials below. Larger plans add more development time each month for changes, new pages and improvements.',
      steps: [
        { title: 'Hosting management', text: 'Hosting set-up and moves (including Cloudflare and AWS), domain and email configuration, server upkeep and migrations to better hosting when your current provider is holding you back. I’ll recommend UK hosting that suits your traffic and budget.' },
        { title: 'Website security', text: 'Malware scanning, firewall set-up, login protection, security audits and SSL so data travels encrypted. If something does get through, clean-up is covered by your plan, and I’ll explain what happened in plain English.' },
        { title: 'Speed optimisation', text: 'Faster load times through image compression, script tuning, caching and CDN configuration. I check Core Web Vitals regularly, because a slow site loses both visitors and rankings, and Google measures speed on real phones.' },
        { title: 'WordPress updates', text: 'Core, plugin and theme updates applied to a staging copy first, then pushed live once I’ve checked nothing has broken. Theme customisations are protected so updates never overwrite them, and anything that can’t be updated safely is flagged with a recommended fix.' },
        { title: 'Site backup', text: 'Automated daily backups stored off-site, separate from your host. Backups are kept for weeks, not days, so if the worst happens, or a problem goes unnoticed for a while, your site can be restored quickly with minimal downtime.' },
        { title: 'Content updates', text: 'Adding, editing and removing content, including text, images, PDFs and new pages. Email me the changes and they’re done, usually within a working day.' },
        { title: 'Uptime monitoring', text: 'Your site is checked every few minutes around the clock. If it goes down, I get an alert straight away and usually know about it before you do.' },
        { title: 'Monthly reports', text: 'A short, plain-English report each month covering updates applied, backups taken, security scans, uptime and anything I think needs your attention.' },
      ],
    },
    deliverables: {
      heading: 'What’s included in a support plan',
      intro: 'Plans are tailored to your site, but every one includes:',
      items: [
        'Monthly core, plugin and theme updates',
        'Staging tests before updates go live',
        'Daily off-site backups',
        'Malware scanning and firewall',
        'Uptime monitoring with alerts',
        'Speed and Core Web Vitals checks',
        'Hacked site clean-up',
        'Development time for content changes and fixes',
        'Hosting, DNS and SSL management',
        'Priority response for urgent problems',
        'A monthly report',
        'Direct email access to your developer',
      ],
    },
    proseAfter: `
<h3>One-off fixes or ongoing care</h3>
<p>You don’t need a contract to get help. I’m happy to fix a single problem, speed up a slow site or run a security audit as a one-off job at an agreed price. Many clients who come for a quick fix stay on a monthly plan, simply because it works out cheaper than paying for emergencies.</p>
<h3>Taking over a site someone else built</h3>
<p>Plenty of my support clients find me after their original developer disappeared. Before taking on a site I run a health check covering plugin and theme versions, hosting, security, backups and speed. You get a short list of what needs fixing first, and then we agree a plan and a monthly price.</p>
<h3>Support from a developer, not a helpdesk</h3>
<p>Because I build WordPress sites as well as maintain them, problems get fixed at the source rather than patched over. If a plugin keeps causing trouble, I’ll suggest replacing it or writing something lighter. If your theme is the reason pages are slow, I’ll tell you, and explain what it would take to put right.</p>
`,
    faq: {
      heading: 'WordPress support FAQs',
      items: [
        ['How much do your WordPress support plans cost?', 'Plans are priced monthly, based on the size of the site and how much development time you need. A simple brochure site costs less to look after than a busy WooCommerce shop. Plans run from £60 to £250 a month, with one-off fixes from £95. See <a href="#pricing">plan prices</a>, or get in touch and I’ll recommend the right level after a quick look at your site.'],
        ['Can you fix my website today?', 'If your site is down or hacked, contact me straight away. Support clients get priority, and I take on emergency work for new clients whenever I can. I’ll always tell you honestly how quickly I can start.'],
        ['Do you support sites you didn’t build?', 'Yes. Most of my support clients came to me with an existing site. I do a health check first so we both know what we’re dealing with before agreeing anything. If the site needs urgent work, I’ll tell you what it is and what it costs before starting.'],
        ['What happens if my site gets hacked?', 'I take the site offline if needed, remove the malware, close the hole it came through and change every credential. Where it’s quicker, I restore from a clean backup. Then I harden the site to stop it happening again.'],
        ['Will updates break my site?', 'Not if they’re done carefully. I test updates on a staging copy before they touch your live site, and a fresh backup is always taken first, so any problem can be rolled back in minutes.'],
        ['Do you offer WooCommerce support?', 'Yes. Shops need extra care because a broken checkout costs money every hour it’s down. I look after WooCommerce updates, payment gateways, shipping rules and performance. For bigger changes, see WooCommerce development.'],
        ['Do I need to sign a long contract?', 'No. Support plans run month to month and you can cancel with notice. You keep your site, hosting and logins whatever you decide, and if you ever move on I’ll hand everything over cleanly.'],
        ['Do you only support London businesses?', 'I’m based in London, but I support WordPress sites for clients all over the UK, from Surrey and Kent to Wales and the north. Everything is handled remotely, so where you are doesn’t matter.'],
        ['Can you move my site to better hosting?', 'Yes. Poor hosting is behind a lot of slow, unreliable sites. I’ll move your site, email and domain settings without downtime and configure everything properly on the new server.'],
        ['How do I ask for changes?', 'Just email me with what you need. There’s no portal to log into and no form to fill in. I’ll confirm, make the change and let you know when it’s live.'],
      ],
    },
    dark: {
      tag: 'h2',
      heading: 'Hire me for WordPress support',
      text: 'Get an experienced WordPress developer looking after your site every month. Fewer surprises, faster pages and someone to call when you need help.',
      button: 'Get WordPress help',
    },
  },

  /* ------------------------------------------------------------------ */
  'web-design-london': {
    path: '/web-design-london',
    title: 'Web Design London | Freelance Web Designer for Small Businesses',
    description:
      'Freelance web designer in London. Bespoke, fast websites designed around your customers and built on the right platform, from WordPress to Shopify. Fixed quotes.',
    serviceName: 'Web design',
    hero: {
      h1: 'Web design in London',
      cta: 'Start your website',
      labels: ['Designer', 'Developer', 'Client'],
    },
    featured: {
      cardTitle: 'Websites designed to win work, not just to look good',
      cardText:
        'A good-looking site that nobody contacts you through is an expensive brochure. I design every page around what your visitors need to know and what you want them to do next.',
      tag: 'h2',
      heading: 'A freelance web designer who also builds the site',
      text:
        'I’m Dawit, a freelance web designer in London. I design and build websites for small businesses, start-ups and charities, and <strong>I write the code myself</strong>, so the site you approve in the design is the site that goes live. No agency layers, no hand-offs, and one person who knows your project inside out.',
      button: 'Book a call',
    },
    prose: `
<h2>Bespoke web design for London businesses</h2>
<p>Most people looking for a web designer aren’t really after a website. They want more enquiries, more bookings, fewer phone calls asking the same questions, or simply a site they’re not embarrassed to send people to. Good web design starts there, with the job the site has to do, and works back to the pages, words and pictures that will do it.</p>
<p>I work with businesses across London, from sole traders and consultancies to shops, clinics and growing teams. Every site is designed from scratch for the business it belongs to. No templates, no recycled layouts and nothing that looks like a competitor’s site with a different logo.</p>
<h3>What’s included in a web design project</h3>
<ul>
<li>A discovery session on your business, customers and competitors.</li>
<li>A sitemap and page plan built around what people actually search for.</li>
<li>Help shaping your copy, or close work with your copywriter.</li>
<li>Wireframes for the key pages before any visual design.</li>
<li>Bespoke visual design for mobile and desktop.</li>
<li>Development on the platform that suits you best.</li>
<li>On-page SEO, analytics and accessibility checks built in.</li>
<li>Training so you can update the site yourself.</li>
</ul>
<h3>The right platform for the job</h3>
<p>I don’t push one platform on everyone. Most business sites I build run on <a href="/wordpress-developer">WordPress</a>, because it’s flexible and easy for your team to edit. Shops that want an all-in-one system may be better on Shopify, while WooCommerce suits retailers who want full control of their store. For small marketing sites that rarely change, a static site built with a modern framework can be faster and cheaper to run. You’ll get a straight recommendation, with the reasons behind it, before we start.</p>
<h3>Website redesigns</h3>
<p>If you already have a website that’s slow, dated or not bringing in work, a redesign often makes more sense than starting from nothing. I look at your analytics and search data first, so we know which pages earn their keep. Those pages and their URLs are protected while everything around them gets rethought. The aim is a better site without losing the search traffic you’ve already built up.</p>
<h3>Who I work with</h3>
<p>Small businesses that need a professional site without paying agency prices. Professional services firms whose website no longer reflects the quality of their work. Start-ups that need a credible launch site quickly. Charities and membership organisations that need something their own staff can keep up to date.</p>
`,
    stats: [
      {
        big: 'Design + build',
        small: true,
        text: 'The same person designs and develops your site, so nothing gets lost between the mock-up and the finished pages, and decisions get made quickly.',
      },
      {
        big: 'Fixed quotes',
        small: true,
        text: 'You get a fixed price broken down by stage before any work starts. No hourly meter running in the background and no surprise invoices.',
      },
    ],
    process: {
      tag: 'h2',
      stepTag: 'h3',
      heading: 'How I design a website',
      intro:
        'Every project follows the same clear stages. You see the work at each one and approve it before we move on, so the finished site is never a surprise.',
      steps: [
        { title: 'Discovery', text: 'We talk about your business, your customers and what the website needs to achieve. I look at your competitors and at sites you like, and we agree how success will be measured.' },
        { title: 'Structure and content plan', text: 'I map out the pages, what goes on each one and how visitors move between them. Keyword research shapes this stage, so the site is built to be found rather than optimised as an afterthought.' },
        { title: 'Wireframes', text: 'Simple layouts for the key pages that focus on content and hierarchy. They’re quick to change, which makes this the cheapest stage at which to get things right.' },
        {
          title: 'Visual design',
          text: 'Full designs for phone and desktop in Figma, using your brand or a refreshed version of it. You get a clickable prototype to try on your own phone before anything is built.',
          quote:
            '<strong>Most of your visitors will see the mobile version first.</strong> That’s why every layout starts at the small screen and is then scaled up, rather than squeezing a desktop design down to fit.',
        },
        { title: 'Development', text: 'I build the approved design on the chosen platform with lightweight code, so pages load quickly and pass Core Web Vitals.' },
        { title: 'Content and SEO', text: 'Content goes in, images are compressed, page titles and descriptions are written, and schema markup is added so search engines understand what you do and where.' },
        { title: 'Testing', text: 'Every page is checked on real devices and browsers. Forms are tested, accessibility is checked against WCAG 2.2 AA and loading speed is measured before launch.' },
        { title: 'Launch and aftercare', text: 'The site goes live with redirects from any old pages, analytics and Search Console set up, and a training session for your team. Ongoing <a href="/wordpress-support-services">support</a> is available if you want it.' },
      ],
    },
    deliverables: {
      heading: 'What you get',
      intro: 'At the end of the project you’ll have:',
      items: [
        'A bespoke website designed for your business',
        'Mobile and desktop designs in Figma',
        'A simple brand style guide for the web',
        'A fast, responsive build on the right platform',
        'An admin area you can update yourself',
        'On-page SEO and schema markup',
        'Analytics and Search Console set up',
        'Accessibility checks to WCAG 2.2 AA',
        'Redirects from your old site',
        'Contact forms and key integrations',
        'A training session and written guide',
        'Full ownership of the design, code and content',
      ],
    },
    proseAfter: `
<h3>Design that turns visitors into enquiries</h3>
<p>Pretty isn’t the point. Clear headlines, an obvious next step, proof that you’re good at what you do and forms that don’t ask for a life story make far more difference to results than any colour choice. I design with those details in mind on every page, and I’m happy to explain why each one is there.</p>
<h3>Built to be found</h3>
<p>Web design and SEO are decided together. Page structure, headings, loading speed and the way pages link to each other all affect where you appear in Google, and increasingly in AI search tools too. I build those foundations into the design, so the site gets the best possible start instead of needing fixes after launch.</p>
<h3>Why a freelancer rather than an agency</h3>
<p>Agencies do great work, but on a small or medium project you often pay for account managers, meetings and hand-offs between teams. With a freelance web designer you speak directly to the person doing the work. Answers come quicker, changes cost less, and the person who designed your site is still around to help long after launch.</p>
`,
    faq: {
      heading: 'Web design FAQs',
      items: [
        ['How much does web design in London cost?', 'It depends on the number of pages, how much bespoke design is involved and what the site needs to do. A small business site costs far less than a large site with a shop or booking system. After a short call I’ll send a fixed quote broken down by stage. As a guide, small business websites cost £1,800 - £6,000. See <a href="#pricing">guide prices</a>. The first conversation is free.'],
        ['How long does it take to design and build a website?', 'Most small business websites take six to eight weeks from the start of design to launch. Larger sites take longer. The quickest projects are always the ones where content and feedback arrive on time, so you’ll get a clear schedule at the start.'],
        ['Do you write the content for the website?', 'I can help shape your copy and I write the page titles and descriptions for SEO. On larger sites I work alongside a copywriter, or can recommend one I trust. Good words make a bigger difference than most people expect.'],
        ['Which platform will my website be built on?', 'Usually WordPress, because it’s flexible and easy to edit. Shopify or WooCommerce suit online shops, and a static site can be a good choice for small, fast marketing sites. I’ll recommend the best fit for your budget and for how you plan to manage the site.'],
        ['Can I update the website myself?', 'Yes. Every site comes with an admin area set up around your content, plus a training session. Most clients are editing pages confidently on their own within a day.'],
        ['Will my website work properly on mobile?', 'Every layout is designed mobile-first and tested on real phones and tablets. Buttons, menus and forms are sized for thumbs, not mouse pointers.'],
        ['Do you offer website redesigns?', 'Yes, and they’re a big part of my work. I review your current site and search data first, then keep what’s working while redesigning the rest, with redirects in place so you don’t lose rankings.'],
        ['Is SEO included in your web design?', 'On-page SEO is included in every project: page structure, headings, titles and descriptions, schema markup, fast loading and an XML sitemap. Ongoing SEO work, such as content and link building, is a separate service.'],
        ['Do I own my website when it’s finished?', 'Yes, completely. You own the design, the code, the content and the domain. There’s no lock-in, and you’ll have every login.'],
        ['Do you only work with London businesses?', 'I’m a web designer based in London and happy to meet in person, but I work with businesses all over the UK. Most projects run smoothly over video calls and email.'],
      ],
    },
    dark: {
      tag: 'h2',
      heading: 'Ready for a website you’re proud of?',
      text: 'Tell me about your business and what you want your website to do. I’ll come back with honest advice, a few ideas and a fixed quote.',
      button: 'Start your website',
    },
  },

};

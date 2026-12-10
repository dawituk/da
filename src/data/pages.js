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
<h5>If you’re after one of the above, or something that doesn’t fit neatly on the list, <a href="#contact">get in touch</a>.</h5>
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
<p>I stay close to WordPress core and its coding standards. It keeps the site easy to update, cheaper to maintain and far less likely to break when a new version of WordPress comes out.</p>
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
          text: 'Site migrations, WooCommerce stores, custom plugins, API integrations with CRMs and booking tools, accessibility fixes and performance audits for existing sites. <a href="#contact">Get in touch</a> if you need something specific.',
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
        ['How much does a WordPress developer in London cost?', 'It depends on scope. A small brochure site costs far less than a WooCommerce store with custom integrations. After a short call I’ll send a fixed quote broken down by stage, so you know exactly what you’re paying for before any work starts. The first conversation is free.'],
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
      stepTag: 'h4',
      heading: 'Website maintenance services',
      intro:
        'Every support plan covers the essentials below. Larger plans add more development time each month for changes, new pages and improvements.',
      steps: [
        { title: 'Hosting management', text: 'Hosting set-up and moves, domain and email configuration, server upkeep and migrations to better hosting when your current provider is holding you back. I’ll recommend UK hosting that suits your traffic and budget.' },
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
        ['How much do your WordPress support plans cost?', 'Plans are priced monthly, based on the size of the site and how much development time you need. A simple brochure site costs less to look after than a busy WooCommerce shop. Get in touch and I’ll recommend the right level after a quick look at your site.'],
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

};

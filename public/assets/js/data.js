/**
 * Axis Web Agency — editable content.
 *
 * - AXIS_SERVICES: the three service pages (also used for the home page rows).
 * - AXIS_PROJECTS: portfolio entries and their case studies. To add a project,
 *   copy an existing object, give it a unique `slug`, set `cover` to a local
 *   image (e.g. "/assets/img/work/my-project.jpg") and `liveUrl` to the live
 *   address. Set `featured: false` to keep one off the home page.
 * - AXIS_WHY / AXIS_PROCESS: supporting content for the home and about pages.
 *
 * The four projects below are real, live projects with captured screenshots.
 * The `placeholder: true` path is still supported in the UI if you ever need
 * to mock up a future case study before the real work is ready.
 */
window.AXIS_SERVICES = [
  {
    id: 'websites',
    axis: 'X',
    axisMeaning: 'Reach',
    name: 'Website development',
    navLabel: 'Websites',
    cta: 'Discuss your website',
    short:
      'Fast, clear, well-structured websites that make the right first impression and turn visitors into enquiries.',
    tags: ['Business sites', 'E-commerce', 'Landing pages', 'CMS'],
    what: [
      'A website is often the first real conversation someone has with your business. We design and build sites that load quickly, explain what you do without waffle, and make the next step obvious on any screen.',
      'Whether you need a single landing page, a full company site or an online store, we start from your goals and your customers, then choose the simplest technology that does the job properly.',
    ],
    who: [
      'New businesses that need a credible presence from day one.',
      'Established companies whose current site feels slow, dated or hard to update.',
      'Founders, freelancers and professionals who want a portfolio that wins better work.',
      'Shops and service businesses that want to sell or take bookings online.',
    ],
    problems: [
      'Visitors cannot tell what you offer or what to do next.',
      'The site looks broken or cramped on phones.',
      'Updating text or images needs a developer every time.',
      'Pages load slowly, so people leave before they see them.',
      'Enquiries arrive by scattered emails and messages with no clear record.',
    ],
    solutions: [
      'Business websites',
      'Landing pages',
      'Portfolio websites',
      'Personal and professional websites',
      'E-commerce websites',
      'Corporate websites',
      'Blog and content websites',
      'Custom web platforms',
    ],
    receiveLabel: 'What you receive',
    receiveNote:
      'Typical inclusions for a website project. The exact list is agreed in your proposal before work starts — not every feature is part of every project.',
    receive: [
      'Custom design and development shaped around your brand and content.',
      'Responsive layouts for mobile, tablet and desktop.',
      'A clear page structure and navigation plan.',
      'Contact form and lead capture wired to your inbox or CRM.',
      'Basic technical SEO: page titles, descriptions, sitemap and clean markup.',
      'Speed and performance checks before launch.',
      'Analytics setup so you can see what visitors actually do.',
      'Domain, hosting and SSL/HTTPS deployment and configuration.',
      'A walkthrough at handover so you know how to look after it.',
    ],
    optional: [
      'Content management system (CMS) so you can edit pages yourself.',
      'E-commerce with product catalogues, cart and payment integration.',
      'Copywriting and content support.',
      'Additional pages, landing pages or language versions.',
      'Booking or reservation features.',
      'Advanced SEO and performance tuning.',
      'Ongoing maintenance and support plan.',
    ],
    recurringNote:
      'Plan for these ongoing costs: domain renewal, web hosting, any premium themes, plugins or licences, payment processing fees on transactions, and an optional care plan. We list the ones your project needs in your proposal, with who pays for what.',
  },
  {
    id: 'applications',
    axis: 'Y',
    axisMeaning: 'Depth',
    name: 'Application development',
    navLabel: 'Applications',
    cta: 'Discuss your application',
    short:
      'Custom web and mobile applications that solve a specific business problem — built around how your team and customers actually work.',
    tags: ['Web apps', 'SaaS', 'Portals', 'Dashboards'],
    what: [
      'When off-the-shelf software does not fit, we design and build custom applications: customer portals, admin dashboards, booking systems, internal tools and full SaaS products.',
      'We handle the whole build — planning, interface design, front-end, back-end, database and deployment — and explain the trade-offs in plain language so you can make confident decisions.',
    ],
    who: [
      'Businesses relying on spreadsheets, paper or disconnected tools to run a core process.',
      'Startups and founders who need a first working version of a digital product.',
      'Companies that need a customer portal, partner area or internal dashboard.',
      'Teams that want to replace a clumsy workflow with something built for them.',
    ],
    problems: [
      'Important work happens across spreadsheets, email and WhatsApp threads.',
      'Customers have to call or email for information they could get themselves.',
      'Staff repeat the same manual steps every day, and mistakes creep in.',
      'Existing software is either too generic or too expensive to adapt.',
      'Data lives in separate places and nobody has a reliable overview.',
    ],
    solutions: [
      'Web applications',
      'Mobile applications',
      'SaaS platforms',
      'Customer portals',
      'Admin dashboards',
      'Business management applications',
      'Custom internal tools',
      'Booking and reservation systems',
    ],
    receiveLabel: 'What you receive',
    receiveNote:
      'Applications are scoped around your project’s functionality, complexity and requirements. The proposal sets out exactly what is built now, what is prepared for later, and what it costs.',
    receive: [
      'Project planning and requirements analysis.',
      'UI/UX design for the screens your users need.',
      'Front-end development (what your users see and interact with).',
      'Back-end development (the rules, logic and processes behind it).',
      'Database architecture and setup.',
      'User registration, login and role-based access where needed.',
      'Admin panels and dashboards.',
      'API development and third-party service integrations.',
      'Payment gateway integration where relevant.',
      'Testing, deployment and launch.',
      'Documentation and a handover walkthrough.',
    ],
    optional: [
      'Ongoing maintenance and feature updates after launch.',
      'Mobile app packaging or a dedicated mobile build.',
      'Advanced reporting, exports and analytics.',
      'Integrations with your existing CRM, ERP or accounting tools.',
      'Multi-language or multi-currency support.',
      'Phased roadmap: launch a focused first version, then expand.',
    ],
    recurringNote:
      'Applications usually carry ongoing costs: hosting, managed databases, third-party APIs and licence fees, app store accounts for mobile apps, and payment processing fees. After launch, updates and new features are scoped as separate work.',
  },
  {
    id: 'automation',
    axis: 'Z',
    axisMeaning: 'Flow',
    name: 'Business automation',
    navLabel: 'Automation',
    cta: 'Discuss your workflow',
    short:
      'Practical automation and AI-assisted workflows that remove repetitive admin, speed up response times and keep your systems in sync.',
    tags: ['Workflow automation', 'AI assistants', 'Integrations', 'CRM'],
    what: [
      'Most businesses lose hours every week to work a computer could do: copying data between tools, chasing leads, sending the same updates, moving forms into spreadsheets. We identify those tasks and connect your tools so they happen automatically.',
      'Automation is not about replacing people. It gives your team back time for the work that needs judgement, and makes sure nothing falls through the cracks.',
    ],
    who: [
      'Teams drowning in repetitive admin, data entry or follow-ups.',
      'Sales and marketing teams that lose leads to slow responses.',
      'Customer support teams answering the same questions all day.',
      'Businesses whose tools do not talk to each other.',
      'Owners who want to grow without adding headcount for routine work.',
    ],
    problems: [
      'Enquiries sit in an inbox or WhatsApp and nobody follows up quickly.',
      'The same information is typed into two or three different systems.',
      'Reports are rebuilt by hand every week or month.',
      'Customers wait hours for answers to simple questions.',
      'Staff depend on one person remembering how a process works.',
    ],
    solutions: [
      'AI-powered workflows',
      'Business process automation',
      'Lead management automation',
      'CRM automation',
      'Email automation',
      'WhatsApp workflow integrations',
      'Automated customer support',
      'AI chatbots and assistants',
      'Form-to-database automation',
      'Data synchronisation',
      'API integrations',
      'Reporting and notification automation',
      'Repetitive administrative task automation',
    ],
    receiveLabel: 'What you receive',
    receiveNote:
      'Every automation starts with your real workflow. We automate the steps that save meaningful time and keep a human in the loop where it matters.',
    receive: [
      'A review of your existing business workflows.',
      'A shortlist of repetitive tasks worth automating, with the time each could save.',
      'Automation strategy and a practical plan, ordered by impact.',
      'Workflow development in the simplest suitable tool.',
      'Connections between your existing tools and platforms.',
      'API connections where a tool has no built-in integration.',
      'AI integration where it genuinely improves the workflow.',
      'Testing and error handling, so failures are noticed not silent.',
      'A handover session and simple documentation for your team.',
    ],
    optional: [
      'AI chatbot or assistant for your website or WhatsApp.',
      'Advanced multi-step approval workflows.',
      'Custom middleware or internal integration service.',
      'Monitoring and maintenance plan.',
      'Ongoing tuning of AI prompts and workflow logic.',
    ],
    recurringNote:
      'Automation platforms and AI services usually bill monthly, and usage-based AI costs scale with volume. Hosting or middleware may also carry a fee. We help you estimate these before committing and favour tools you already pay for.',
  },
];

window.AXIS_PROJECTS = [
  {
    slug: 'baukoyo-contractors',
    title: 'Baukoyo Contractors',
    category: 'websites',
    categoryLabel: 'Websites',
    placeholder: false,
    summary: 'A bold industrial website for a manpower supply and recruitment contractor.',
    description:
      'A multi-page website for Baukoyo Contractors Private Limited, presenting industrial manpower supply and recruitment services to two audiences: workers looking for work and employers looking to hire.',
    tech: ['HTML, CSS & JavaScript', 'Multi-page site', 'Registration form'],
    cover: '/assets/img/work/baukoyo-contractors.jpg',
    coverWidth: 2880,
    coverHeight: 1800,
    coverAlt:
      'Baukoyo Contractors homepage with an industrial hero, a Register for Work button and a Hire Talent button.',
    liveUrl: 'https://www.baukoyocontractors.in/',
    client: 'Baukoyo Contractors Private Limited',
    status: 'Live website',
    overview:
      'Baukoyo Contractors Private Limited supplies skilled, semi-skilled and unskilled manpower, piece-rate job work and statutory contracts to manufacturing, industrial and construction clients. Its website gives the business a clear home online, with dedicated pages for its services, company background and enquiries.',
    problem: [
      'Speak to two different visitors: workers looking for work and industrial employers looking to hire.',
      'Explain four service lines — labour supply and staffing, piece-rate contracts, statutory contracts, and skilled trades.',
      'Make it easy to register for work or start a hiring conversation from any device.',
    ],
    solution:
      'The site leads with a full-width industrial hero and a direct headline, then moves through core services, field voices and the reasons to trust Baukoyo. The two primary actions, Register for Work and Hire Talent, stay easy to find, with a dedicated registration page and WhatsApp in the footer.',
    features: [
      'Full-width industrial hero with Register for Work and Hire Talent calls to action',
      'Core services section covering staffing, piece-rate, statutory and skilled-trade contracts',
      'Dedicated About, Services, Contact and Register for Work pages',
      'Registration form for workers and a separate hiring enquiry route for employers',
      'Footer contact details with email and WhatsApp links',
      'Mobile-friendly navigation and responsive layouts',
    ],
    screenshots: [{ label: 'Baukoyo Contractors — live homepage' }],
  },
  {
    slug: 'dream-designers',
    title: 'Dream Designers',
    category: 'websites',
    categoryLabel: 'Websites',
    placeholder: false,
    summary: 'A cinematic website for a Mumbai interior design studio, built to turn browsers into consultation enquiries.',
    description:
      'A single-page website for Dream Designers, an interior design studio in Mumbai. It presents residential, commercial and turnkey services alongside a project gallery, the studio’s design process, client stories and a consultation enquiry form.',
    tech: ['HTML, CSS & JavaScript', 'Responsive gallery', 'Enquiry form'],
    cover: '/assets/img/work/dream-designers.jpg',
    coverWidth: 2880,
    coverHeight: 1800,
    coverAlt:
      'Dream Designers homepage showing a full-screen interior, a serif headline and a Get Free Consultation button.',
    liveUrl: 'https://dreamdesigners.vercel.app/',
    client: 'Dream Designers, Mumbai',
    status: 'Live website',
    overview:
      'Dream Designers works with homeowners and businesses across Mumbai on interiors ranging from a single room to full turnkey projects. The website leads with finished interiors and gives each service, project type and stage of the process a clear place on one scrolling page.',
    problem: [
      'Lead with the quality of the studio’s interiors instead of a text-heavy introduction.',
      'Explain six service lines — residential, commercial, turnkey, modular kitchens, 3D visualisation and renovation.',
      'Make it easy for a visitor to request a free consultation by form, phone, email or WhatsApp.',
    ],
    solution:
      'The page opens on a full-bleed interior with a serif headline and a single gold call to action. Alternating light and dark sections move from services to a project gallery, a five-step process and client stories, then close on a consultation form with a floating WhatsApp button always in reach.',
    features: [
      'Full-bleed hero with a single primary consultation call to action',
      'Six service cards covering residential, commercial, turnkey, modular kitchen, 3D visualisation and renovation work',
      'Project gallery grouped into residential, commercial and modular work',
      'Five-step design process from discovery call to handover',
      'Client stories section with carousel controls',
      'Consultation enquiry form with name, contact, service, location and project details',
      'Floating WhatsApp button, phone and email contact points',
    ],
    screenshots: [{ label: 'Dream Designers — live homepage' }],
  },
  {
    slug: 'shayan-ahmed-portfolio',
    title: 'Shayan Ahmed — Portfolio',
    category: 'websites',
    categoryLabel: 'Websites',
    placeholder: false,
    summary: 'A dark editorial portfolio pairing a portrait-led hero with case studies and a writing blog.',
    description:
      'A personal website for Shayan Ahmed, a law student and technology enthusiast working at the intersection of law, privacy and digital infrastructure. The site brings together his featured work, writing and background in a spare, dark layout.',
    tech: ['Next.js', 'React', 'Blog & case studies'],
    cover: '/assets/img/work/shayan-portfolio.jpg',
    coverWidth: 2880,
    coverHeight: 1800,
    coverAlt:
      'Shayan Ahmed portfolio homepage with a dark background, serif name and an illustrated portrait inside a white ring.',
    liveUrl: 'https://shayanlex.vercel.app/',
    client: 'Shayan Ahmed',
    status: 'Live website',
    overview:
      'Shayan Ahmed’s portfolio introduces his work across law, privacy and digital infrastructure. It is deliberately restrained: a black canvas, a serif wordmark, one large portrait and direct routes into featured work, writing and contact.',
    problem: [
      'Present a cross-disciplinary profile — law student and technology builder — in a way that feels personal and credible.',
      'Create a home for regular writing without burying the work.',
    ],
    solution:
      'The home page pairs a serif introduction with an illustrated portrait inside a luminous ring. A featured-work card links directly to the AMU Campus Hub case study, while a blog index and individual article pages give longer ideas room. Navigation stays minimal across desktop and mobile.',
    features: [
      'Portrait-led hero with a single View Works action',
      'Featured-work section linking to the AMU Campus Hub case study',
      'Case-study layout covering overview, role, problem, solution, result, timeline and tools',
      'Blog index with individual article pages',
      'About page and social links',
      'Minimal, dark responsive layout',
    ],
    screenshots: [{ label: 'Shayan Ahmed — live homepage' }],
  },
  {
    slug: 'amu-campus-hub',
    title: 'AMU Campus Hub',
    category: 'applications',
    categoryLabel: 'Applications',
    placeholder: false,
    summary: 'A mobile-first campus events app for Aligarh Muslim University students, with search and category filters.',
    description:
      'AMU Campus Hub is a centralised student platform for Aligarh Muslim University. The app brings events, notices, academic resources and campus services into one place, with a dark, mobile-first interface and AMU green as its accent.',
    tech: ['Next.js', 'React', 'Supabase', 'Tailwind CSS'],
    cover: '/assets/img/work/amu-campus-hub.jpg',
    coverWidth: 2880,
    coverHeight: 1800,
    coverAlt:
      'AMU Campus Hub Past Events archive showing an event card, category filters and bottom navigation.',
    liveUrl: 'https://amu-campus-hub.vercel.app/',
    client: 'Students at Aligarh Muslim University',
    status: 'Live web app',
    overview:
      'AMU Campus Hub gives Aligarh Muslim University students one destination for campus life. Built as a mobile-first web app, it replaces scattered information with structured events, notices, resources and services, and is designed to feel at home on a phone.',
    problem: [
      'Campus information was scattered across WhatsApp groups, unofficial Facebook pages and physical notice boards.',
      'Notices and events were easy to miss, with no single trusted destination for students.',
      'Most students needed the experience to work well on a phone.',
    ],
    solution:
      'A fast Next.js app backed by Supabase. Students can search events, clubs and venues, switch between Upcoming and Past, and narrow the list by Cultural, Academic, Hall or Sports. A bottom navigation bar keeps Discover, Saved, Alerts and the student profile within thumb reach, while the interface uses a near-black canvas with AMU green for active states and primary actions.',
    features: [
      'Upcoming and Past event views',
      'Search across events, clubs and venues',
      'Category filters for Cultural, Academic, Hall and Sports',
      'Event cards with title, organiser, venue, date, time and image',
      'Bottom navigation for Discover, Saved, Alerts and You',
      'Installable app manifest with the AMU green theme colour',
    ],
    screenshots: [{ label: 'AMU Campus Hub — Past Events archive (live app)' }],
  },
];

window.AXIS_WHY = [
  {
    title: 'Built around your business',
    text: 'No two businesses run the same way. We start by understanding how yours works, then recommend what to build — and what not to.',
    glyph: 'cross',
  },
  {
    title: 'Modern, dependable technology',
    text: 'We choose proven tools and current practices so your site or app is fast, secure and maintainable by whoever looks after it next.',
    glyph: 'square',
  },
  {
    title: 'Designed for real people',
    text: 'Usability and performance are part of the build, not an afterthought. If a customer has to think hard to use it, we have not finished.',
    glyph: 'circle',
  },
  {
    title: 'Plain-language communication',
    text: 'You always know what is being built, what it costs and what happens next. Progress updates are short, honest and jargon-free.',
    glyph: 'line',
  },
  {
    title: 'Reliable delivery and support',
    text: 'We agree the scope, hit the dates we set and stay available after launch to fix problems and help you move to the next stage.',
    glyph: 'wave',
  },
];

window.AXIS_PROCESS = [
  {
    step: '01',
    title: 'Discovery',
    text: 'We listen first. A conversation about your goals, your customers and what is getting in the way, so we understand the business before the build.',
  },
  {
    step: '02',
    title: 'Planning',
    text: 'You receive a clear scope: what is included, what it costs, how long it takes and what we need from you. No surprises to discover later.',
  },
  {
    step: '03',
    title: 'Design and build',
    text: 'We design the experience, then build it in short, visible stages. You review real pages or working features as they come together.',
  },
  {
    step: '04',
    title: 'Testing and refinement',
    text: 'Every page, form and workflow is tested on real devices and browsers. We fix what matters and polish what people will actually use.',
  },
  {
    step: '05',
    title: 'Launch and support',
    text: 'We deploy, check everything in the live environment and walk you through what is yours. After launch, we stay available for support and next steps.',
  },
];

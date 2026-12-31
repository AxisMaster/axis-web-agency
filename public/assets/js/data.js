/**
 * Axis Web Agency — structured data mirror.
 *
 * Key content lives directly in static HTML pages so it displays without
 * JavaScript. This file is kept aligned with the HTML for reference.
 */
window.AXIS_OFFER = {
  name: 'The Axis Starter Site',
  priceUsd: 600,
  depositUsd: 300,
  balanceUsd: 300,
  timeline: '7–10 business days from deposit and receipt of all content',
  revisions: 2,
  fixWindowDays: 14,
  pages: [
    'Home',
    'Practice Areas (up to 5)',
    'About / Credentials',
    'Contact with consultation request',
    'One page of your choice',
  ],
  editableByClient: 'Nothing without my help (no CMS included).',
  excluded: [
    'Second language',
    'Blog',
    'CRM',
    'Document uploads',
    'Payments',
    'SEO campaigns',
    'Maintenance',
    'Hosting and domain fees',
  ],
};

window.AXIS_PROJECTS = [
  {
    slug: 'harbourline-immigration',
    title: 'Harbourline Immigration Practice',
    category: 'websites',
    categoryLabel: 'Demo — not a client',
    isDemo: true,
    summary:
      'Fictional cross-border US and Canadian immigration practice website showing the Axis Starter Site structure.',
    liveUrl: '/demo/immigration-firm',
  },
];

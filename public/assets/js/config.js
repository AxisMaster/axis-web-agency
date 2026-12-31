/**
 * Axis Web Agency — site configuration.
 *
 * Verified live agency contact details live here as a single source of truth.
 * Static HTML pages also include these exact values so links and text work
 * without JavaScript.
 */
window.AXIS_CONFIG = {
  brand: {
    name: 'Axis',
    fullName: 'Axis Web Agency',
    tagline: 'Websites for US and Canadian immigration lawyers and consultants.',
  },

  // Axis WhatsApp number in international format, digits only: +91 74087 75410.
  whatsappNumber: '917408775410',
  whatsappDisplay: '+91 74087 75410',
  whatsappMessage:
    "Hi Axis, I'm interested in the $600 Axis Starter Site for my immigration practice and would like to schedule a free 15-minute call.",

  email: 'axiswebagency@gmail.com',
  emailIsPlaceholder: false,

  // Form posts to /api/contact (Vercel Function in api/contact.js or
  // Cloudflare Worker in src/worker.js). Set CONTACT_WEBHOOK_URL in Vercel
  // environment variables to deliver submissions.
  contactEndpoint: '/api/contact',

  // Live public profiles only (X is hidden until a real URL exists).
  socials: [
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/axiswebagency', placeholder: false },
    { label: 'Instagram', url: 'https://www.instagram.com/axisweb.agency', placeholder: false },
  ],
};

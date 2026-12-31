/**
 * Axis Web Agency — site configuration.
 *
 * Everything that needs real agency details lives in this one file.
 * Demo values are marked in the comments below and are not labelled in the UI.
 */
window.AXIS_CONFIG = {
  brand: {
    name: 'Axis',
    fullName: 'Axis Web Agency',
    tagline: 'We build digital experiences that move businesses forward.',
  },

  // Axis WhatsApp number in international format, digits only: +91 74087 75410.
  whatsappNumber: '917408775410',
  // Human-readable version. Not shown in the UI — only the WhatsApp button is.
  whatsappDisplay: '+91 74087 75410',
  // Prefilled message that opens in WhatsApp. Keep it short and friendly.
  whatsappMessage:
    "Hi Axis, I'd like to talk about a project. Could you tell me a bit more about how you work?",

  email: 'axiswebagency@gmail.com',
  emailIsPlaceholder: false,

  // Where the contact form posts. Keep the default to use the site's own
  // endpoint (the Worker's /api/contact in src/worker.js, or the Vercel
  // Function in api/contact.js), or set this to a full URL (e.g. a
  // Formspree endpoint) to post there directly instead.
  contactEndpoint: '/api/contact',

  // Replace any remaining placeholder URL and set placeholder: false. Until then
  // it stays visible but does not navigate anywhere (no label is shown).
  socials: [
    { label: 'Instagram', url: 'https://www.instagram.com/axisweb.agency', placeholder: false },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/axiswebagency', placeholder: false },
    { label: 'X', url: '#', placeholder: true },
  ],
};

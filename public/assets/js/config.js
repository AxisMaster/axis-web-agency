/**
 * Axis Web Agency — site configuration.
 *
 * Everything that needs real agency details lives in this one file.
 * Items marked PLACEHOLDER are demo values and are labelled in the UI.
 */
window.AXIS_CONFIG = {
  brand: {
    name: 'Axis',
    fullName: 'Axis Web Agency',
    tagline: 'We build digital experiences that move businesses forward.',
  },

  // Axis WhatsApp number in international format, digits only: +91 74087 75410.
  whatsappNumber: '917408775410',
  // Human-readable version shown on the contact page.
  whatsappDisplay: '+91 74087 75410',
  // Prefilled message that opens in WhatsApp. Keep it short and friendly.
  whatsappMessage:
    "Hi Axis, I'd like to talk about a project. Could you tell me a bit more about how you work?",

  // PLACEHOLDER: the real inbox has not been supplied yet, so this demo address
  // is shown with a visible "Placeholder" tag.
  email: 'hello@axiswebagency.example',
  emailIsPlaceholder: true,

  // Where the contact form posts. Keep the default to use the site's own
  // endpoint (the Worker's /api/contact in src/worker.js, or the Vercel
  // Function in api/contact.js), or set this to a full URL (e.g. a
  // Formspree endpoint) to post there directly instead.
  contactEndpoint: '/api/contact',

  // PLACEHOLDER: replace with real profile URLs and set placeholder: false.
  // Placeholder links are labelled in the UI and do not navigate anywhere.
  socials: [
    { label: 'Instagram', url: '#', placeholder: true },
    { label: 'LinkedIn', url: '#', placeholder: true },
    { label: 'X', url: '#', placeholder: true },
  ],

  // Set to false to hide the note about the remaining email/social placeholders.
  showPlaceholderNote: true,
};

/**
 * Axis Web Agency — contact endpoint for Vercel.
 *
 * The Vercel equivalent of the Worker's POST /api/contact: it validates the
 * enquiry and forwards it to CONTACT_WEBHOOK_URL (Formspree, Make, Zapier,
 * a CRM endpoint, etc.).
 *
 * Vercel has no D1 binding, so CONTACT_WEBHOOK_URL is what delivers the
 * enquiry. Set it in the Vercel project's Environment Variables. Until it is
 * set, submissions return 503 and the contact form asks the visitor to use
 * WhatsApp or email instead.
 */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function clean(value, max) {
  if (typeof value !== 'string') return '';
  return value.replace(/\u0000/g, '').trim().slice(0, max);
}

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  let data = req.body;
  if (typeof data === 'string') {
    try {
      data = JSON.parse(data);
    } catch {
      data = null;
    }
  }
  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    return res.status(400).json({ ok: false, error: 'Send the enquiry as JSON.' });
  }

  const name = clean(data.name, 120);
  const email = clean(data.email, 200);
  const company = clean(data.company, 160);
  const service = clean(data.service, 80);
  const budget = clean(data.budget, 80);
  const message = clean(data.message, 4000);
  const pageSource = clean(data.pageSource, 300);

  const errors = {};
  if (name.length < 2) errors.name = 'Please enter your name.';
  if (!EMAIL_RE.test(email)) errors.email = 'Please enter a valid email address.';
  if (!service) errors.service = 'Please choose the service you need.';
  if (message.length < 10) errors.message = 'Tell us a little more about the project (at least 10 characters).';

  if (Object.keys(errors).length) {
    return res.status(422).json({ ok: false, errors });
  }

  const webhook = process.env.CONTACT_WEBHOOK_URL;
  let forwarded = false;

  if (webhook) {
    try {
      const response = await fetch(webhook, {
        method: 'POST',
        headers: { 'content-type': 'application/json', accept: 'application/json' },
        body: JSON.stringify({
          name,
          email,
          company: company || null,
          service,
          budget: budget || null,
          message,
          pageSource: pageSource || null,
          submittedAt: new Date().toISOString(),
          source: 'axis-web-agency',
        }),
      });
      forwarded = response.ok;
      if (!response.ok) console.error('contact: webhook responded with', response.status);
    } catch (err) {
      console.error('contact: webhook request failed', err && err.message);
    }
  } else {
    console.error('contact: CONTACT_WEBHOOK_URL is not set, so the enquiry could not be delivered');
  }

  if (!forwarded) {
    return res.status(503).json({
      ok: false,
      error:
        'Your message could not be saved just now. Please try again, or reach us on WhatsApp or by email.',
    });
  }

  return res.status(200).json({
    ok: true,
    message: 'Thanks — your enquiry has been received. We will reply by email.',
  });
};

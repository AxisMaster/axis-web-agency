/**
 * Axis Web Agency — contact endpoint for Vercel.
 *
 * Validates consultation/project enquiries and forwards them to
 * CONTACT_WEBHOOK_URL (Formspree, Make, Zapier, etc.).
 *
 * Vercel has no D1 binding, so CONTACT_WEBHOOK_URL is required to deliver
 * enquiries. Until it is set, this endpoint returns 503 and the form shows
 * an error with WhatsApp and email fallbacks.
 */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const ALLOWED_PRACTICE_TYPES = new Set([
  '',
  'us-lawyer',
  'ca-lawyer',
  'rcic',
  'other',
]);

function clean(value, max) {
  if (typeof value !== 'string') return '';
  return value.replace(/\u0000/g, '').trim().slice(0, max);
}

function cleanUrl(value, max) {
  const raw = clean(value, max);
  if (!raw) return '';
  if (/^https?:\/\//i.test(raw)) return raw;
  if (/^[^\s/]+\.[^\s/]+/.test(raw)) return 'https://' + raw;
  return raw;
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
  const practiceType = clean(data.practiceType, 80);
  const websiteUrl = cleanUrl(data.websiteUrl, 300);
  const service = clean(data.service, 80) || 'starter-site';
  const message = clean(data.message, 4000);
  const pageSource = clean(data.pageSource, 300);

  const errors = {};
  if (name.length < 2) errors.name = 'Please enter your name.';
  if (!EMAIL_RE.test(email)) errors.email = 'Please enter a valid email address.';
  if (!ALLOWED_PRACTICE_TYPES.has(practiceType)) {
    errors.practiceType = 'Please choose a valid practice type.';
  }
  if (message.length < 10) {
    errors.message = 'Please share a brief note about your website or call availability (at least 10 characters).';
  }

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
          practiceType: practiceType || null,
          websiteUrl: websiteUrl || null,
          service,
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
      error: 'Your request could not be delivered just now. Please try again, or reach Axis Web Agency on WhatsApp or by email.',
    });
  }

  return res.status(200).json({
    ok: true,
    message: 'Thanks — your request has been received. Axis Web Agency will reply by email, usually within one business day.',
  });
};

/**
 * Axis Web Agency — Cloudflare Worker
 *
 * 1. Serves the static multi-page site from /public.
 * 2. Resolves clean URLs (/services -> /services.html, /privacy -> /privacy.html,
 *    /demo/immigration-firm -> /demo/immigration-firm.html) and static case-study
 *    pages (/work/<slug>.html) before falling back to /work.html.
 * 3. Handles POST /api/contact: validates the enquiry, stores it in D1 and,
 *    when CONTACT_WEBHOOK_URL is configured, forwards it (Formspree, Make,
 *    Zapier, etc.).
 */

const JSON_HEADERS = {
  'content-type': 'application/json; charset=utf-8',
  'cache-control': 'no-store',
};

function json(data, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: JSON_HEADERS });
}

async function ensureSchema(db) {
  await db
    .prepare(
      `CREATE TABLE IF NOT EXISTS contact_submissions (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        created_at TEXT NOT NULL,
        name TEXT NOT NULL,
        email TEXT NOT NULL,
        company TEXT,
        practice_type TEXT,
        website_url TEXT,
        service TEXT NOT NULL,
        budget TEXT,
        message TEXT NOT NULL,
        page_source TEXT,
        status TEXT NOT NULL DEFAULT 'new'
      )`
    )
    .run();

  // Safely upgrade tables created before practice_type / website_url existed.
  for (const col of ['practice_type TEXT', 'website_url TEXT']) {
    try {
      await db.prepare(`ALTER TABLE contact_submissions ADD COLUMN ${col}`).run();
    } catch {
      // Column already exists.
    }
  }
}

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

async function handleContact(request, env) {
  let data;
  try {
    data = await request.json();
  } catch {
    return json({ ok: false, error: 'Send the enquiry as JSON.' }, 400);
  }

  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    return json({ ok: false, error: 'Send the enquiry as JSON.' }, 400);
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
    return json({ ok: false, errors }, 422);
  }

  const record = {
    name,
    email,
    company: company || null,
    practiceType: practiceType || null,
    websiteUrl: websiteUrl || null,
    service,
    message,
    pageSource: pageSource || null,
  };

  let stored = false;
  if (env.DB) {
    try {
      await ensureSchema(env.DB);
      await env.DB.prepare(
        `INSERT INTO contact_submissions (created_at, name, email, company, practice_type, website_url, service, budget, message, page_source)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
      )
        .bind(
          new Date().toISOString(),
          name,
          email,
          record.company,
          record.practiceType,
          record.websiteUrl,
          service,
          null,
          message,
          record.pageSource
        )
        .run();
      stored = true;
    } catch (err) {
      console.error('contact: could not store submission', err && err.message);
    }
  }

  let forwarded = false;
  if (env.CONTACT_WEBHOOK_URL) {
    try {
      const res = await fetch(env.CONTACT_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'content-type': 'application/json', accept: 'application/json' },
        body: JSON.stringify({ ...record, submittedAt: new Date().toISOString(), source: 'axis-web-agency' }),
      });
      forwarded = res.ok;
      if (!res.ok) console.error('contact: webhook responded with', res.status);
    } catch (err) {
      console.error('contact: webhook request failed', err && err.message);
    }
  }

  if (!stored && !forwarded) {
    return json(
      {
        ok: false,
        error:
          'Your request could not be delivered just now. Please try again, or reach Axis Web Agency on WhatsApp or by email.',
      },
      503
    );
  }

  return json({
    ok: true,
    message: 'Thanks — your request has been received. Axis Web Agency will reply by email, usually within one business day.',
  });
}

const asset = (path, init) => new Request(new URL(path, 'https://assets.local'), init);

async function serveAsset(env, request, path, status = 200) {
  const res = await env.ASSETS.fetch(asset(path, { method: request.method === 'HEAD' ? 'HEAD' : 'GET' }));
  if (!res.ok && status === 200) return null;
  const headers = new Headers(res.headers);
  headers.set('x-content-type-options', 'nosniff');
  headers.set('referrer-policy', 'strict-origin-when-cross-origin');
  return new Response(res.body, { status, headers });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const { pathname } = url;

    if (pathname === '/api/contact') {
      if (request.method !== 'POST') {
        return new Response(JSON.stringify({ ok: false, error: 'Method not allowed' }), {
          status: 405,
          headers: { ...JSON_HEADERS, allow: 'POST' },
        });
      }
      return handleContact(request, env);
    }

    if (pathname === '/api/health') {
      return json({ ok: true, service: 'axis-web-agency' });
    }

    if (pathname.startsWith('/api/')) {
      return json({ ok: false, error: 'Not found' }, 404);
    }

    if (request.method !== 'GET' && request.method !== 'HEAD') {
      return new Response('Method not allowed', { status: 405, headers: { allow: 'GET, HEAD' } });
    }

    // Redirect /work -> /portfolio; serve static /work/<slug>.html first when present.
    if (pathname === '/work' || pathname === '/work/') {
      return Response.redirect(new URL('/portfolio', url).toString(), 308);
    }
    if (pathname.startsWith('/work/')) {
      const staticCase = await serveAsset(env, request, `${pathname.replace(/\/+$/, '')}.html`, 200);
      if (staticCase) return staticCase;
      const template = await serveAsset(env, request, '/work.html', 200);
      if (template) return template;
    }

    // Clean URLs: /services -> /services.html, /demo/immigration-firm -> /demo/immigration-firm.html
    const hasExtension = /\.[a-z0-9]+$/i.test(pathname);
    const candidates = [];
    if (pathname === '/') candidates.push('/index.html');
    else if (pathname.endsWith('/')) candidates.push(`${pathname}index.html`);
    else if (!hasExtension) candidates.push(`${pathname}.html`, pathname);
    else candidates.push(pathname);

    for (const candidate of candidates) {
      const res = await serveAsset(env, request, candidate, 200);
      if (res) {
        if (candidate.startsWith('/assets/')) {
          res.headers.set('cache-control', 'public, max-age=86400');
        }
        return res;
      }
    }

    const notFound = await serveAsset(env, request, '/404.html', 404);
    return (
      notFound ??
      new Response('Page not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
    );
  },
};

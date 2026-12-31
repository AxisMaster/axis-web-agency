# Project notes

Axis Web Agency marketing site — static multi-page HTML/CSS/JS focused on **US and Canadian immigration lawyers and licensed immigration consultants**, served by Vercel (`vercel.json` + `api/`) or Cloudflare Workers (`src/worker.js` + `wrangler.jsonc`).

## Positioning & facts (do not fabricate beyond these)

- Run remotely from India by a web developer and law student. **Not a lawyer.** Do not include a personal founder name in site copy.
- No founder photo, no client testimonials, no client results published yet.
- Offer: **The Axis Starter Site** — `$600 USD` fixed, 5 pages, live in 7–10 business days from deposit and receipt of all content.
  - Pages: Home, Practice Areas (up to 5), About/Credentials, Contact with consultation request, one page of client's choice.
  - `$300` upfront / `$300` before launch, 2 revision rounds, deposit refundable before design starts and in full if Axis fails to deliver.
  - Client owns domain, content, and site code after full payment.
  - Recorded walkthrough + 14-day fix window for errors.
  - Client cannot edit without help (no CMS included).
  - Excluded: second language, blog, CRM, document uploads, payments, SEO campaigns, maintenance, hosting and domain fees.
- Never promise rankings, more cases, or legal compliance. Never put secret keys in front-end code.

## Where things live

- **Contacts** (`public/assets/js/config.js` + static HTML fallbacks on every page):
  - Email: `axiswebagency@gmail.com`
  - WhatsApp: `+91 74087 75410` (`917408775410`)
  - Profiles: LinkedIn (`https://www.linkedin.com/in/axiswebagency`), Instagram (`https://www.instagram.com/axisweb.agency`). X is hidden until a real URL exists.
  - All key content, email, WhatsApp (`https://wa.me/...`), and social links must be present directly in static HTML so they work without JavaScript.
- **Pages**:
  - `public/index.html` — focused hero, $600 offer, included/excluded, 1-line apps/automation note, process, Harbourline demo feature, About Axis, FAQ (`<details>`), CTA.
  - `public/services.html` — full Starter Site breakdown.
  - `public/portfolio.html` + `public/work/harbourline-immigration.html` — fictional demo only (`Demo — not a client`). Earlier unrelated projects were removed per owner decision.
  - `public/demo/immigration-firm.html` (+ `public/assets/css/demo.css`, `public/assets/js/demo.js`) — fictional cross-border US & Canada demo (`noindex`), mobile-first, click-to-call `(555) 010-0199`, local-only demo consultation form.
  - `public/about.html`, `public/contact.html`, `public/privacy.html` (Draft, `noindex`), `public/terms.html` (Draft, `noindex`), `public/work.html` (`noindex` fallback), `public/404.html`.
- **Contact backend**:
  - `api/contact.js` (Vercel Function) and `src/worker.js` (Cloudflare Worker + D1) both validate `name`, `email`, optional `company`, `practiceType`, `websiteUrl`, `message` (no rupee budget field).
  - On Vercel, `CONTACT_WEBHOOK_URL` must be configured in project settings or `POST /api/contact` returns HTTP `503`.
- **Checks**:
  - `node --check` all JS files (`public/assets/js/*.js`, `api/*.js`, `src/worker.js`).
  - Keep `public/demo/immigration-firm.html`, `public/privacy.html`, and `public/terms.html` marked `noindex` until reviewed/intended for indexing.

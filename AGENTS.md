# Project notes

Axis Web Agency marketing site — static multi-page HTML/CSS/JS served by a Cloudflare Worker with a D1-backed contact form.

## Where things live

- **Agency details** (WhatsApp, email, socials, contact endpoint): `public/assets/js/config.js`.
  - WhatsApp is live: `+91 74087 75410` (`917408775410`).
  - The email and social destinations are still placeholders. Keep the email and social labels visible, but do not add **Placeholder** badges or a contact placeholder note. Placeholder social links stay inert until their URLs are real; replace the values in `config.js`.
- **Editable content** (services, portfolio projects and case studies, Why Axis, process): `public/assets/js/data.js`.
  - Projects live in `AXIS_PROJECTS`. Each needs `slug`, `title`, `category` (`websites` / `applications` / `automations`), `summary`, `description`, `tech`, `cover`, `coverAlt`, `liveUrl`, `client`, `status`, `overview`, `problem`, `solution`, `features`, `screenshots`.
  - New project covers go in `public/assets/img/work/`. Real project screenshots are `2880×1800` JPEG (16:10). Do not use remote image URLs at runtime.
  - Home shows up to four projects with `featured !== false`; set `featured: false` to hide one from home.
  - `placeholder: true` is still supported for future sample entries and renders a Placeholder chip/note.
- **Design system**: `DESIGN.md` (palette, logo, type, spacing, components, motion, voice). Tokens live at the top of `public/assets/css/styles.css`; update both if a token changes.
- **Static pages**: `public/index.html`, `services.html`, `portfolio.html`, `work.html`, `about.html`, `contact.html`, `404.html`. Shared header/mobile menu/footer markup is repeated in each; keep it in sync.
- **Scripts**: `main.js` (icons, config binding, mobile menu, reveals, plot, word-fill, process rail), `work.js` (featured projects, portfolio filters, case-study template), `services.js`, `contact.js`.
- **Worker**: `src/worker.js` with `wrangler.jsonc` (`run_worker_first: true`, assets from `./public`, D1 binding `DB`).
  - Routes: clean URLs (`/services` → `services.html`), `/work/<slug>` → `work.html`, `/work` → `/portfolio`, custom 404.
  - `POST /api/contact` validates and stores in D1 table `contact_submissions` (created lazily). Optional forwarding via `CONTACT_WEBHOOK_URL`.
  - `/api/health` for a quick check.

## Vercel deployment

The same site can also be deployed to Vercel from this workspace root:

- `vercel.json` — serves `public/` as the output, enables `cleanUrls`, redirects `/work` → `/portfolio`, rewrites `/work/<slug>` → `/work.html`, sets asset caching and basic security headers.
- `api/contact.js` — Vercel Function mirroring the Worker's `POST /api/contact` validation. Vercel has no D1 binding, so it forwards enquiries to the `CONTACT_WEBHOOK_URL` environment variable (set it in the Vercel project settings). Without that variable the endpoint returns 503 and the form asks visitors to use WhatsApp or email.
- `api/health.js` — `GET /api/health`.
- `public/404.html` is picked up automatically by Vercel for unmatched paths.
- The Cloudflare Worker files (`src/worker.js`, `wrangler.jsonc`) are untouched and still work for the Worker deployment. Keep `vercel.json`, `api/` and the Worker route behaviour in sync when changing URLs or contact validation.

## Checks

- `node --check` every JS file and the worker after edits.
- Preview with the `preview` tool, then use `check_preview` sequentially (one browser check at a time). Phone menu, portfolio filters and a case-study page are the high-value checks.
- Keep `robots.txt` sitemap line commented until a real production domain exists.
- Do not put the MotionSites reference credit in project files; it belongs in chat only.

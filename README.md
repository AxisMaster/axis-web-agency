# Axis Web Agency — Website

Multi-page marketing site for **Axis Web Agency** (website development, application development, business automation).

Built with plain HTML, CSS and JavaScript — no build step — plus two small serverless endpoints for the contact form.

## Pages

| URL | File |
| --- | --- |
| `/` | `public/index.html` |
| `/services` | `public/services.html` |
| `/portfolio` | `public/portfolio.html` |
| `/work/<slug>` | `public/work.html` (one reusable case-study template) |
| `/about` | `public/about.html` |
| `/contact` | `public/contact.html` |
| anything else | `public/404.html` |

Portfolio projects and case studies, services, process and "Why Axis" copy are rendered from `public/assets/js/data.js`.

## Project layout

```
public/            Static site (HTML, CSS, JS, fonts, images)
  assets/js/       config.js, data.js, main.js, work.js, services.js, contact.js
  assets/css/      styles.css (design tokens at the top)
  assets/img/      favicon + project screenshots
api/               Vercel Functions: /api/contact, /api/health
src/worker.js      Cloudflare Worker equivalent (static routing + contact API)
vercel.json        Vercel routing (clean URLs, /work/<slug>, headers)
wrangler.jsonc     Cloudflare Worker config (assets + D1 binding DB)
DESIGN.md          Brand and design system reference
```

## Editing content

- **Contact details:** `public/assets/js/config.js`. WhatsApp is live (`+91 74087 75410`); the configured email and social labels remain visible without placeholder badges or a contact note. Placeholder social URLs stay inert until replaced; update the values there and set `socials[].placeholder` to `false`.
- **Services and projects:** `public/assets/js/data.js`. Project screenshots live in `public/assets/img/work/` (2880×1800 JPEG).
- **Colours, type and components:** `public/assets/css/styles.css` and `DESIGN.md`.

## Deploying

### Vercel

Import this repository in Vercel — no framework preset or build command is needed (`vercel.json` serves `public/` and routes `/work/<slug>` to the case-study template).

The contact form posts to `/api/contact` (`api/contact.js`). Vercel has no database binding, so enquiries are forwarded to the URL in the **`CONTACT_WEBHOOK_URL`** environment variable (for example a Formspree, Make, Zapier or CRM endpoint). Add it under *Project Settings → Environment Variables* and redeploy. Until it is set, the form shows an error and points visitors to WhatsApp.

### Cloudflare Workers (optional)

`wrangler.jsonc` serves `public/` through `src/worker.js`, which also handles the contact form, stores enquiries in the D1 database bound as `DB` (table `contact_submissions`), and optionally forwards them to `CONTACT_WEBHOOK_URL`.

## Local preview

There is no build step. To preview with clean URLs and the contact API working, run `npx vercel dev` from the repository root. Opening `public/index.html` directly also works for most pages.

## Notes

- No external image or font URLs are used at runtime; fonts and screenshots are stored in the repository.
- Keep `vercel.json`, `api/contact.js` and `src/worker.js` in sync when changing routes or form validation.

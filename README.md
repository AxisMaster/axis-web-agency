# Axis Web Agency

Static multi-page website for **Axis Web Agency**, focused on **$600 USD fixed-price websites for US and Canadian immigration lawyers and licensed immigration consultants**.

## Stack

- Static HTML, CSS, and vanilla JavaScript under `public/` (no build step, no framework)
- Self-hosted fonts (`Archivo` and `Instrument Sans` in `public/assets/fonts/`)
- Vercel deployment via `vercel.json` + serverless functions (`api/contact.js`, `api/health.js`)
- Cloudflare Worker alternative via `wrangler.jsonc` + `src/worker.js` (with optional D1 binding `DB`)

## Key pages

- `/` — Home (hero, The Axis Starter Site offer, included/excluded, process, demo, About Axis, FAQ)
- `/services` — Starter Site scope and terms
- `/portfolio` and `/work/harbourline-immigration` — Fictional demo (`Demo — not a client`)
- `/demo/immigration-firm` — Mobile-first fictional cross-border US & Canada immigration firm demo (`noindex`)
- `/about` — Independent operator background (web developer & law student in India, not a lawyer)
- `/contact` — Free 15-minute call request form (no sensitive case details/documents), email, WhatsApp
- `/privacy` and `/terms` — Draft policies for owner review (`noindex`)

## Contact form delivery

The form posts JSON to `POST /api/contact`. On Vercel, set the `CONTACT_WEBHOOK_URL` environment variable (e.g. Formspree, Make, or Zapier). Without it, `/api/contact` returns HTTP `503` and the form shows a WhatsApp and email fallback.

## Local checks

```powershell
node --check public/assets/js/config.js
node --check public/assets/js/main.js
node --check public/assets/js/contact.js
node --check public/assets/js/demo.js
node --check api/contact.js
node --check src/worker.js
```

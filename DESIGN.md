# Axis Web Agency — Brand & Design System

This file is the single reference for Axis's visual identity and interface style. The live values are defined in [`public/assets/css/styles.css`](public/assets/css/styles.css) under `:root`; if you change a token there, update this document too.

---

## 1. Brand at a glance

**Name:** Axis Web Agency (short form: **Axis**)  
**What we do:** Website development, application development and business automation.  
**Point of view:** One partner across three connected axes — reach, depth and flow. Good digital work is measured by what it changes for a business, not by how complicated it is.

| Axis | Service | Meaning | Role in the story |
| --- | --- | --- | --- |
| **X** | Website development | Reach | Get found, make the right first impression and turn visitors into enquiries. |
| **Y** | Application development | Depth | Custom tools built around how a team actually works. |
| **Z** | Business automation | Flow | Workflows that run themselves so people can focus on judgement-led work. |

**Personality:** precise, calm, practical, quietly confident. Editorial rather than corporate; technical without jargon.

**Signature line:** *Built to move your business forward.*  
**Core metaphor:** an **axis plot** — effort over time, with reach, depth and flow plotted as points on one rising curve.

---

## 2. Logo & brand marks

### 2.1 The mark

The Axis mark is a rounded cobalt square containing a simple growth chart:

- an **L-shaped pair of axes** (vertical and horizontal),
- a **rising curve**,
- a **single round point** at the top end of the curve.

It reads as both a chart and a stylised "A"/axis. It is drawn inline in every page header, mobile menu and footer.

```html
<svg class="brand__mark" viewBox="0 0 32 32" aria-hidden="true">
  <rect width="32" height="32" rx="10" fill="#2b3bff"/>
  <path d="M9 24V9M9 24h15" fill="none" stroke="#f2f1ec" stroke-width="2.2" stroke-linecap="round"/>
  <path d="M12.5 21c4-1 5.5-4.5 8-7" fill="none" stroke="#f2f1ec" stroke-width="2.2" stroke-linecap="round"/>
  <circle cx="23" cy="12" r="2.6" fill="#f2f1ec"/>
</svg>
```

| Property | Value |
| --- | --- |
| Background | Cobalt `#2b3bff` |
| Tile | `32 × 32`, corner radius `10` |
| Line art | Warm off-white `#f2f1ec`, stroke `2.2`, round caps |
| Curve end point | Circle at `(23, 12)`, radius `2.6` |
| Header/footer size | `30px × 30px` |
| Favicon | [`public/assets/img/favicon.svg`](public/assets/img/favicon.svg) |

### 2.2 Lockup

- The mark sits to the left of the word **Axis** inside a dark ink pill (`background: #111214`, text `#e9e8e3`), fully rounded corners, minimum height `46px`.
- Wordmark: **Archivo**, width `125%`, weight `700`, size `1.28rem`, tracking `-0.03em`, line-height `1`.
- The lockup is used in the site header, mobile menu and footer. There is no separate image file for the lockup; it is built from inline SVG + live text so it stays crisp at every size.
- On hover the whole lockup lifts `1px`.

### 2.3 Usage rules

**Do**
- Use the cobalt tile on paper, ink or photographic backgrounds.
- Keep the mark square and undistorted; scale the whole lockup proportionally.
- Keep at least half the tile's width as clear space around it.
- Use the supplied SVG paths whenever the logo is recreated.

**Don't**
- Recolour the tile to anything other than Axis cobalt, or the line art to anything other than warm off-white.
- Add outlines, shadows, gradients or extra shapes to the mark.
- Set the wordmark in any font other than Archivo.
- Place the mark directly on a busy photograph without the dark lockup pill behind it.
- Stretch, rotate or crop the tile.

---

## 3. Colour palette

The palette is deliberately small: **paper and ink** carry the page, **one cobalt accent** marks action and progress, and **AMU green / gold** appear only inside project screenshots — never as site UI colours.

### 3.1 Core colours

| Token | Hex / value | Role |
| --- | --- | --- |
| `--paper` | `#e9e8e3` | Primary light background, page canvas, light text on ink buttons |
| `--paper-2` | `#f3f2ee` | Raised light surfaces, cards, light buttons, input backgrounds |
| `--paper-3` | `#dedcd5` | Deeper paper for subtle separation / secondary fills |
| `--ink` | `#111214` | Primary text on light, dark section background, primary buttons |
| `--ink-2` | `#0b0c0e` | Deepest dark — footer background |
| `--ink-3` | `#1a1c20` | Hover state for ink surfaces and buttons |
| `--graphite` | `#5f615d` | Secondary body copy on light backgrounds |
| `--graphite-2` | `#858680` | Muted labels, captions, indexes on light |
| `--on-ink` | `#f2f1ec` | Primary text and icons on dark backgrounds |
| `--on-ink-muted` | `rgba(242, 241, 236, 0.64)` | Secondary copy on dark |
| `--on-ink-faint` | `rgba(242, 241, 236, 0.22)` | Grid lines, dividers, faint marks on dark |

### 3.2 Accent — Cobalt

| Token | Hex | Use |
| --- | --- | --- |
| `--cobalt` | `#2b3bff` | Primary accent: **Start a project** button, active states, selection, focus ring, data highlights, logo tile, plot curve |
| `--cobalt-deep` | `#1b2ae0` | Hover state for cobalt buttons and links |
| `--cobalt-soft` | `#aab2ff` | Cobalt on dark backgrounds: focus rings, placeholder tags, labels on ink |

**Cobalt is used with intent, not decoration.** One primary cobalt action per view; accent marks progress, active filters, links and data points. Never use it for long passages of body text.

### 3.3 Lines & transparency

| Token | Value | Use |
| --- | --- | --- |
| `--line` | `rgba(17, 18, 20, 0.14)` | Card borders, dividers on light |
| `--line-strong` | `rgba(17, 18, 20, 0.30)` | Ghost button borders, dashed notes on light |
| `--line-ink` | `rgba(242, 241, 236, 0.15)` | Dividers on dark |
| `--line-ink-strong` | `rgba(242, 241, 236, 0.32)` | Ghost button borders on dark |

Theme scopes (`.theme-ink`, `.cta-band`, `.site-footer`) override `--line`, `--line-strong` and `--graphite` so the same component rules work on dark surfaces.

### 3.4 Practical usage ratio

- **60–70%** paper or ink canvas
- **20–30%** secondary surfaces (`paper-2`, `ink-2`, `ink-3`) and text
- **≤ 10%** cobalt

### 3.5 Contrast & accessibility

- Body text on light: `--ink` on `--paper` / `--paper-2`. Secondary text: `--graphite` on paper only, never lighter.
- Body text on dark: `--on-ink` or `--on-ink-muted` on `--ink` / `--ink-2`.
- Focus outline is `2px solid` cobalt on light and `2px solid #aab2ff` on dark, offset `3px`.
- Text selection: white text on cobalt.

---

## 4. Typography

Two families only, both self-hosted as latin-subset `.woff2` files.

### 4.1 Families

| Role | Family | Source | Weights / features |
| --- | --- | --- | --- |
| Display | **Archivo** (variable, expanded) | `public/assets/fonts/archivo-latin.woff2` | `100–900`, width axis `62%–125%` |
| Body & UI | **Instrument Sans** (variable) | `public/assets/fonts/instrument-sans-latin.woff2` | `400–700` |

Fallback stacks:
- Display: `"Archivo", "Arial Narrow", "Helvetica Neue", sans-serif`
- Body: `"Instrument Sans", "Helvetica Neue", Arial, sans-serif`

### 4.2 Display style (`.display`)

```css
font-family: "Archivo", "Arial Narrow", "Helvetica Neue", sans-serif;
font-stretch: 125%;
font-weight: 640;
letter-spacing: -0.045em;
line-height: 0.9;
text-wrap: balance;
```

Display type is wide, heavy and tightly tracked. It is always sentence case (never all caps), left aligned, and allowed to fill its column.

### 4.3 Type scale

| Role | Size | Notes |
| --- | --- | --- |
| Home hero `h1` | `clamp(2.65rem, 6.15vw, 6.3rem)` | Three line-masked lines; lines rise on load |
| Home hero `h1` ≤960px | `clamp(2.45rem, 11vw, 5.2rem)` | Stacked layout |
| Home hero `h1` ≤420px | `clamp(2.2rem, 10.6vw, 3rem)` | Keeps "forward." on one line |
| Inner page hero `h1` | `clamp(2.7rem, 7.4vw, 7.4rem)` | Page titles on Services, Portfolio, About, Contact |
| Section heading | `clamp(2.2rem, 4.9vw, 4.9rem)` | "Selected work", "Built to move…" style anchors |
| Card title | `clamp(1.3rem, 1.9vw, 1.72rem)` | Archivo, width `114%`, weight `600`, tracking `-0.03em`, line-height `1.06` |
| Case-study title | see `.case-hero__title` | Archivo display, same tracking |
| Lede | `clamp(1.06rem, 1.1vw, 1.22rem)` | Line-height `1.55`, max `34em` |
| Body | `1rem` | Line-height `1.6`; paragraph copy max `40em` |
| Small label / eyebrow | `0.74rem` | Uppercase, tracking `0.04em`, weight `600`, graphite |
| Caption | `0.8rem` | Graphite; screenshot captions and notes |
| Tech chips | `0.73rem` | Weight `550`, pill fill |

### 4.4 Typesetting rules

- Headlines use sentence case and tight tracking; never letter-space display text positively.
- Keep line length between `32em` and `40em` for body copy.
- Use `text-wrap: balance` on display headings to avoid orphan words.
- Numbers and axis labels inside plots use Instrument Sans small caps–style uppercase labels with positive tracking.
- British English spelling: *enquiry, businesses, organised, personalised, colour*.
- Do not introduce a third typeface or default system UI font in visible page content.

---

## 5. Layout, grid & spacing

| Token / rule | Value |
| --- | --- |
| Max content width (`--max`) | `1400px` |
| Page gutter (`--gutter`) | `clamp(20px, 4.4vw, 64px)` |
| Container | `width: min(100% - (gutter × 2), 1400px)`, centred |
| Section rhythm | `clamp(76px, 9vw, 140px)` vertical padding; larger sheets up to `clamp(120px, 12vw, 190px)` |
| Home hero grid | `minmax(0, 1.12fr) minmax(0, 0.88fr)`, gap `clamp(28px, 4.5vw, 72px)`; becomes one column at ≤960px |
| Inner page hero grid | `1.2fr / 0.8fr`; stacks at ≤880px |
| Featured work grid | Two columns on desktop, `2 × 2` for four projects; one column at ≤640px |
| Portfolio grid | Two columns; one column at ≤640px |
| Case-study grid | `0.36fr / 0.64fr`; stacks at ≤880px |
| Header | Fixed, inset `14px` from top, content float layer at `z-index: 100` |
| Anchor scroll offset | `scroll-padding-top: 110px` |

### Breakpoints in use

`1080px`, `980px`, `960px`, `920px`, `900px`, `880px`, `860px`, `820px`, `700px`, `640px`, `620px`, `560px`, `520px`, `420px`. Mobile navigation switches at **≤980px**.

### Spacing feel

Generous and editorial. Prefer whitespace and a single hairline border over nested boxes. Sections alternate paper → ink → paper to create a rhythm of light and dark "sheets", with large rounded corners where a sheet meets the next section.

---

## 6. Shape, surface & depth

| Token | Value | Use |
| --- | --- | --- |
| `--radius-s` | `12px` | Notes, small controls, inline chips with text |
| `--radius-m` | `24px` | Project cards, case-study facts, screenshot frames |
| `--radius-l` | `40px` | Large media and panels |
| `--radius-sheet` | `56px` | Top corners of large paper/ink sheets |
| Pill | `999px` | Buttons, navigation, chips, brand lockup, filters |

**Surface rules**
- Light surfaces: `--paper` canvas, `--paper-2` raised cards, `1px solid var(--line)` hairline border.
- Dark surfaces: `--ink` sections, `--ink-2` footer, `--ink-3` hover.
- Shadows are rare and soft, reserved for hover states and floating controls, e.g. `0 12px 28px -14px rgba(43, 59, 255, 0.8)`.
- A fixed film-grain overlay sits over the whole page: SVG `feTurbulence` noise at **5% opacity**, pointer-events none, `z-index: 60`.
- Glass is used only on the navigation pill and the floating header: `backdrop-filter: blur(18px) saturate(1.3)` with an 80% paper fill.

---

## 7. Components

### 7.1 Buttons

All buttons: pill radius, minimum height `46px`, inline-flex, gap `12px`, padding `9px 10px 9px 22px`, font size `0.925rem`, weight `560`, white-space nowrap, transition `0.25s`.

| Variant | Default | Hover |
| --- | --- | --- |
| `.btn--primary` | Ink fill, paper text | `--ink-3`, lifts `-1px`, soft dark shadow |
| `.btn--accent` | Cobalt fill, white text | `--cobalt-deep`, lifts `-1px`, cobalt glow |
| `.btn--ghost` | Transparent, `--line-strong` border | Ink border (or `--on-ink` on dark), lifts `-1px`; on dark adds 6% white fill |
| `.btn--light` | `--paper-2` fill, ink text | White fill, lifts `-1px` |
| `.btn--plain` | Text only, min-height `44px` | Cobalt text |

- Every primary button carries an **arrow chip**: a `28px` circle with a small diagonal arrow (`↗`). On hover the chip rotates `45deg` and turns cobalt (or dark on cobalt buttons).
- Active state: `transform: scale(0.975)`.
- On dark sections ghost buttons use light text and light borders. Inside the mobile menu, ghost buttons are forced light.

**Button copy:** verb-led and specific — *Start a project, View our work, Explore services, View case study, Message on WhatsApp, Send enquiry, Visit live project*.

### 7.2 Header & navigation

- Floating brand pill (left), frosted nav pill (centre) and cobalt "Start a project" button (right).
- Nav links: `Home, Services, Portfolio, About, Contact`. Active page is an ink pill with paper text; hover tint at 6% ink.
- When scrolled (`.is-stuck`), the nav pill becomes 94% opaque and gains a soft shadow.
- Mobile (≤980px): brand pill + "Menu" toggle; full-screen dark overlay menu (`#111214`) with large numbered links, a "Start a project" button, a ghost "WhatsApp us" button and one-line brand statement. Focus is trapped, `Escape` closes, focus returns to the trigger.

### 7.3 Chips, tags & filters

- **Chips:** pill, `1px` border; `.chip--outline` for service/category, `.chip--cobalt` for emphasis, `.chip--placeholder` for demo content.
- **Category badge on cards:** `rgba(17, 18, 20, 0.86)` pill, paper text, backdrop blur, bottom-right over the screenshot.
- **Filter buttons (`.pill-btn`):** pill group on light, count badge in a small circle, active state ink fill with paper text.
- **Placeholder tag (`.placeholder-tag`):** reserved for explicitly marked sample content. Do not append it to the email or social labels; placeholder social links remain visible but inert.

### 7.4 Cards

- **Project card:** screenshot frame `16:10`, radius `24px`, background `--paper-2`, hairline border. Image scales to `1.045` on hover; category badge bottom-right. Below: Archivo title, one-line summary, up to three tech chips and a "View case study" arrow.
- **Featured work on home:** two-column `2 × 2` grid of all four live projects.
- **Service cards / process steps / contact cards:** `--paper-2` or `--ink-3` surfaces with radius `18–24px` and hairline borders.
- **Case-study facts panel:** sticky on desktop at `top: 110px`, radius `24px`, `--paper-2`, containing Service / Built for / Status and a cobalt CTA.

### 7.5 Forms

- Inputs and textareas use paper surfaces, hairline borders, radius `12–16px`, visible labels above the field, and inline error paragraphs with `aria-describedby`.
- Focus state uses the global cobalt focus ring.
- Submit button is cobalt and shows a loading label while sending.
- Errors are announced in `[data-form-status]` with `role="status"`/`aria-live`; success replaces the form state with a clear confirmation.
- Keep the configured email and social labels visible on the contact page; do not show a placeholder badge or contact placeholder note there.

### 7.6 Footer

- Background `--ink-2`, text `--on-ink`.
- Four columns: brand statement + "Start a project" button; Pages; Services; Contact + Follow.
- Social links are pill buttons; placeholder URLs are disabled without a visible "Placeholder" tag.
- Bottom bar: copyright and "Websites · Applications · Business automation".

---

## 8. Iconography & illustration

- **Icons are inline SVG**, no icon font or external sprite. `ICONS` in `public/assets/js/main.js` holds the paths; `hydrateIcons()` replaces every `[data-icon]` placeholder.
- Grid: **16 × 16** for all UI icons (`arrow`, `arrow-down`, `arrow-left`, `arrow-right`, `close`, `external`, `mail`, `check`); **24 × 24** for the official WhatsApp glyph (`ICON_VIEWBOX`).
- Style: `1.6–1.8` stroke, round caps and joins, `fill="none"` except the WhatsApp mark; colour inherits `currentColor`.
- **Axis Plot (signature illustration):** inline SVG in the home hero, `viewBox="0 0 560 480"`. On load the cobalt growth curve draws in; three nodes mark **Websites (X · Reach)**, **Applications (Y · Depth)** and **Automation (Z · Flow)**. Pointer movement shows a crosshair and X/Y readout. The card is always captioned **"Illustrative growth curve, not client data."**
- **Project covers:** real, locally stored screenshots in `public/assets/img/work/`:
  - `baukoyo-contractors.jpg`
  - `dream-designers.jpg`
  - `shayan-portfolio.jpg`
  - `amu-campus-hub.jpg`
  
  Screenshots are `2880 × 1800` (16:10 at 2×), JPEG quality ~82, displayed with `object-fit: cover` in 16:10 cards and 16:8 case-study covers. No external image URLs are used at runtime.

---

## 9. Motion

Motion is choreographed, short and purposeful. It never blocks reading, and all of it is disabled or reduced under `prefers-reduced-motion: reduce`.

| Moment | Behaviour |
| --- | --- |
| Page enter | `main` fades/slides up `10px` over `0.55s` with `--ease-out-quint` |
| Page-to-page | Native View Transitions: old page fades up `8px`, new page enters from `14px`, `0.38s` |
| Hero headline | Each line sits in an overflow mask and rises from `112%` over `1.05s` using `--ease-out-expo`, staggered |
| Axis Plot | Curve draws on load; nodes fade in; pointer adds a crosshair and readout |
| Scroll reveals | `[data-reveal]` starts at `opacity: 0` and `translateY(28px)`; reveals once via IntersectionObserver over `0.8s`; staggered with `--d` |
| Manifesto | Words fill from faint to full ink as the section scrolls through the viewport |
| Process rail | Progress indicator tracks the active step while scrolling |
| Hover micro-interactions | Arrow chips rotate `45deg`; cards lift/scaled image `1.045`; buttons lift `1px`; project titles turn cobalt |
| Menu | Overlay fades/scales in; links slide up with per-link stagger (`--i`) |

**Easing tokens**
```css
--ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1);
--ease-out-quint: cubic-bezier(0.22, 1, 0.36, 1);
--ease-reveal: cubic-bezier(0.25, 0.1, 0.25, 1);
--ease-material: cubic-bezier(0.4, 0, 0.2, 1);
```

**Reduced motion:** hero line animations, reveals, smooth scroll, plot drawing and page transitions are switched off or shortened in `@media (prefers-reduced-motion: reduce)`. Content must always be visible without animation.

---

## 10. Voice & content rules

- **Plain and specific.** Say what something is, who it is for and what happens next. Avoid buzzwords, filler superlatives and "revolutionary" language.
- **Honest proof.** Never invent clients, statistics, testimonials, awards or results. Portfolio case studies describe only what is visible and verifiable in the live project.
- **Show the trade-offs.** Service sections separate *what is included*, *optional add-ons* and *recurring costs*.
- **Labels do real work.** Demo project content is explicitly marked **Placeholder** in the interface. Contact email and social labels remain visible without placeholder badges; social links with placeholder URLs are inert.
- **Headline pattern:** a short point of view followed by a concrete promise — *"Built to move your business forward."*, *"Three axes. One direction."*, *"Work that moves businesses forward."*
- **Microcopy:** British spelling, second person ("you"), warm but efficient. Use the em dash sparingly for asides.

---

## 11. Accessibility standards

- Semantic landmarks: one `<header>`, `<nav aria-label="Primary">`, `<main id="main">`, `<footer>`; skip link to `#main` on every page.
- Every page has one `<h1>` and a logical heading order.
- Visible labels for all form fields; required fields use the native `required` attribute; errors are linked with `aria-describedby` and announced.
- Focus rings are never removed; focus uses cobalt on light, `#aab2ff` on dark.
- Tap targets are at least `44px`; the mobile menu is keyboard-trapped and `Escape` closes it.
- Decorative SVGs are `aria-hidden="true"`; icon-only controls carry text labels or `aria-label`.
- Motion respects `prefers-reduced-motion`.
- Colour is never the only carrier of meaning: active filters also use `aria-pressed`, placeholder project content carries a text label, errors carry text.

---

## 12. File map

| What | Where |
| --- | --- |
| Design tokens, all CSS | `public/assets/css/styles.css` |
| Fonts | `public/assets/fonts/archivo-latin.woff2`, `instrument-sans-latin.woff2` |
| Logo mark SVG, three copies per page | Inline in `public/*.html` (header, mobile menu, footer) |
| Favicon | `public/assets/img/favicon.svg` |
| Shared JS (icons, config, motion) | `public/assets/js/main.js` |
| Agency config (WhatsApp, email, socials) | `public/assets/js/config.js` |
| Services, projects, Why Axis, process | `public/assets/js/data.js` |
| Project screenshots | `public/assets/img/work/*.jpg` |

### Current contact configuration

- **WhatsApp:** `+91 74087 75410` → `wa.me/917408775410`
- **Email:** `hello@axiswebagency.example` — demo address shown without a placeholder badge or note
- **Socials:** Instagram, LinkedIn, X — labels remain visible; placeholder URLs are inert and have no badge
- **Contact form:** posts to `/api/contact`, stored in the Worker's D1 `DB` binding; optional forwarding via `CONTACT_WEBHOOK_URL`

---

## 13. Quick do / don't checklist

| Do | Don't |
| --- | --- |
| Use paper/ink as the base and cobalt only for action, active state or data | Flood sections with cobalt or add a second accent colour to the UI |
| Set display copy in Archivo, sentence case, tight tracking | Use Archivo for body copy or switch to a decorative serif |
| Use pill buttons and chips with `999px` radius | Mix square and rounded button styles |
| Let screenshots sit in rounded, hairline-bordered frames | Drop raw rectangular images onto the page or use external runtime image URLs |
| Mark placeholder project content in the interface | Present sample project details as real |
| Keep placeholder social URLs inert without labelling the contact links | Add Placeholder badges or a contact placeholder note |
| Keep sections generous and alternate paper/ink sheets | Cram more than one idea into a section |
| Respect reduced motion | Add autoplaying loops, parallax that hurts reading, or motion that can't be paused |

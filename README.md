# Adv. Nalina Durai — Personal Advocate Brand Website

A premium, bilingual (தமிழ் / English) personal branding website for an
independent advocate. Built with plain HTML, CSS and vanilla JavaScript —
no frameworks, no build step.

## Structure

```
index.html      All markup, content and SEO/schema metadata
style.css       Full design system (tokens, layout, components, animations)
script.js       Language switching, navigation, reveal/FAQ/micro-interactions
assets/
  favicon.svg             Custom "N + scale of justice" mark
  nalina-placeholder.svg  Fallback portrait (see note below)
README.md
```

## Running it

No build tools needed. Open `index.html` directly in a browser, or serve
the folder with any static server, e.g.:

```
npx serve .
```

or

```
python3 -m http.server
```

## About the portrait image

The brief asked for `assets/nalina.png`, but no photo was provided to this
project, so `index.html` points at `assets/nalina.png` and automatically
falls back to a designed placeholder (`assets/nalina-placeholder.svg`) if
that file is missing:

```html
<img src="assets/nalina.png" ... onerror="this.onerror=null;this.src='assets/nalina-placeholder.svg'">
```

**To finish the site, drop a real portrait photo in as `assets/nalina.png`**
(recommended: a well-lit, professional headshot/portrait, roughly 5:6
portrait aspect ratio, at least 1200×1440px). It will be picked up
automatically — no code changes needed.

## Language system

- Default language is தமிழ் (Tamil); English is the secondary language.
- Every translatable element carries both `data-ta` and `data-en`
  attributes; `script.js` swaps `textContent` between them.
- The chosen language is stored in `localStorage` under the key
  `advNalinaDurai:lang` and restored on the next visit.
- The **logo text stays in English** ("Adv. Nalina Durai") at all times,
  as specified.

## Content you'll likely want to personalize

- **Phone / email / WhatsApp number** — currently placeholder values
  (`+91 98765 43210`, `contact@advnalinadurai.com`) in the Hero badge,
  Consultation section and Contact section of `index.html`.
- **Canonical URL / OpenGraph URL** — currently
  `https://www.advnalinadurai.com/`, update to the real domain.
- **Schema.org `LegalService` block** — update phone/email/address once
  finalized (address was intentionally omitted per the brief: "No maps,
  no office photos").

## Design notes

- **Palette**: background `#FAFBFC`, surface `#FFFFFF`, primary deep
  emerald `#0B3D2E`, accent soft gold `#C9A66B`, secondary slate
  `#4B5563`, text `#14181A` — a deliberate departure from the typical
  "advocate blue."
- **Type**: Inter for English/Latin text and UI, Noto Sans Tamil for
  Tamil — both loaded from Google Fonts with `display=swap`.
- **Signature motif**: the scale-of-justice line mark doubles as the "N"
  in the logo, the favicon, the page loader, and the free-floating hero
  badge — the one recurring visual idea the whole site is built around,
  rather than decoration repeated for its own sake.
- Light theme only, per the brief — no dark mode toggle.

## Accessibility

- Semantic landmarks (`header`, `nav`, `main`, `section`, `footer`).
- Visible focus states on all interactive elements.
- Skip-to-content link.
- ARIA attributes on the hamburger menu, language switch and FAQ
  accordion (`aria-expanded`, `aria-controls`, `aria-pressed`, `role`).
- Respects `prefers-reduced-motion` (animations and smooth scroll are
  disabled for users who request it).

## SEO

- Descriptive `<title>` and meta description in Tamil + English.
- OpenGraph and Twitter card tags.
- `schema.org` `LegalService` structured data, with an explicit
  `disambiguatingDescription` noting this is an independent advocate's
  personal practice, not a law firm.
- Canonical URL tag (update to the real domain before publishing).

## Legal disclaimer

The footer disclaimer follows Bar Council of India guidance: the site
states it provides general information and contact details only, is not
legal advice, and does not solicit or advertise in a manner inconsistent
with those rules. Please have the final copy reviewed against current
Bar Council of India advertising rules before publishing.


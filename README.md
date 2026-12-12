# oosterpark39.nl

House guide for Oosterpark 39B & 39C (Amsterdam East). Static copy of the
original site, hosted on Cloudflare Pages.

## Structure

- `public/` – the website (HTML, CSS, fonts, images). Deployed as-is, no build step.
- `public/_gate/` – the password pages for the two apartment manuals.
- `functions/` – Cloudflare Pages Functions for the manual password check:
  - `api/manual-unlock.js` checks the password and sets a cookie.
  - `manual/[apartment].js` shows the manual when unlocked, otherwise the password page.
  - `_lib/manuals.js` holds the manual content (not public).

## Cloudflare Pages settings

- Framework preset: None
- Build command: (empty)
- Build output directory: `public`
- Environment variables (Production, as encrypted secrets):
  - `MANUAL_PASSWORD_39B`
  - `MANUAL_PASSWORD_39C`
  - `MANUAL_COOKIE_SECRET` (any long random string)

## Local preview

    npx wrangler pages dev public

with a `.dev.vars` file containing the three variables above.

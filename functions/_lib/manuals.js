// The full HTML of each apartment manual, served only after the right
// password is entered. It lives here (in a Function) and not in /public,
// so it is never downloadable without unlocking.
//
// TODO: paste the real manual content for each apartment.
const placeholder = (apt) => `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"/>
<meta name="viewport" content="width=device-width, initial-scale=1"/>
<link rel="stylesheet" href="/_next/static/css/index.BYPSuxhs.css"/>
<title>Apartment ${apt} manual — Oosterpark</title></head>
<body><main class="password-gate"><div class="password-gate-card">
<span class="password-gate-mark">O</span><p class="eyebrow">Apartment ${apt}</p>
<h1>Manual<br/><em>coming soon.</em></h1>
<p class="password-gate-copy">The content of this manual still has to be moved over.</p>
<a class="manual-back" href="/">← Welcome guide</a></div></main></body></html>`;

export const MANUALS = {
  "39b": placeholder("39B"),
  "39c": placeholder("39C"),
};

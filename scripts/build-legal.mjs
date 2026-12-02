// Genera privacy.html, terms.html, cookie.html, eula.html da data/legal.json.
// Un solo template, chrome condiviso (tema, lingua, header): niente copie da mantenere.
// Uso: node scripts/build-legal.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const data = JSON.parse(readFileSync(join(ROOT, 'data/legal.json'), 'utf8'));

const FAVICON = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='14' fill='%230B0F14'/%3E%3Cpath d='M32 14a5 5 0 0 0-5 5v12a5 5 0 0 0 10 0V19a5 5 0 0 0-5-5z' fill='%2334D399'/%3E%3Cpath d='M22 31a10 10 0 0 0 20 0h-3.4a6.6 6.6 0 0 1-13.2 0z' fill='%2334D399'/%3E%3Crect x='14' y='46' width='36' height='3.5' rx='1.75' fill='%23E5E7EB'/%3E%3C/svg%3E";

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function page(slug, doc) {
  const title = doc.title.it;
  const sections = doc.sections.map((s) => `
        <section>
          <h2 data-it="${esc(s.h.it)}" data-en="${esc(s.h.en)}">${esc(s.h.it)}</h2>
          <p data-it="${esc(s.p.it)}" data-en="${esc(s.p.en)}">${esc(s.p.it)}</p>
        </section>`).join('\n');

  return `<!doctype html>
<html lang="it">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Testimone — ${esc(title)}</title>
  <meta name="description" content="Testimone: ${esc(title)} (italiano e inglese)." />
  <meta name="robots" content="index,follow" />
  <meta name="theme-color" content="#0B0F14" />
  <link rel="icon" href="${FAVICON}" />
  <link rel="stylesheet" href="css/tokens.css" />
  <link rel="stylesheet" href="css/theme.css" />
  <link rel="stylesheet" href="css/styles.css" />
  <script>
    (function () {
      try {
        var t = localStorage.getItem('testimone.theme');
        if (t !== 'light' && t !== 'dark') {
          t = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
        }
        document.documentElement.setAttribute('data-theme', t);
      } catch (e) {}
    })();
  </script>
</head>
<body>
<header class="nav nav-legal">
  <div class="wrap nav-inner">
    <a class="brand" href="index.html" aria-label="Testimone">
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <rect width="64" height="64" rx="14" fill="#0B0F14"/>
        <path d="M32 14a5 5 0 0 0-5 5v12a5 5 0 0 0 10 0V19a5 5 0 0 0-5-5z" fill="#34D399"/>
        <path d="M22 31a10 10 0 0 0 20 0h-3.4a6.6 6.6 0 0 1-13.2 0z" fill="#34D399"/>
        <rect x="14" y="46" width="36" height="3.5" rx="1.75" fill="#E5E7EB"/>
      </svg>
      Testimone
    </a>
    <nav class="nav-links" aria-label="Sezioni">
      <a href="index.html" data-it="Home" data-en="Home">Home</a>
      <a href="privacy.html" data-it="Privacy" data-en="Privacy">Privacy</a>
      <a href="terms.html" data-it="Termini" data-en="Terms">Termini</a>
      <a href="cookie.html" data-it="Cookie" data-en="Cookies">Cookie</a>
      <a href="eula.html" data-it="Licenza" data-en="License">Licenza</a>
    </nav>
    <div class="nav-actions">
      <select class="lang-select" data-lang-select aria-label="Lingua"></select>
      <button class="theme-toggle" data-theme-toggle type="button" aria-label="Cambia tema">
        <svg class="icon-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>
        <svg class="icon-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 12.8A8.5 8.5 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>
      </button>
    </div>
  </div>
</header>

<main class="wrap legal">
  <h1 data-it="${esc(title)}" data-en="${esc(doc.title.en)}">${esc(title)}</h1>
  <p class="legal-updated" data-it="Aggiornata il ${esc(data.updated)}" data-en="Updated on ${esc(data.updated)}">Aggiornata il ${esc(data.updated)}</p>
${sections}
  <p class="legal-contact" data-it="Contatti: repository ufficiale github.com/UmbertoDiP/Testimone (Issues)." data-en="Contact: official repository github.com/UmbertoDiP/Testimone (Issues).">
    Contatti: repository ufficiale github.com/UmbertoDiP/Testimone (Issues).
  </p>
</main>

<footer>
  <div class="wrap foot">
    <div data-it="Testimone e' un progetto open source. La registrazione di conversazioni puo' richiedere il consenso di tutte le parti: verifica le regole del tuo Paese."
         data-en="Testimone is an open source project. Recording conversations may require all-party consent: check the rules of your country.">
      Testimone e' un progetto open source. La registrazione di conversazioni puo' richiedere il consenso di tutte le parti: verifica le regole del tuo Paese.
    </div>
    <div class="foot-links">
      <a href="index.html" data-it="Home" data-en="Home">Home</a> ·
      <a href="privacy.html" data-it="Privacy" data-en="Privacy">Privacy</a> ·
      <a href="terms.html" data-it="Termini" data-en="Terms">Termini</a> ·
      <a href="cookie.html" data-it="Cookie" data-en="Cookies">Cookie</a> ·
      <a href="eula.html" data-it="Licenza" data-en="License">Licenza</a>
    </div>
    <div>© <span id="year"></span> Testimone</div>
  </div>
</footer>

<script src="assets/js/chrome.js"></script>
</body>
</html>
`;
}

for (const [slug, doc] of Object.entries(data.docs)) {
  const file = slug === 'terms' ? 'terms.html' : slug === 'privacy' ? 'privacy.html' : `${slug}.html`;
  writeFileSync(join(ROOT, file), page(slug, doc), 'utf8');
  console.log('scritto', file);
}

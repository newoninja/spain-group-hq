// Writes index.html, privacy.html, terms.html and 404.html (Vite entry points) from shared parts.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { rule, underline, frame, wires, circled, arrow, titleBlock, icons } from './rough-art.mjs';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (p) => fs.readFileSync(path.join(root, p), 'utf8');
const SITE = 'https://spaingrouphq.com';
const EMAIL = 'contact@spaingrouphq.com';
const EMAIL_ALT = 'owen@spaingrouphq.com';
const UPDATED = 'September 18, 2026';

const lockup = read('src/assets/logo-horizontal-navy.svg').replace('<svg ', '<svg class="logo" ');
const sealWhite = read('src/assets/seal-white.svg');

// ---------- shared ----------
const head = ({ title, description, pathName }) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${description}">
<link rel="canonical" href="${SITE}${pathName}">
<meta name="theme-color" content="#0B1F3F">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Spain Group Holdings, LLC">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:url" content="${SITE}${pathName}">
<meta property="og:image" content="${SITE}/og.png">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<script>document.documentElement.classList.add('js')</script>
<script type="module" src="/src/main.ts"></script>
</head>`;

const nav = (home) => `<header class="nav"><div class="nav-in"><a class="brand" href="/" aria-label="Spain Group Holdings, home">${lockup}</a>
<nav aria-label="Primary"><a href="${home ? '' : '/'}#company">Company</a><a href="${home ? '' : '/'}#portfolio">Portfolio</a><a href="${home ? '' : '/'}#model">Model</a><a class="nav-cta" href="${home ? '' : '/'}#contact">Contact</a></nav></div></header>`;

const footer = `<footer class="foot">
  <div class="foot-grid">
    <div><div class="foot-name">Spain Group Holdings, LLC</div><div>A North Carolina limited liability company</div></div>
    <div><div class="foot-label">Headquarters</div><div>Charlotte, North Carolina</div></div>
    <div><div class="foot-label">Contact</div><div><a href="mailto:${EMAIL}">${EMAIL}</a></div><div class="foot-founder">Founded by <a href="https://owenspain.com" rel="me noopener">Owen Spain</a></div></div>
  </div>
  <div class="foot-base"><div>&copy; 2026 Spain Group Holdings, LLC. All rights reserved.</div>
  <div class="foot-links"><a href="/privacy">Privacy Policy</a><a href="/terms">Terms of Service</a></div></div>
</footer>`;

// ---------- home ----------
const jsonLd = JSON.stringify({
  '@context': 'https://schema.org', '@type': 'Organization',
  name: 'Spain Group Holdings, LLC', legalName: 'Spain Group Holdings, LLC', url: SITE,
  description: 'Private holding and operating company with interests across technology, digital platforms, commerce, real estate, and long-term ventures.',
  logo: `${SITE}/apple-touch-icon.png`, email: EMAIL, founder: { '@type': 'Person', name: 'Owen Spain', url: 'https://owenspain.com' },
  address: { '@type': 'PostalAddress', addressLocality: 'Charlotte', addressRegion: 'NC', addressCountry: 'US' },
});

const GOLD = '#B08D57';
const holding = (seed, art, title, text) => `<li class="holding">${frame(seed, { w: 380, h: 330 })}${art}<h3>${title}</h3><p>${text}</p></li>`;
const step = (seed, n, title, text) => `<li><span class="ring-wrap">${circled(seed)}<span class="numeral">${n}</span></span><h3>${title}</h3><p>${text}</p></li>`;

const home = `${head({
  title: 'Spain Group Holdings, LLC',
  description: 'Spain Group Holdings, LLC is a private holding and operating company with interests across technology, digital platforms, commerce, real estate, and long-term ventures. Headquartered in Charlotte, North Carolina.',
  pathName: '/',
})}
<body>
<a class="skip" href="#main">Skip to content</a>
${nav(true)}
<main id="main">
  <section class="hero">
    <div class="hero-stage">
      <figure class="sketch">
        <canvas role="img" aria-label="A pencil sketch, drawn line by line: a freight train on a long horizon line, running toward a city skyline"></canvas>
        <img class="sketch-fallback" src="/img/charlotte-hero.jpg" width="1600" height="1100" alt="A city skyline at dusk, seen across a rail yard">
        <button class="sketch-replay" type="button" hidden><span aria-hidden="true">&#8635;</span> Draw it again</button>
      </figure>
      <div class="hero-copy">
        <p class="place hand">Private holding company</p>
        <h1>Spain Group <span class="nowrap">Holdings, LLC</span></h1>
        <p class="lede">Private holding and operating company with interests across technology, digital platforms, commerce, real estate, and long-term ventures.</p>
        <div class="hero-actions"><a class="cta" href="mailto:${EMAIL}">Email the company</a><a class="text-link" href="#portfolio">What the company holds</a></div>
      </div>
    </div>
  </section>

  <section class="facts-wrap draw">
    ${rule(21)}
    <dl class="facts">
      <div><dt>Legal entity</dt><dd>Limited liability company</dd></div>
      <div><dt>Jurisdiction</dt><dd>North Carolina</dd></div>
      <div><dt>Ownership</dt><dd>Privately held</dd></div>
      <div><dt>Headquarters</dt><dd>Charlotte, NC</dd></div>
    </dl>
  </section>

  <section class="about" id="company">
    <div class="about-label draw">${rule(22, GOLD, 170)}<h2 class="label">The company</h2></div>
    <p class="statement reveal">Spain Group Holdings, LLC is the central parent entity for a group of operating businesses. It owns the intellectual property, runs the brands, and holds long-term interests across technology, commerce, real estate, and services, with shared direction across the whole portfolio.</p>
    <p class="motto draw"><span>Built, operated and held under one entity.</span>${underline(24, GOLD)}</p>
  </section>

  <section class="portfolio" id="portfolio">
    <header class="sec-head reveal"><p class="hand">Fig. 1, how the company is put together</p><h2>Portfolio and focus areas</h2></header>
    <div class="tree draw">
      <div class="parent">${frame(25, { fill: '#0B1F3F', solid: true, w: 420, h: 96 })}<span class="seal">${sealWhite}</span><span><strong>Spain Group Holdings, LLC</strong><em>Parent entity</em></span></div>
      ${wires(23, 5)}
      <ul class="holdings">
        ${holding(31, icons.ai(), 'Software and AI systems', 'Proprietary SaaS development, automated voice workflows, and API infrastructure.')}
        ${holding(32, icons.infra(), 'Digital infrastructure', 'Web platform operations, custom CRM builds, and database architecture.')}
        ${holding(34, icons.trade(), 'Commerce and trade', 'Sales of goods and equipment through the company’s operating brands.')}
        ${holding(35, icons.estate(), 'Real estate', 'Residential property held and leased for the long term.')}
        ${holding(33, icons.hold(), 'Strategic holdings', 'Long-term founder equity, venture incubation, and specialized contracting.')}
      </ul>
    </div>
  </section>

  <section class="model" id="model">
    <header class="sec-head reveal"><p class="hand">Fig. 2, the operating model</p><h2>How the company operates</h2></header>
    <ol class="steps draw">
      ${step(41, 'I', 'Build', 'New products and lines of business are developed and launched in-house.')}
      <li class="between" aria-hidden="true">${arrow(51)}</li>
      ${step(42, 'II', 'Operate', 'Each brand runs on shared infrastructure and standards under one parent.')}
      <li class="between" aria-hidden="true">${arrow(52)}</li>
      ${step(43, 'III', 'Hold', 'The parent retains the intellectual property and equity for the long term.')}
    </ol>
  </section>

  <section class="contact" id="contact">
    <div class="contact-in">
      <div class="contact-copy">
        <h2>Contact and inquiries</h2>
        <p>For corporate inquiries, venture partnerships, or administrative matters, please reach out via email.</p>
        <a class="mail" href="mailto:${EMAIL}">${EMAIL}</a>
        <p class="alt">Founder and managing member: <a href="https://owenspain.com" rel="me noopener">Owen Spain, owenspain.com</a></p>
        <a class="cta" href="mailto:${EMAIL}">Email the company</a>
      </div>
      <div class="title-block draw" aria-hidden="true">${titleBlock(61)}
        <div class="tb-row tb-name">Spain Group Holdings, LLC</div>
        <div class="tb-row hand">Corporate inquiries</div>
        <div class="tb-split"><span class="hand">Charlotte, North Carolina</span><span class="hand">Sheet 01</span></div>
      </div>
    </div>
  </section>
</main>
${footer}
<script type="application/ld+json">${jsonLd}</script>
</body></html>`;

// ---------- legal ----------
const legal = ({ title, pathName, description, body, updated = true }) => `${head({ title: `${title} | Spain Group Holdings, LLC`, description, pathName })}
<body class="legal">
<a class="skip" href="#main">Skip to content</a>
${nav(false)}
<main id="main" class="doc">
  <h1>${title}</h1>
  ${updated ? `<p class="updated">Last updated ${UPDATED}</p>` : ''}
  ${body}
</main>
${footer}
</body></html>`;

const pages = {
  'index.html': home,
  'privacy.html': legal({ title: 'Privacy Policy', pathName: '/privacy', description: 'How Spain Group Holdings, LLC handles information collected through spaingrouphq.com.', body: read('content/privacy.html') }),
  'terms.html': legal({ title: 'Terms of Service', pathName: '/terms', description: 'Terms that govern use of spaingrouphq.com, the website of Spain Group Holdings, LLC.', body: read('content/terms.html') }),
  '404.html': legal({ title: 'Page not found', pathName: '/404', description: 'This page does not exist.', updated: false, body: '<p>That address does not match a page on this site. <a href="/">Return to the home page.</a></p>' }),
};
for (const [file, html] of Object.entries(pages)) fs.writeFileSync(path.join(root, file), html);

fs.writeFileSync(path.join(root, 'public/robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);
fs.writeFileSync(path.join(root, 'public/sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${['/', '/privacy', '/terms'].map((p) => `  <url><loc>${SITE}${p}</loc><lastmod>2026-09-18</lastmod></url>`).join('\n')}\n</urlset>\n`);
console.log('pages:', Object.keys(pages).join(', '));

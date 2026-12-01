// Writes index.html, privacy.html, terms.html and 404.html (Vite entry points) from shared parts.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { skyline, vignettes } from './engrave.mjs';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (p) => fs.readFileSync(path.join(root, p), 'utf8');
const SITE = 'https://spaingrouphq.com';
const EMAIL = 'contact@spaingrouphq.com';
const UPDATED = 'December 1, 2026';
const OWEN = 'https://owenspain.com';

const lockup = read('src/assets/logo-horizontal-navy.svg').replace('<svg ', '<svg class="logo" ').replace('role="img" aria-label="Spain Group Holdings"', 'aria-hidden="true" focusable="false"');
const sealWhite = read('src/assets/seal-white.svg').replace('<svg ', '<svg class="seal" ').replace('role="img" aria-label="Spain Group Holdings"', 'aria-hidden="true" focusable="false"');

// ---------- shared ----------
const head = ({ title, description, pathName, noindex = false }) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${description}">
${noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${SITE}${pathName}">`}
<meta name="theme-color" content="#0B1F3F">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Spain Group Holdings, LLC">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:url" content="${SITE}${pathName}">
<meta property="og:image" content="${SITE}/og.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<script>document.documentElement.classList.add('js')</script>
<script type="module" src="/src/main.ts"></script>
</head>`;

const links = [['company', 'Company'], ['portfolio', 'Portfolio'], ['model', 'Model'], ['contact', 'Contact']];

const header = (home) => {
  const pre = home ? '' : '/';
  return `<header class="hdr">
  <div class="hdr-in">
    <a class="brand" href="/" aria-label="Spain Group Holdings, home">${lockup}</a>
    <nav class="hdr-nav" aria-label="Primary">${links.map(([id, t]) => `<a href="${pre}#${id}">${t}</a>`).join('')}</nav>
    <button class="menu-btn" type="button" aria-expanded="false" aria-controls="menu"><span class="menu-btn-label">Menu</span><span class="bars" aria-hidden="true"><i></i><i></i></span></button>
  </div>
</header>
<div class="menu" id="menu" role="dialog" aria-modal="true" aria-label="Menu" hidden>
  <nav aria-label="Menu">
    <ol>${links.map(([id, t], i) => `<li style="--i:${i}"><a href="${pre}#${id}"><span class="mn" aria-hidden="true">${['I', 'II', 'III', 'IV'][i]}</span>${t}</a></li>`).join('')}</ol>
  </nav>
  <div class="menu-foot"><a href="mailto:${EMAIL}">${EMAIL}</a><a href="${OWEN}" rel="me noopener">owenspain.com</a></div>
</div>`;
};

const footer = `<footer class="foot">
  <div class="foot-in">
    <div class="foot-id">${sealWhite}<div><p class="foot-name">Spain Group Holdings, LLC</p><p>A North Carolina limited liability company</p></div></div>
    <dl class="foot-cols">
      <div><dt>Headquarters</dt><dd>Charlotte, North Carolina</dd></div>
      <div><dt>Contact</dt><dd><a href="mailto:${EMAIL}">${EMAIL}</a></dd></div>
      <div><dt>Founder</dt><dd><a href="${OWEN}" rel="me noopener">Owen Spain</a></dd></div>
    </dl>
  </div>
  <div class="foot-base"><p>&copy; 2026 Spain Group Holdings, LLC. All rights reserved.</p>
  <nav class="foot-links" aria-label="Legal"><a href="/privacy">Privacy Policy</a><a href="/terms">Terms of Service</a></nav></div>
</footer>`;

// ---------- home ----------
const jsonLd = JSON.stringify({
  '@context': 'https://schema.org', '@type': 'Organization',
  name: 'Spain Group Holdings, LLC', legalName: 'Spain Group Holdings, LLC', url: SITE,
  description: 'Private holding and operating company with interests across technology, digital platforms, commerce, real estate, and long-term ventures.',
  logo: `${SITE}/apple-touch-icon.png`, email: EMAIL, foundingDate: '2026', founder: { '@type': 'Person', name: 'Owen Spain', url: OWEN },
  address: { '@type': 'PostalAddress', addressLocality: 'Charlotte', addressRegion: 'NC', addressCountry: 'US' },
});

const holdings = [
  ['I', 'software', 'Software and AI systems', 'Proprietary SaaS development, automated voice workflows, and API infrastructure.'],
  ['II', 'infrastructure', 'Digital infrastructure', 'Web platform operations, custom CRM builds, and database architecture.'],
  ['III', 'commerce', 'Commerce and trade', 'Sales of goods and equipment through the company’s operating brands.'],
  ['IV', 'estate', 'Real estate', 'Residential property held and leased for the long term.'],
  ['V', 'holdings', 'Strategic holdings', 'Long-term founder equity, venture incubation, and specialized contracting.'],
];

const steps = [
  ['I', 'Build', 'New products and lines of business are developed and launched in-house.'],
  ['II', 'Operate', 'Each brand runs on shared infrastructure and standards under one parent.'],
  ['III', 'Hold', 'The parent retains the intellectual property and equity for the long term.'],
];

const home = `${head({
  title: 'Spain Group Holdings, LLC',
  description: 'Spain Group Holdings, LLC is a private holding and operating company with interests across technology, digital platforms, commerce, real estate, and long-term ventures. Headquartered in Charlotte, North Carolina.',
  pathName: '/',
})}
<body class="home">
<a class="skip" href="#main">Skip to content</a>
${header(true)}
<main id="main">
  <section class="hero" aria-labelledby="hero-title">
    <div class="hero-copy">
      <p class="eyebrow">Private holding company<span class="sep" aria-hidden="true"></span><span class="nowrap">Charlotte, North Carolina</span></p>
      <h1 id="hero-title">Spain Group <span class="nowrap">Holdings</span></h1>
      <p class="lede">Private holding and operating company with interests across technology, digital platforms, commerce, real estate, and long-term ventures.</p>
      <div class="hero-acts"><a class="btn btn-light" href="mailto:${EMAIL}">Email the company</a><a class="tl tl-light" href="#portfolio">What the company holds</a></div>
    </div>
    <figure class="hero-art">${skyline({ id: 'k' })}</figure>
  </section>

  <section class="company" id="company" aria-labelledby="company-title">
    <div class="wrap">
      <div class="sec-label rv"><span class="rule" aria-hidden="true"></span><h2 id="company-title" class="label">The company</h2></div>
      <p class="statement rv">The central parent entity for a group of operating businesses.</p>
      <p class="support rv">It owns the intellectual property, runs the brands, and holds long-term interests across technology, commerce, real estate, and services, with shared direction across the whole portfolio.</p>
      <dl class="facts rv">
        <div><dt>Legal entity</dt><dd>Limited liability company</dd></div>
        <div><dt>Jurisdiction</dt><dd>North Carolina</dd></div>
        <div><dt>Organized</dt><dd>September 2026</dd></div>
        <div><dt>Ownership</dt><dd>Privately held</dd></div>
        <div><dt>Headquarters</dt><dd>Charlotte, NC</dd></div>
      </dl>
    </div>
  </section>

  <section class="portfolio" id="portfolio" aria-labelledby="portfolio-title">
    <div class="wrap">
      <header class="sec-head rv"><p class="eyebrow">Fig. 1<span class="sep" aria-hidden="true"></span>How the company is put together</p><h2 id="portfolio-title">Portfolio and focus areas</h2></header>
      <div class="org" data-build>
        <div class="org-parent"><span class="node">${sealWhite}<span><strong>Spain Group Holdings, LLC</strong><em>Parent entity</em></span></span></div>
        <span class="org-trunk" aria-hidden="true"></span>
        <ol class="org-kids">
          ${holdings.map(([n, key, title, text], i) => `<li style="--i:${i}"><span class="org-drop" aria-hidden="true"></span>${vignettes[key]()}<span class="num" aria-hidden="true">${n}</span><h3>${title}</h3><p>${text}</p></li>`).join('\n          ')}
        </ol>
      </div>
    </div>
  </section>

  <section class="model" id="model" aria-labelledby="model-title">
    <div class="wrap">
      <header class="model-head rv"><p class="eyebrow">Fig. 2<span class="sep" aria-hidden="true"></span>The operating model</p><h2 id="model-title">Built, operated and held under one entity.</h2></header>
      <ol class="steps" data-build>
        ${steps.map(([n, t, d], i) => `<li style="--i:${i}"><span class="step-n" aria-hidden="true">${n}</span><h3>${t}</h3><p>${d}</p></li>`).join('\n        ')}
      </ol>
    </div>
  </section>

  <section class="contact" id="contact" aria-labelledby="contact-title">
    <div class="wrap contact-in">
      <div class="contact-copy rv">
        <p class="eyebrow">Corporate inquiries</p>
        <h2 id="contact-title">Contact and inquiries</h2>
        <p>For corporate inquiries, venture partnerships, or administrative matters, please reach out via email.</p>
      </div>
      <div class="contact-act rv">
        <a class="mail" href="mailto:${EMAIL}">contact@<wbr>spaingrouphq.com</a>
        <div class="contact-row"><a class="btn" href="mailto:${EMAIL}">Email the company</a><button class="btn btn-quiet" type="button" data-copy="${EMAIL}">Copy address</button><span class="copy-note" role="status" aria-live="polite"></span></div>
        <p class="founder">Founder and managing member: <a href="${OWEN}" rel="me noopener">Owen Spain</a></p>
      </div>
    </div>
  </section>
</main>
${footer}
<script type="application/ld+json">${jsonLd}</script>
</body></html>`;

// ---------- legal ----------
const slug = (s) => s.toLowerCase().replace(/&[a-z]+;/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
function withToc(html) {
  const toc = [];
  const body = html.replace(/<h2>(.*?)<\/h2>/g, (_, t) => { const id = slug(t); toc.push([id, t]); return `<h2 id="${id}">${t}</h2>`; });
  return { body, toc };
}

const legal = ({ title, pathName, description, content }) => {
  const { body, toc } = withToc(content);
  return `${head({ title: `${title} | Spain Group Holdings, LLC`, description, pathName })}
<body class="legal">
<a class="skip" href="#main">Skip to content</a>
${header(false)}
<main id="main">
  <section class="doc-hero">
    <div class="wrap"><p class="eyebrow">Spain Group Holdings, LLC</p><h1>${title}</h1><p class="updated">Last updated ${UPDATED}</p></div>
    <figure class="hero-art hero-art-short">${skyline({ id: 'k', label: 'A line engraving of the Charlotte skyline' })}</figure>
  </section>
  <div class="wrap doc-grid">
    <nav class="toc" aria-label="On this page"><p class="toc-title">On this page</p><ol>${toc.map(([id, t]) => `<li><a href="#${id}">${t}</a></li>`).join('')}</ol></nav>
    <article class="doc">${body}</article>
  </div>
</main>
${footer}
</body></html>`;
};

const notFound = `${head({ title: 'Page not found | Spain Group Holdings, LLC', description: 'This page does not exist.', pathName: '/404', noindex: true })}
<body class="nf">
<a class="skip" href="#main">Skip to content</a>
${header(false)}
<main id="main">
  <section class="hero hero-nf" aria-labelledby="nf-title">
    <div class="hero-copy">
      <p class="eyebrow">Error 404</p>
      <h1 id="nf-title">Page not found</h1>
      <p class="lede">That address does not match a page on this site.</p>
      <div class="hero-acts"><a class="btn btn-light" href="/">Return to the home page</a><a class="tl tl-light" href="mailto:${EMAIL}">Email the company</a></div>
    </div>
    <figure class="hero-art">${skyline({ id: 'k' })}</figure>
  </section>
</main>
${footer}
</body></html>`;

const pages = {
  'index.html': home,
  'privacy.html': legal({ title: 'Privacy Policy', pathName: '/privacy', description: 'How Spain Group Holdings, LLC handles information collected through spaingrouphq.com.', content: read('content/privacy.html') }),
  'terms.html': legal({ title: 'Terms of Service', pathName: '/terms', description: 'Terms that govern use of spaingrouphq.com, the website of Spain Group Holdings, LLC.', content: read('content/terms.html') }),
  '404.html': notFound,
};
for (const [file, html] of Object.entries(pages)) fs.writeFileSync(path.join(root, file), html);

fs.writeFileSync(path.join(root, 'public/robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);
fs.writeFileSync(path.join(root, 'public/sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${['/', '/privacy', '/terms'].map((p) => `  <url><loc>${SITE}${p}</loc><lastmod>2026-12-01</lastmod></url>`).join('\n')}\n</urlset>\n`);
console.log('pages:', Object.keys(pages).join(', '));

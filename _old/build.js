// Static site generator for spaingrouphq.com. No dependencies.
//   node build.js   -> writes ./dist
const fs = require('fs');
const path = require('path');

const SRC = path.join(__dirname, 'src');
const DIST = path.join(__dirname, 'dist');
const SITE = 'https://spaingrouphq.com';
const YEAR = 2026;
const EMAIL = 'contact@spaingrouphq.com';
const EMAIL_ALT = 'owen@spaingrouphq.com';
const UPDATED = 'September 18, 2026';

const read = (p) => fs.readFileSync(path.join(SRC, p), 'utf8');
const css = read('styles.css');
const lockup = read('assets/logo-horizontal-navy.svg').replace('<svg ', '<svg class="logo" ');

const head = ({ title, description, pathName }) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${description}">
<link rel="canonical" href="${SITE}${pathName}">
<meta name="theme-color" content="#FFFFFF">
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
<link rel="preload" href="/fonts/marcellus-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/archivo-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>
<style>${css}</style>
</head>`;

const nav = (home) => `<header class="nav"><a class="brand" href="/" aria-label="Spain Group Holdings, home">${lockup}</a>
<nav aria-label="Primary"><a href="${home ? '' : '/'}#overview">Overview</a><a href="${home ? '' : '/'}#focus">Focus</a><a href="${home ? '' : '/'}#contact">Contact</a></nav></header>`;

const footer = `<footer class="foot">
  <div class="foot-grid">
    <div><div class="foot-name">Spain Group Holdings, LLC</div><div>A North Carolina limited liability company</div></div>
    <div><div class="foot-label">Operating locations</div><div>Charlotte, NC<span class="bar" aria-hidden="true"></span>Miami, FL</div></div>
    <div><div class="foot-label">Contact</div><div><a href="mailto:${EMAIL}">${EMAIL}</a></div></div>
  </div>
  <div class="foot-base"><div>&copy; ${YEAR} Spain Group Holdings, LLC. All rights reserved.</div>
  <div class="foot-links"><a href="/privacy">Privacy Policy</a><a href="/terms">Terms of Service</a></div></div>
</footer>`;

const jsonLd = JSON.stringify({
  '@context': 'https://schema.org', '@type': 'Organization',
  name: 'Spain Group Holdings, LLC', legalName: 'Spain Group Holdings, LLC', url: SITE,
  logo: `${SITE}/apple-touch-icon.png`, email: EMAIL, founder: { '@type': 'Person', name: 'Owen Spain' },
  address: { '@type': 'PostalAddress', addressLocality: 'Charlotte', addressRegion: 'NC', addressCountry: 'US' },
});

const home = () => `${head({
  title: 'Spain Group Holdings, LLC',
  description: 'Spain Group Holdings, LLC is a private holding and operating company for software systems, AI infrastructure, and digital platforms. Charlotte, NC and Miami, FL.',
  pathName: '/',
})}
<body>
<a class="skip" href="#main">Skip to content</a>
${nav(true)}
<main id="main">
  <section class="hero">
    <div class="hero-in">
      <div class="hero-copy">
        <h1>Spain Group Holdings, <span class="nowrap">LLC</span></h1>
        <p class="lede">Private holding and operating company focused on scalable software systems, AI infrastructure, and digital platforms.</p>
        <a class="cta" href="mailto:${EMAIL}">Email the company</a>
      </div>
      <aside class="facts" aria-label="Company details">
        <dl>
          <div><dt>Legal entity</dt><dd>Spain Group Holdings, LLC</dd></div>
          <div><dt>Entity type</dt><dd>Limited liability company</dd></div>
          <div><dt>Jurisdiction</dt><dd>North Carolina, United States</dd></div>
          <div><dt>Ownership</dt><dd>Privately held</dd></div>
          <div><dt>Offices</dt><dd>Charlotte, NC and Miami, FL</dd></div>
        </dl>
      </aside>
    </div>
  </section>

  <section class="band" id="overview">
    <h2>Overview</h2>
    <div class="prose">
      <p>Spain Group Holdings, LLC serves as the central parent entity managing proprietary software IP, venture holdings, and automated technology deployments.</p>
      <p>We incubate internal platforms and provide strategic technical direction across our portfolio of digital brands.</p>
    </div>
  </section>

  <section class="band" id="focus">
    <h2>Portfolio and focus areas</h2>
    <div class="cols">
      <article><h3>Software and AI systems</h3><p>Proprietary SaaS development, automated voice workflows, and API infrastructure.</p></article>
      <article><h3>Digital infrastructure</h3><p>Web platform operations, custom CRM builds, and database architecture.</p></article>
      <article><h3>Strategic holdings</h3><p>Long-term founder equity, venture incubation, and specialized contracting.</p></article>
    </div>
  </section>

  <section class="band contact" id="contact">
    <h2>Contact and inquiries</h2>
    <div class="prose">
      <p>For corporate inquiries, venture partnerships, or administrative matters, please reach out via email.</p>
      <p class="mail"><a href="mailto:${EMAIL}">${EMAIL}</a></p>
      <p class="mail-alt">Direct to the managing member: <a href="mailto:${EMAIL_ALT}">${EMAIL_ALT}</a></p>
    </div>
  </section>
</main>
${footer}
<script type="application/ld+json">${jsonLd}</script>
</body></html>`;

const legal = ({ title, pathName, description, body }) => `${head({ title: `${title} | Spain Group Holdings, LLC`, description, pathName })}
<body class="legal">
<a class="skip" href="#main">Skip to content</a>
${nav(false)}
<main id="main" class="doc">
  <h1>${title}</h1>
  <p class="updated">Last updated ${UPDATED}</p>
  ${body}
</main>
${footer}
</body></html>`;

const privacy = () => legal({
  title: 'Privacy Policy', pathName: '/privacy',
  description: 'How Spain Group Holdings, LLC handles information collected through spaingrouphq.com.',
  body: `
<p>This policy explains how Spain Group Holdings, LLC (“we,” “us”) handles information in connection with spaingrouphq.com (the “Site”). The Site is an informational website for a private company. It has no accounts, no checkout, and no advertising.</p>
<h2>Information we collect</h2>
<p><strong>Information you send us.</strong> If you email us, we receive your email address, your name if you include it, and whatever you write in the message.</p>
<p><strong>Technical information.</strong> Our hosting provider, Google Firebase Hosting, automatically logs standard request data such as IP address, browser type, pages requested, and the date and time of each request. We use it to keep the Site secure and working.</p>
<p>The Site does not set advertising or tracking cookies and does not use third-party analytics.</p>
<h2>How we use information</h2>
<p>We use information to respond to inquiries, to operate and secure the Site, to keep business records, and to meet legal obligations. We do not sell personal information, and we do not share it for advertising.</p>
<h2>When we share information</h2>
<p>We share information only with service providers that host the Site or deliver our email, with professional advisers, and with authorities when the law requires it or when needed to protect our rights. Each may process information only for those purposes.</p>
<h2>Retention</h2>
<p>We keep correspondence for as long as it is needed for the purpose it was sent and for our business records. Hosting logs are retained by our provider under its own retention schedule.</p>
<h2>Your choices</h2>
<p>You may ask us to access, correct, or delete personal information we hold about you by emailing <a href="mailto:${EMAIL}">${EMAIL}</a>. We will respond as required by the law that applies to you.</p>
<h2>Children</h2>
<p>The Site is intended for business audiences and is not directed to children under 13. We do not knowingly collect personal information from children.</p>
<h2>Security</h2>
<p>The Site is served only over encrypted connections. No method of transmission or storage is completely secure, and we cannot guarantee absolute security.</p>
<h2>Changes</h2>
<p>We may update this policy. The date at the top shows when it was last revised.</p>
<h2>Contact</h2>
<p>Spain Group Holdings, LLC, Charlotte, North Carolina. Email <a href="mailto:${EMAIL}">${EMAIL}</a>.</p>`,
});

const terms = () => legal({
  title: 'Terms of Service', pathName: '/terms',
  description: 'Terms that govern use of spaingrouphq.com, the website of Spain Group Holdings, LLC.',
  body: `
<p>These terms govern your use of spaingrouphq.com (the “Site”), operated by Spain Group Holdings, LLC (“we,” “us”). By using the Site, you agree to them. If you do not agree, please do not use the Site.</p>
<h2>About the Site</h2>
<p>The Site provides general information about Spain Group Holdings, LLC and its businesses. Nothing on the Site is an offer to sell securities, a solicitation of investment, or legal, tax, or financial advice. Products and services offered by our operating brands are governed by their own written agreements.</p>
<h2>Permitted use</h2>
<p>You may view the Site for lawful purposes. You may not interfere with its operation, attempt to gain unauthorized access to it, scrape it in a way that burdens our infrastructure, or use it to misrepresent an affiliation with us.</p>
<h2>Intellectual property</h2>
<p>The Site and its content, including the Spain Group Holdings name, seal, text, and design, are owned by Spain Group Holdings, LLC or its licensors and are protected by law. You may not use our names or marks without our written permission.</p>
<h2>Third-party links</h2>
<p>The Site may link to websites we do not control. We are not responsible for their content or practices.</p>
<h2>Disclaimer</h2>
<p>The Site is provided “as is” and “as available,” without warranties of any kind, express or implied, including warranties of merchantability, fitness for a particular purpose, and non-infringement. We do not warrant that the Site will be uninterrupted or free of errors.</p>
<h2>Limitation of liability</h2>
<p>To the fullest extent the law allows, Spain Group Holdings, LLC and its member, officers, and agents are not liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of the Site, and our total liability for any claim relating to the Site will not exceed one hundred U.S. dollars.</p>
<h2>Governing law</h2>
<p>These terms are governed by the laws of the State of North Carolina, without regard to its conflict-of-laws rules. Any dispute relating to the Site will be brought in the state or federal courts located in Mecklenburg County, North Carolina.</p>
<h2>Changes</h2>
<p>We may update these terms. The date at the top shows when they were last revised. Your continued use of the Site means you accept the current version.</p>
<h2>Contact</h2>
<p>Questions about these terms can be sent to <a href="mailto:${EMAIL}">${EMAIL}</a>.</p>`,
});

const notFound = () => legal({
  title: 'Page not found', pathName: '/404', description: 'This page does not exist.',
  body: '<p>That address does not match a page on this site. <a href="/">Return to the home page.</a></p>',
}).replace('<p class="updated">Last updated ' + UPDATED + '</p>', '');

function copyDir(from, to) {
  fs.mkdirSync(to, { recursive: true });
  for (const f of fs.readdirSync(from)) fs.copyFileSync(path.join(from, f), path.join(to, f));
}

fs.rmSync(DIST, { recursive: true, force: true });
fs.mkdirSync(DIST, { recursive: true });
fs.writeFileSync(path.join(DIST, 'index.html'), home());
fs.writeFileSync(path.join(DIST, 'privacy.html'), privacy());
fs.writeFileSync(path.join(DIST, 'terms.html'), terms());
fs.writeFileSync(path.join(DIST, '404.html'), notFound());
copyDir(path.join(SRC, 'fonts'), path.join(DIST, 'fonts'));
copyDir(path.join(SRC, 'public'), DIST);
fs.writeFileSync(path.join(DIST, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);
fs.writeFileSync(path.join(DIST, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${['/', '/privacy', '/terms'].map((p) => `  <url><loc>${SITE}${p}</loc><lastmod>2026-09-18</lastmod></url>`).join('\n')}\n</urlset>\n`);
console.log('built', fs.readdirSync(DIST).join(', '));

import fs from 'node:fs';
import { content } from '../src/content.mjs';
import { pages } from '../src/pages.mjs';

// Contact settings. Change these in one place.
// booking: a Cal.com / Calendly link. Leave empty to hide the booking button.
const site = 'https://chrispietrowicz.com/';
const email = 'krzysztof.pietrowicz@gmail.com';
const booking = '';
const linkedin = 'https://www.linkedin.com/in/krzysztof-pietrowicz-492744a6/';
const reviews = 'https://reviewscoach.com/';
const version = '20261217a';
const langs = ['pl', 'en'];
const serviceKeys = Object.keys(pages);
const today = new Date().toISOString().slice(0, 10);

const root = new URL('../', import.meta.url);
const e = value => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const external = 'target="_blank" rel="noopener noreferrer"';
const json = data => JSON.stringify(data).replaceAll('<', '\\u003c');

// Absolute URLs.
const homeUrl = lang => site + lang + '/';
const serviceUrl = (key, lang) => site + lang + '/' + pages[key][lang].slug + '/';

const person = {
  '@type': 'Person', '@id': site + '#person', name: 'Krzysztof Pietrowicz', alternateName: 'Chris Pietrowicz',
  jobTitle: 'Software engineer', url: site, image: site + 'assets/portrait-640.jpg', email: 'mailto:' + email, sameAs: [linkedin],
  address: {'@type': 'PostalAddress', addressLocality: 'Warszawa', addressCountry: 'PL'},
  knowsAbout: ['AI-powered service agencies', 'Technical leadership', 'Artificial intelligence', 'AI implementation', 'Workflow automation', 'Custom software development', 'Fintech', 'Payments', 'Java', 'Spring Boot', 'TypeScript', 'React', 'PostgreSQL']
};
const areaServed = [{'@type': 'Country', name: 'Poland'}, {'@type': 'Place', name: 'Europe'}];

const shareImage = (lang, agency) => site + `assets/${agency ? 'agency' : 'og'}-${lang}.jpg`;
const faqSchema = (url, faq) => ({
  '@type': 'FAQPage', '@id': url + '#faq',
  mainEntity: faq.map(([q, a]) => ({'@type': 'Question', name: q, acceptedAnswer: {'@type': 'Answer', text: a}}))
});

function homeSchema(c, lang, url, faq) {
  return json({'@context': 'https://schema.org', '@graph': [
    person,
    {'@type': 'WebSite', '@id': site + '#website', url: site, name: 'Krzysztof Pietrowicz', inLanguage: ['pl', 'en']},
    {'@type': 'ProfessionalService', '@id': url + '#service', name: c.name, url, description: c.description, inLanguage: lang,
      image: shareImage(lang, true), email, address: person.address, areaServed, founder: {'@id': site + '#person'},
      hasOfferCatalog: {'@type': 'OfferCatalog', name: c.servicesNav, itemListElement: serviceKeys.map(key => ({
        '@type': 'Offer', itemOffered: {'@type': 'Service', name: pages[key][lang].h1, url: serviceUrl(key, lang)}}))}},
    faqSchema(url, faq)
  ]});
}

function serviceSchema(c, p, lang, url) {
  return json({'@context': 'https://schema.org', '@graph': [
    person,
    {'@type': 'Service', '@id': url + '#service', name: p.h1, serviceType: p.serviceType, description: p.description, url, inLanguage: lang,
      provider: {'@id': site + '#person'}, areaServed},
    faqSchema(url, p.faq),
    {'@type': 'BreadcrumbList', itemListElement: [
      {'@type': 'ListItem', position: 1, name: c.homeLabel, item: homeUrl(lang)},
      {'@type': 'ListItem', position: 2, name: p.h1, item: url}]}
  ]});
}

const icon = (paths, cls = '') => `<svg aria-hidden="true" class="icon ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${paths}</svg>`;
const arrow = icon('<path d="M4 12h16m-7-7 7 7-7 7"/>');
const down = icon('<path d="M12 3v17m-7-7 7 7 7-7"/>');
const out = icon('<path d="M5 19 19 5M6 5h13v13"/>');
const spark = icon('<path d="M12 1v22M1 12h22M4 4l16 16M20 4 4 20"/>', 'spark');

// Shared page shell. prefix: path back to the site root; home: path back to this language's home page.
function layout({lang, c, url, title, description, alternates, prefix, home, isHome, isRoot = false, agency, schema, body}) {
  const mail = `mailto:${email}?subject=${encodeURIComponent(c.mailSubject)}&body=${encodeURIComponent(c.mailBody)}`;
  const ids = ['services', 'examples', 'about', 'faq'];
  return `<!doctype html>
<html lang="${lang}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="theme-color" content="#fcfbf7" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#161820" media="(prefers-color-scheme: dark)">
<title>${e(title)}</title><meta name="description" content="${e(description)}">
<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="pl" href="${alternates.pl}"><link rel="alternate" hreflang="en" href="${alternates.en}"><link rel="alternate" hreflang="x-default" href="${isHome ? site : alternates.en}">
<meta property="og:title" content="${e(title)}"><meta property="og:description" content="${e(description)}"><meta property="og:type" content="website"><meta property="og:url" content="${url}"><meta property="og:locale" content="${lang === 'pl' ? 'pl_PL' : 'en_GB'}"><meta property="og:image" content="${shareImage(lang, agency)}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${prefix}assets/favicon.svg?v=${version}" type="image/svg+xml">${isRoot ? `<script src="locale.js?v=${version}"></script>` : ''}
<link rel="stylesheet" href="${prefix}styles.css?v=${version}"><script src="${prefix}analytics.js?v=${version}" defer></script><script src="${prefix}script.js?v=${version}" defer></script>
<noscript><style>@media (max-width:960px){.site-header{position:static}.menu-toggle{display:none!important}.header-inner{height:auto;flex-wrap:wrap;padding-block:12px}#navigation{display:flex;position:static;flex-direction:row;flex-wrap:wrap;gap:4px 16px;padding:0;border:0;order:3;width:100%}#navigation a{padding:4px 0;font-size:15px}}</style></noscript>
<script type="application/ld+json">${schema}</script>
</head><body><a class="skip" href="#main">${e(c.skip)}</a>
<header class="site-header"><div class="wrap header-inner">
<a class="wordmark" href="${isHome ? '#top' : home}"><img src="${prefix}assets/portrait-640.jpg" alt="" width="44" height="44">${e(c.name)}</a>
<nav id="navigation" aria-label="${e(c.navLabel)}">${ids.map((id, i) => `<a href="${id === 'faq' || (agency && id === 'services') ? '' : home}#${id}">${e(c.nav[i])}</a>`).join('')}<a class="mobile-contact" href="#contact">${e(c.contactLink)} ${arrow}</a></nav>
<div class="header-tools"><div class="language-switch" role="group" aria-label="${e(c.languageLabel)}">${langs.map(l => `<a href="${alternates[l].replace(site, prefix)}" lang="${l}" hreflang="${l}" data-language-choice="${l}"${lang === l ? ' aria-current="page"' : ''}>${l.toUpperCase()}</a>`).join('<span aria-hidden="true">/</span>')}</div>
<a class="header-contact" href="#contact">${e(c.contactLink)} ${out}</a>
<button class="menu-toggle" type="button" aria-label="${e(c.menu)}" aria-expanded="false" aria-controls="navigation">${icon('<path d="M3 6h18M3 12h18M3 18h18"/>')}</button></div></div></header>
<main id="main">
${body(mail)}
<section class="contact" id="contact" aria-labelledby="contact-title"><div class="wrap"><h2 id="contact-title">${e(c.contactTitle)}</h2><p>${e(c.contactText)}</p>
<div class="actions">${booking ? `<a class="button" href="${e(booking)}" ${external} data-track="booking_open">${e(c.bookingCta)}</a>` : ''}<a class="button${booking ? ' secondary' : ''}" href="${e(mail)}" data-track="intro_request">${e(c.emailCta)} ${out}</a><button class="button secondary" type="button" data-copy="${email}" data-copied="${e(c.copied)}" data-track="email_copy" hidden>${e(c.copyCta)}</button></div>
<p class="contact-alt"><a href="mailto:${email}" data-track="email_click">${email}</a><span aria-hidden="true"> · </span><a href="${linkedin}" ${external} data-track="linkedin_open">LinkedIn</a></p></div></section>
</main>
<footer class="wrap footer"><nav class="footer-services" aria-label="${e(c.servicesNav)}">${serviceKeys.map(key => `<a href="${prefix}${lang}/${pages[key][lang].slug}/">${e(c.services[key][0])}</a>`).join('')}</nav>
<span>© ${new Date().getFullYear()} ${e(c.name)} · ${e(c.personal)}</span><span class="footer-links"><button class="privacy-open" type="button">${e(c.settings)}</button><a href="#top">${e(c.back)}</a></span></footer>
<section id="consent-banner" class="consent-banner" aria-label="${e(c.consentTitle)}" hidden><h2>${e(c.consentTitle)}</h2><p>${e(c.consentText)}</p><div class="consent-actions"><button type="button" data-consent="granted">${e(c.accept)}</button><button type="button" data-consent="denied">${e(c.reject)}</button><button type="button" class="privacy-open">${e(c.privacy)}</button></div></section>
<dialog id="privacy-dialog" aria-labelledby="privacy-title"><button type="button" class="privacy-close" aria-label="${e(c.close)}">×</button><h2 id="privacy-title">${e(c.privacyTitle)}</h2><p>${e(c.privacyText)}</p><p><a href="https://policies.google.com/privacy" ${external}>${e(c.googlePrivacy)}</a></p><p class="analytics-status" data-denied="${e(c.analyticsStatus[0])}" data-granted="${e(c.analyticsStatus[1])}"></p><div class="consent-actions"><button type="button" data-consent="granted">${e(c.accept)}</button><button type="button" data-consent="denied">${e(c.reject)}</button></div></dialog>
</body></html>
`;
}

// Service cards; base: path from the current page to this language's home.
const serviceCards = (c, lang, base, keys = serviceKeys) =>
  `<div class="cards">${keys.map(key => `<a class="card" href="${base}${pages[key][lang].slug}/"><h3>${e(c.services[key][0])}</h3><p>${e(c.services[key][1])}</p><span class="card-more">${e(c.more)} →</span></a>`).join('')}</div>`;

const processSection = c => `<section class="section wrap" id="process" aria-labelledby="process-title"><h2 id="process-title">${e(c.processTitle)}</h2><ol class="steps">${c.process.map(([title, time, text]) => `<li><h3>${e(title)}</h3><p class="time">${e(time)}</p><p>${e(text)}</p></li>`).join('')}</ol><p class="note">${e(c.processNote)}</p></section>`;

const roleIcons = [
  icon('<rect x="2" y="3" width="20" height="18" rx="3"/><path d="M2 8h20m-16-2.5h.2m3 0h.2M9 12l-3 2.5L9 17m6-5 3 2.5-3 2.5m-2-6-2 7"/>'),
  icon('<circle cx="8" cy="8" r="4"/><path d="M1 21v-1a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v1M15 4a4 4 0 0 1 0 8m2 2c3 .3 5 2.7 5 6v1"/>')
];

const partnership = c => `<section class="section wrap" id="services" aria-labelledby="services-title">
<h2 id="services-title">${e(c.servicesTitle)}</h2>
<div class="roles" id="process">${c.roles.map(([title, text], i) => `<article>${roleIcons[i]}<h3>${e(title)}</h3><p>${e(text)}</p></article>`).join('')}</div>
</section>`;

const examples = (c, url) => `<section class="examples" id="examples" aria-labelledby="examples-title">
<div class="wrap section"><h2 id="examples-title">${e(c.examplesTitle)}</h2>
<div class="example-tabs" aria-label="${e(c.examplesLabel)}" hidden>${c.examples.map(([name], i) =>
  `<button type="button" id="tab-${i}" aria-controls="panel-${i}">${e(name)}</button>`).join('')}</div>
${c.examples.map(([, title, intro, mine, yours], i) => `<article class="example-content" id="panel-${i}">
<div><h3>${e(title)}</h3><p>${e(intro)}</p></div>
<div><h4>${e(c.myRole)}</h4><p>${e(mine)}</p><h4>${e(c.yourRole)}</h4><p>${e(yours)}</p></div>
</article>`).join('')}
<a class="text-link" href="${url}">${e(c.agencyLink)} ${arrow}</a></div>
</section>`;

function renderHome(lang, isRoot = false) {
  const c = content[lang], prefix = isRoot ? '' : '../';
  const url = isRoot ? site : homeUrl(lang);
  const base = isRoot ? lang + '/' : '';
  const agencyPage = pages.agency[lang];
  const faq = agencyPage.faq.slice(0, 4);
  return layout({lang, c, url, title: c.title, description: c.description, alternates: {pl: homeUrl('pl'), en: homeUrl('en')}, prefix, home: '', isHome: true, agency: true, isRoot,
    schema: homeSchema(c, lang, url, faq),
    body: () => `<section class="hero wrap" id="top" aria-labelledby="hero-title">
<div class="hero-copy"><p class="role">${spark} ${e(c.role)}</p>
<h1 id="hero-title">${e(c.hero[0])} <br>${e(c.hero[1])} <br><em>${e(c.hero[2])}</em></h1>
<p class="lead">${e(c.lead)}</p>
<div class="actions"><a class="button" href="#contact">${e(c.primary)} ${arrow}</a><a class="text-link" href="#examples">${e(c.secondary)} ${down}</a></div></div>
<img class="founders" src="${prefix}assets/founders.webp" width="1374" height="1145" alt="" fetchpriority="high">
</section>

<div class="credentials"><div class="wrap"><a href="#experience">${e(c.credentials)} ${down}</a>
<ul>${c.experience.map(([name]) => `<li class="brand-${name.toLowerCase()}">${e(name)}</li>`).join('')}</ul></div></div>

${partnership(c)}
${examples(c, base + agencyPage.slug + '/')}

<section class="section wrap about" id="about" aria-labelledby="about-title">
<img class="portrait" src="${prefix}assets/portrait-640.jpg" alt="${e(c.portraitAlt)}" width="640" height="800" loading="lazy" decoding="async">
<div class="prose"><h2 id="about-title">${e(c.aboutTitle)}</h2>${c.about.map(p => `<p>${e(p)}</p>`).join('')}<p><a class="text-link" href="${linkedin}" ${external} data-track="linkedin_open">${e(c.aboutLink)} ${out}</a></p></div></section>

<section class="wrap" id="experience" aria-labelledby="experience-title">
<details><summary id="experience-title">${e(c.experienceTitle)}</summary><p class="section-intro">${e(c.experienceIntro)}</p>
<table class="experience" aria-labelledby="experience-title">
<thead><tr>${c.experienceHeaders.map(label => `<th scope="col">${e(label)}</th>`).join('')}</tr></thead>
<tbody>${c.experience.map(([company, text]) => `<tr><th scope="row">${e(company)}</th><td>${e(text)}</td></tr>`).join('')}</tbody>
</table></details></section>

<section class="section wrap split" id="projects" aria-labelledby="projects-title">
<h2 id="projects-title">${e(c.projectsTitle)}</h2>
<div class="projects">
<article><h3>${e(c.solveIT.title)}</h3><p>${e(c.solveIT.text)}</p></article>
<article id="example"><h3>${e(c.reviewsCoach.title)}</h3><p>${e(c.reviewsCoach.text)}</p>
<a class="text-link" href="${reviews}" ${external} data-track="product_open">${e(c.reviewsCoach.link)}</a></article>
</div></section>

<section class="section wrap split" id="faq" aria-labelledby="faq-title"><h2 id="faq-title">${e(c.faqTitle)}</h2>
<div>${faq.map(([q,a]) => `<details><summary>${e(q)}</summary><p>${e(a)}</p></details>`).join('')}</div></section>`
  });
}

function renderService(key, lang) {
  const agency = key === 'agency';
  const c = agency ? content[lang] : {...content[lang], ...content[lang].projectContact};
  const p = pages[key][lang], url = serviceUrl(key, lang);
  return layout({lang, c, url, title: p.title, description: p.description, alternates: {pl: serviceUrl(key, 'pl'), en: serviceUrl(key, 'en')}, prefix: '../../', home: '../', isHome: false, agency,
    schema: serviceSchema(c, p, lang, url),
    body: mail => `<section class="hero hero-service" id="top" aria-labelledby="hero-title"><div class="wrap hero-inner"><a class="crumb" href="../">← ${e(c.homeLabel)}</a><h1 id="hero-title">${e(p.h1)}</h1><p class="lead">${e(p.lead)}</p><div class="actions"><a class="button" href="${e(mail)}" data-track="intro_request">${e(c.primary)}</a><a class="text-link" href="#faq">${e(c.faqTitle)}</a></div><p class="hero-meta">${e(c.heroMeta)}</p></div></section>

<section class="section wrap split" id="${agency ? 'items' : 'services'}" aria-labelledby="items-title"><h2 id="items-title">${e(p.itemsTitle ?? c.itemsTitle)}</h2><ul class="checklist">${p.items.map(item => `<li>${e(item)}</li>`).join('')}</ul></section>

${agency ? partnership(c) : processSection(c)}

<section class="section wrap split" id="about" aria-labelledby="why-title"><h2 id="why-title">${e(c.whyTitle)}</h2><ul class="why">${p.why.map(item => `<li>${e(item)}</li>`).join('')}</ul></section>

<section class="section wrap" id="faq" aria-labelledby="faq-title"><h2 id="faq-title">${e(c.faqTitle)}</h2><div class="faq">${p.faq.map(([q, a]) => `<div><h3>${e(q)}</h3><p>${e(a)}</p></div>`).join('')}</div></section>

<section class="section wrap" id="example" aria-labelledby="also-title"><h2 id="also-title">${e(c.alsoTitle)}</h2>${serviceCards(c, lang, '../', serviceKeys.filter(k => k !== key))}</section>`
  });
}

const write = (path, text) => { fs.mkdirSync(new URL(path.replace(/[^/]*$/, ''), root), {recursive: true}); fs.writeFileSync(new URL(path, root), text); };

for (const lang of langs) {
  write(`${lang}/index.html`, renderHome(lang));
  for (const key of serviceKeys) write(`${lang}/${pages[key][lang].slug}/index.html`, renderService(key, lang));
}
write('index.html', renderHome('en', true));

const pairs = [[homeUrl('pl'), homeUrl('en')], ...serviceKeys.map(key => [serviceUrl(key, 'pl'), serviceUrl(key, 'en')])];
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${pairs.flatMap(([pl, en]) => [pl, en].map(loc => `<url><loc>${loc}</loc><lastmod>${today}</lastmod><xhtml:link rel="alternate" hreflang="pl" href="${pl}"/><xhtml:link rel="alternate" hreflang="en" href="${en}"/></url>`)).join('\n')}
</urlset>
`);

// Plain-text summary for AI search tools (ChatGPT, Perplexity, Claude) that read llms.txt.
write('llms.txt', `# Krzysztof (Chris) Pietrowicz

> Technical partner for founders starting an AI-powered service agency in an industry they know. Chris designs, builds and runs the software that delivers client work. He is open to joining as a technical co-founder and CTO. Based in Warsaw, with over a decade of software experience including Revolut and PwC. Works remotely across Poland and Europe. Contact: ${email}

- [Technical partner for AI agencies](${homeUrl('en')})
- [Partner techniczny i CTO dla agencji AI](${homeUrl('pl')})

## Services (English)
${serviceKeys.map(key => `- [${pages[key].en.h1}](${serviceUrl(key, 'en')}): ${pages[key].en.description}`).join('\n')}

## Usługi (polski)
${serviceKeys.map(key => `- [${pages[key].pl.h1}](${serviceUrl(key, 'pl')}): ${pages[key].pl.description}`).join('\n')}

## Independent projects
- ${content.en.solveIT.title}. ${content.en.solveIT.text}
- [Reviews Coach](${reviews}): own product built end to end — Chrome extension, backend, dashboard, Google sign-in, AI integration and paid subscriptions.

## Profile
- [LinkedIn](${linkedin})
`);
console.log(`Built ${langs.length} home pages, ${langs.length * serviceKeys.length} service pages, the entry page, sitemap.xml and llms.txt.`);

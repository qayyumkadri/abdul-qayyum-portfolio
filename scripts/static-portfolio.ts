import { URL } from 'node:url';
import type { Plugin } from 'vite';
import { certifications, education, experience, profile, projects, skillCategories, type Project } from '../src/data/portfolio';

const homeTitle = `${profile.fullName} | AI & Data Solutions Architect`;
const homeDescription = `Explore ${profile.fullName}'s work in Microsoft Fabric, Power BI, AI adoption, and automation, with enterprise data and analytics case studies.`;
const shareImage = '/assets/og-image.jpg';

const entities: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

function html(value: string) {
  return value.replace(/[&<>"']/g, (character) => entities[character]);
}

function casePath(project: Project) {
  return `/case-studies/${project.id}/`;
}

function list(items: string[]) {
  return `<ul>${items.map((item) => `<li>${html(item)}</li>`).join('')}</ul>`;
}

function metadata(title: string, description: string, canonical: string, origin: string, type = 'website') {
  const image = origin + shareImage;
  return `<title>${html(title)}</title>
    <meta name="description" content="${html(description)}">
    <link rel="canonical" href="${html(canonical)}">
    <meta property="og:type" content="${html(type)}">
    <meta property="og:site_name" content="Abdul Qayyum — The Series">
    <meta property="og:title" content="${html(title)}">
    <meta property="og:description" content="${html(description)}">
    <meta property="og:url" content="${html(canonical)}">
    <meta property="og:image" content="${html(image)}">
    <meta property="og:image:width" content="1200">
    <meta property="og:image:height" content="630">
    <meta property="og:image:alt" content="Abdul Qayyum Kadri, AI and Data Solutions Architect">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="${html(title)}">
    <meta name="twitter:description" content="${html(description)}">
    <meta name="twitter:image" content="${html(image)}">`;
}

function jsonLd(data: object) {
  // Escape script-breaking characters before embedding JSON in a document.
  return `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;
}

function documentPage(head: string, content: string) {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#07070a">
  <link rel="icon" type="image/svg+xml" href="/favicon.svg">
  <link rel="stylesheet" href="/profile.css">
  ${head}
</head>
<body>
  <a class="skip" href="#content">Skip to content</a>
  <header class="bar"><a href="/">Abdul Qayyum — The Series</a><nav aria-label="Portfolio"><a href="/profile/">Recruiter view</a></nav></header>
  <main id="content">${content}</main>
  <footer class="bar"><a href="/">Interactive portfolio</a><a href="${html(profile.links.linkedin)}">LinkedIn</a></footer>
</body>
</html>`;
}

function recruiterContent() {
  return `<header class="intro">
    <div>
      <h1>${html(profile.fullName)}</h1>
      <p class="role">${html(profile.role)}</p>
      <p>${html(profile.intro)}</p>
      <p>${html(profile.impactSummary)}</p>
      <p class="availability">${html(profile.location)} · ${html(profile.availability)}</p>
      <div class="actions">
        <a class="action" href="${html(profile.resumePdf)}" download>Download résumé</a>
        <a href="${html(profile.links.linkedin)}">LinkedIn</a>
        <a href="mailto:${html(profile.email)}">Email</a>
      </div>
    </div>
    <img class="portrait" src="/assets/portrait-160.webp" width="160" height="200" alt="${html(profile.portrait.alt)}">
  </header>
  <section aria-labelledby="featured">
    <h2 id="featured">Selected case studies</h2>
    <div class="cards">${projects.map((project) => `<article class="card">
      <h3><a href="${html(casePath(project))}">${html(project.title)}</a></h3>
      <p>${html(project.logline)}</p>
    </article>`).join('')}</div>
  </section>
  <section aria-labelledby="career">
    <h2 id="career">Professional experience</h2>
    ${experience.map((role) => `<article class="role-entry">
      <h3>${html(role.role)}</h3>
      <p>${html(role.company)} · ${html(role.period)}</p>
      ${list(role.points)}
    </article>`).join('')}
  </section>
  <section aria-labelledby="skills">
    <h2 id="skills">Technical skills</h2>
    <dl>${skillCategories.map((category) => `<div><dt>${html(category.title)}</dt><dd>${html(category.skills.map((skill) => skill.name).join(', '))}</dd></div>`).join('')}</dl>
  </section>
  <section aria-labelledby="credentials">
    <h2 id="credentials">Certifications and education</h2>
    ${list(certifications.map((credential) => `${credential.issuer} ${credential.name} (${credential.exam})`))}
    ${education.map((entry) => `<p>${html(entry.degree)} · ${html(entry.school)} · ${html(entry.period)}</p>`).join('')}
  </section>`;
}

function caseContent(project: Project) {
  return `<header class="intro">
    <div>
      <p><a href="/profile/#featured">← All case studies</a></p>
      <h1>${html(project.title)}</h1>
      <p class="role">${html(project.genre)} · ${html(project.year)}</p>
      <p>${html(project.logline)}</p>
      <p>By <a href="/profile/">${html(profile.fullName)}</a></p>
    </div>
  </header>
  ${project.metrics.length ? `<section aria-labelledby="impact">
    <h2 id="impact">Results</h2>
    <dl class="metrics">${project.metrics.map((metric) => `<div><dt>${html(metric.label)}</dt><dd>${html(metric.value)}</dd></div>`).join('')}</dl>
  </section>` : ''}
  <section aria-labelledby="contribution">
    <h2 id="contribution">My contribution</h2>
    ${list(project.build)}
  </section>
  <section aria-labelledby="features">
    <h2 id="features">Key features</h2>
    ${list(project.features)}
  </section>
  <section aria-labelledby="stack">
    <h2 id="stack">Technology</h2>
    <p>${html(project.stack.join(' · '))}</p>
  </section>`;
}

function homepageFallback() {
  return `<main class="portfolio-preview">
    <h1>${html(profile.fullName)}</h1>
    <p>${html(profile.role)}</p>
    <p>${html(profile.intro)}</p>
    <p><a href="/profile/">Recruiter view</a> · <a href="${html(profile.resumePdf)}" download>Download résumé</a></p>
    <h2>Case studies</h2>
    <ul>${projects.map((project) => `<li><a href="${html(casePath(project))}">${html(project.title)}</a></li>`).join('')}</ul>
  </main>`;
}

export function staticPortfolio(siteUrl: string): Plugin {
  const url = new URL(siteUrl);
  if (url.protocol !== 'https:' || url.pathname !== '/' || url.search || url.hash || url.username || url.password) {
    throw new Error('PORTFOLIO_SITE_URL must be the HTTPS site origin, without a path or query.');
  }
  const origin = url.origin;
  const personUrl = `${origin}/profile/`;
  const person = {
    '@type': 'Person',
    '@id': `${personUrl}#person`,
    name: profile.fullName,
    alternateName: profile.seriesName,
    jobTitle: profile.role,
    description: profile.intro,
    url: personUrl,
    image: origin + profile.portrait.src,
    sameAs: [profile.links.linkedin],
  };

  const pages = new Map<string, string>();
  pages.set('/profile/', documentPage(
    metadata(`Experience & Skills | ${profile.fullName}`, homeDescription, personUrl, origin, 'profile') +
      jsonLd({ '@context': 'https://schema.org', '@type': 'ProfilePage', url: personUrl, mainEntity: person }),
    recruiterContent(),
  ));
  for (const project of projects) {
    const pathname = casePath(project);
    pages.set(pathname, documentPage(
      metadata(`${project.title} | ${profile.fullName}`, project.logline, origin + pathname, origin, 'article'),
      caseContent(project),
    ));
  }

  const urls = ['/', ...pages.keys()];
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((path) => `  <url><loc>${html(origin + path)}</loc></url>`).join('\n')}
</urlset>
`;
  const robots = `User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`;

  return {
    name: 'static-portfolio',
    transformIndexHtml(template) {
      return template
        .replace('<!-- portfolio-seo -->', () => metadata(homeTitle, homeDescription, origin + '/', origin) +
          jsonLd({ '@context': 'https://schema.org', '@type': 'WebSite', name: 'Abdul Qayyum — The Series', url: origin + '/', about: person }))
        .replace('<!-- portfolio-preview -->', () => homepageFallback());
    },
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const pathname = req.url?.split('?')[0];
        if (!pathname) return next();

        const page = pages.get(pathname);
        if (!page) return next();
        res.setHeader('Content-Type', 'text/html; charset=utf-8');
        res.end(page);
      });
    },
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: sitemap });
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robots });
      for (const [pathname, page] of pages) {
        this.emitFile({ type: 'asset', fileName: pathname.slice(1) + 'index.html', source: page });
      }
    },
  };
}

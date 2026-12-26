// Builds the site into site/. Run: node src/build.mjs   (no installs needed)
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { SITE, NAME, HOME, PAGES, RELATED, OLD_PATHS } from './seo.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const out = path.join(here, '..', 'site');
const read = (f) => fs.readFileSync(path.join(here, f), 'utf8');
const write = (f, s) => { const p = path.join(out, f); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, s); };
const attr = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const GA_ID = 'G-S8FBSYG7NB';
const LINKEDIN = 'https://www.linkedin.com/in/ameenha/';

/* ---- content ---- */
const images = JSON.parse(read('images.json'));
const srcs = (g) => Object.fromEntries(Object.entries(images[g]).map(([k, v]) => [k, v.src]));
const size = Object.fromEntries(['brand', 'logos'].flatMap((g) => Object.values(images[g]).map((v) => [v.src, v])));
const code = read('content.js').replace('/*VIZ_JS*/', () => read('viz.js'));
const content = (0, eval)(code)({ brand: srcs('brand'), logos: srcs('logos'), icons: JSON.parse(read('icons.json')), seo: PAGES, name: NAME, related: RELATED });

/* ---- icons are drawn at build time ---- */
const fakeWindow = {};
new Function('window', read('vendor/bundle.js'))(fakeWindow);
const icon = fakeWindow.Ameen.icon;
function finish(html, firstImages) {
  html = html.replace(/(<[a-z]+\b[^>]*\bdata-icon="([^"]+)"[^>]*>)(?=<\/)/g, (_, tag, name) => tag + icon(name, +(tag.match(/data-size="(\d+)"/) || [])[1] || 0));
  let n = 0;
  return html.replace(/<img src="([^"]+)"([^>]*)>/g, (_, src, rest) => {
    const s = size[src];
    if (!s) throw new Error('No size for image ' + src);
    rest = rest.replace(/ loading="lazy"/, '');
    return `<img src="${src}" width="${s.w}" height="${s.h}"${rest}${n++ < firstImages ? '' : ' loading="lazy"'}>`;
  });
}

/* ---- shared files ---- */
const hash = (s) => crypto.createHash('sha256').update(s).digest('hex').slice(0, 10);
const siteCss = read('site.css').replace('/*BUNDLE_CSS*/', '');
// Same order as before: design tokens, bundle styles, then page styles.
const split = siteCss.indexOf('html { scroll-behavior');
const allCss = read('fonts.css') + '*{box-sizing:border-box}body{margin:0;font:14px/1.5 system-ui,sans-serif}img{max-width:100%}[hidden]{display:none!important}\n'
  + siteCss.slice(0, split) + read('vendor/bundle.css').split('\n').slice(1).join('\n') + '\n' + siteCss.slice(split);
const js = read('client.js');
write('assets/site.css', allCss);
write('assets/site.js', js);
const cssUrl = '/assets/site.css?v=' + hash(allCss), jsUrl = '/assets/site.js?v=' + hash(js);

/* ---- structured data ---- */
const person = {
  '@type': 'Person', '@id': SITE + '/#person', name: NAME, url: SITE + '/', jobTitle: 'Growth Marketer',
  image: SITE + images.brand.photo.src, sameAs: [LINKEDIN],
  knowsAbout: ['Growth marketing', 'Lifecycle marketing', 'Email marketing', 'Direct mail marketing', 'Product marketing', 'A/B testing', 'Customer segmentation']
};
const website = { '@type': 'WebSite', '@id': SITE + '/#website', url: SITE + '/', name: NAME, publisher: { '@id': SITE + '/#person' }, inLanguage: 'en-CA' };
const homeGraph = [website, { '@type': 'ProfilePage', '@id': SITE + '/#profile', url: SITE + '/', name: HOME.title, description: HOME.desc, dateModified: HOME.updated, isPartOf: { '@id': SITE + '/#website' }, mainEntity: { '@id': SITE + '/#person' } }, person];
const pageGraph = (p, s, og) => [
  { '@type': 'Article', '@id': SITE + s.path + '#article', headline: p.head.replace(/<[^>]+>/g, ''), description: s.desc, image: SITE + og, url: SITE + s.path, mainEntityOfPage: SITE + s.path, dateModified: s.updated, inLanguage: 'en-CA', author: { '@id': SITE + '/#person' }, publisher: { '@id': SITE + '/#person' }, isPartOf: { '@id': SITE + '/#website' } },
  { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE + '/' }, { '@type': 'ListItem', position: 2, name: p.name, item: SITE + s.path }] },
  person, website
];

/* ---- page shell ---- */
// Google tag (GA4): only counts visits on ameenh.com, never on previews.
const GA = `<script>if(/(^|\\.)ameenh\\.com$/.test(location.hostname)){window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');(function(){var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id=${GA_ID}';document.head.appendChild(s);document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href^="mailto:"]');if(a)gtag('event','email_click',{link_url:a.href});});})();}</script>`;
const THEME = `<script>try{var t=localStorage.getItem('ah-theme');if(t==='dark'||t==='light')document.documentElement.setAttribute('data-theme',t)}catch(e){}</script>`;
// Old links such as ameenh.com/#turbotax go to the new page.
const moved = Object.fromEntries(Object.entries(PAGES).map(([id, s]) => [id, s.path]));
const HASH = `<script>(function(){var m=${JSON.stringify(moved)},go=function(){var p=m[location.hash.slice(1)];if(p)location.replace(p)};go();addEventListener('hashchange',go)})()</script>`;

function page({ s, view, kind, og, ogAlt, graph, noindex }) {
  const isHome = kind === 'home', url = SITE + s.path;
  const shell = read('shell.html').replace('{{HOME}}', isHome ? '#home' : '/').replaceAll('{{BASE}}', isHome ? '' : '/')
    .replace(`data-nav="${kind}"`, `data-nav="${kind}" aria-current="page"`).replace('{{VIEW}}', () => view);
  return `<!doctype html>
<html lang="en-CA">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${attr(s.title)}</title>
<meta name="description" content="${attr(s.desc)}">
${noindex ? '<meta name="robots" content="noindex">' : `<meta name="robots" content="index, follow, max-image-preview:large">
<link rel="canonical" href="${url}">
<meta property="og:type" content="${isHome ? 'website' : 'article'}">
<meta property="og:site_name" content="${NAME}">
<meta property="og:title" content="${attr(s.title)}">
<meta property="og:description" content="${attr(s.desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE + og}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${attr(ogAlt)}">
<meta name="twitter:card" content="summary_large_image">`}
<meta name="author" content="${NAME}">
<meta name="color-scheme" content="light dark">
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<script>document.documentElement.className='js'</script>
${THEME}${isHome ? '\n' + HASH : ''}
<link rel="preload" href="/assets/fonts/plus-jakarta-sans-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${cssUrl}">
${graph ? `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c')}</script>\n` : ''}<script type="speculationrules">{"prefetch":[{"where":{"and":[{"href_matches":"/*"},{"not":{"href_matches":"/#*"}}]},"eagerness":"moderate"}]}</script>
${GA}
<script src="${jsUrl}" defer></script>
</head>
<body data-page="${kind}">
${finish(shell, isHome ? 8 : 1)}
</body>
</html>
`;
}

/* ---- write pages ---- */
for (const d of ['work', 'projects']) fs.rmSync(path.join(out, d), { recursive: true, force: true });
write('index.html', page({ s: HOME, view: content.home, kind: 'home', og: '/assets/og/home.jpg', ogAlt: NAME + ', growth marketer', graph: homeGraph }));
for (const p of content.pages) {
  const s = PAGES[p.id], og = `/assets/og/${p.id}.jpg`;
  write(s.path.slice(1) + '.html', page({ s, view: p.html, kind: p.kind, og, ogAlt: `${p.name}: ${p.head}`, graph: pageGraph(p, s, og) }));
}
const lost = '<section class="ah-panel ah-panel--frame"><div class="ah-card cs-hero"><h1 class="cs-title">This page doesn\u2019t exist</h1><p class="cs-line">The link may be old. All my case studies and projects are on the home page.</p><div class="ah-profile__actions"><a class="ah-btn ah-btn--primary" href="/">Go to the home page</a></div></div></section>';
write('404.html', page({ s: { path: '/404', title: 'Page not found | ' + NAME, desc: 'This page doesn\u2019t exist.' }, view: lost, kind: 'none', noindex: true }));

const all = [HOME, ...Object.values(PAGES)];
write('sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + all.map((s) => `  <url><loc>${SITE}${s.path}</loc><lastmod>${s.updated}</lastmod></url>`).join('\n') + '\n</urlset>\n');
write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);

/* ---- hosting settings ---- */
const redirects = [...Object.entries(moved), ...Object.entries(OLD_PATHS)].map(([k, v]) => ({ source: '/' + k, destination: v, permanent: true }));
fs.writeFileSync(path.join(here, '..', 'vercel.json'), JSON.stringify({
  $schema: 'https://openapi.vercel.sh/vercel.json', framework: null, buildCommand: '', outputDirectory: 'site', cleanUrls: true, trailingSlash: false, redirects,
  headers: [
    { source: '/assets/(site.css|site.js)', headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }] },
    { source: '/assets/fonts/(.*)', headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }] },
    { source: '/assets/(img|og)/(.*)', headers: [{ key: 'Cache-Control', value: 'public, max-age=604800' }] }
  ]
}, null, 2) + '\n');

/* ---- checks ---- */
for (const s of all) {
  if (s.title.length > 60) console.warn('Title over 60:', s.title.length, s.title);
  if (s.desc.length > 155) console.warn('Description over 155:', s.desc.length, s.path);
}
if (process.argv.includes('--data')) console.log(JSON.stringify(content.pages.map(({ html, ...r }) => r)));
else console.log('Built', all.length, 'pages + 404');

// Runs after `react-scripts build`.
//
// GitHub Pages has no server-side routing, so without this step a direct link
// such as /Portfolio/portfolio-details/6 only works through 404.html: visitors
// see the page, but GitHub answers "404 Not Found", so Google will not index it
// and LinkedIn will not show a preview card.
//
// This script writes:
//   1. build/404.html: the app shell, so any unknown link still loads the site.
//   2. build/portfolio-details/<id>/index.html for every project, each with its
//      own title, description and link-preview tags, so GitHub answers 200.
//   3. build/sitemap.xml listing the home page and every project page.
//
// Project titles and overviews are read from src/components/PortfolioDetails.jsx,
// so a new project there gets its page and sitemap entry automatically.
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const build = path.join(root, 'build');
const SITE = 'https://mosesteshome.github.io/Portfolio';

const shell = fs.readFileSync(path.join(build, 'index.html'), 'utf8');
fs.writeFileSync(path.join(build, '404.html'), shell);

const source = fs.readFileSync(path.join(root, 'src', 'components', 'PortfolioDetails.jsx'), 'utf8');
const quoted = "'((?:[^'\\\\]|\\\\.)*)'";
const entryRe = new RegExp(
  `\\r?\\n {4}(\\d+): \\{\\r?\\n {6}title: ${quoted},[\\s\\S]*?\\r?\\n {6}overview:\\s*${quoted}`,
  'g'
);
const unescapeJs = (s) => s.replace(/\\(.)/g, '$1');
const escapeHtml = (s) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const shorten = (text, max = 160) => {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(' '))}…`;
};

const projects = [];
for (const m of source.matchAll(entryRe)) {
  projects.push({ id: m[1], title: unescapeJs(m[2]), overview: unescapeJs(m[3]) });
}
if (projects.length === 0) {
  throw new Error('static-pages: no projects found in PortfolioDetails.jsx; check the parser');
}

// Replace one tag's value; fail loudly if the tag is missing so a change to
// public/index.html can't silently ship pages with the home page's tags.
const setTag = (html, re, value, label) => {
  if (!re.test(html)) throw new Error(`static-pages: ${label} not found in build/index.html`);
  return html.replace(re, (_, before, after) => `${before}${value}${after}`);
};

for (const p of projects) {
  const url = `${SITE}/portfolio-details/${p.id}/`;
  const title = escapeHtml(`${p.title} — Muse Teshome`);
  const desc = escapeHtml(shorten(p.overview));
  let html = shell;
  html = setTag(html, /(<title>)[^<]*(<\/title>)/, title, 'title');
  html = setTag(html, /(<meta name="description" content=")[^"]*(")/, desc, 'description');
  html = setTag(html, /(<link rel="canonical" href=")[^"]*(")/, url, 'canonical');
  html = setTag(html, /(<meta property="og:title" content=")[^"]*(")/, title, 'og:title');
  html = setTag(html, /(<meta property="og:description" content=")[^"]*(")/, desc, 'og:description');
  html = setTag(html, /(<meta property="og:url" content=")[^"]*(")/, url, 'og:url');
  html = setTag(html, /(<meta name="twitter:title" content=")[^"]*(")/, title, 'twitter:title');
  html = setTag(html, /(<meta name="twitter:description" content=")[^"]*(")/, desc, 'twitter:description');
  const dir = path.join(build, 'portfolio-details', p.id);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), html);
}

const today = new Date().toLocaleDateString('en-CA');
const urls = [
  { loc: `${SITE}/`, priority: '1.0' },
  ...projects.map((p) => ({ loc: `${SITE}/portfolio-details/${p.id}/`, priority: '0.7' })),
];
const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...urls.map(
    (u) =>
      `  <url><loc>${u.loc}</loc><lastmod>${today}</lastmod><changefreq>monthly</changefreq><priority>${u.priority}</priority></url>`
  ),
  '</urlset>',
  '',
].join('\n');
fs.writeFileSync(path.join(build, 'sitemap.xml'), sitemap);

console.log(`static-pages: 404.html, ${projects.length} project pages, sitemap.xml (${urls.length} URLs)`);

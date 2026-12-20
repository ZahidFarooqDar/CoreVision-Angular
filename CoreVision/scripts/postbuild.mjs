/**
 * Runs automatically after `npm run build`.
 *
 *  1. Publishes every client page from src/assets/pages/<file> to dist/<slug>/index.html
 *     so each one is a real, crawlable page with its own address.
 *  2. Adds missing SEO tags (description, canonical, social preview, icons) to those pages.
 *  3. Writes sitemap.xml, robots.txt and 404.html.
 *  4. Replaces __SITE_URL__ in the generated HTML with the real address from src/site.json
 *     (or the SITE_URL environment variable).
 */
import { readFile, writeFile, mkdir, copyFile, readdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath, pathToFileURL } from 'node:url';
import ts from 'typescript';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist', 'static-sites');
const pagesDir = join(root, 'src', 'assets', 'pages');

const site = JSON.parse(await readFile(join(root, 'src', 'site.json'), 'utf8'));
const SITE_URL = (process.env.SITE_URL || site.url).replace(/\/$/, '');

if (!existsSync(join(dist, 'index.html'))) {
  console.error(`postbuild: ${dist}/index.html not found. Run "ng build" first.`);
  process.exit(1);
}

// ---- load the page registry (plain TypeScript, no imports) ----
const src = await readFile(join(root, 'src', 'app', 'core', 'page.config.ts'), 'utf8');
const js = ts.transpileModule(src, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText;
const tmp = join(tmpdir(), `page-config-${Date.now()}.mjs`);
await writeFile(tmp, js);
const { PAGES } = await import(pathToFileURL(tmp).href);

const esc = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const today = new Date().toISOString().slice(0, 10);

// ---- 1 + 2: client pages ----
function prepare(html, p) {
  // Pages are now served from /<slug>/, so make relative asset paths absolute.
  html = html.replace(/(["'(])(?:\.\/)?assets\//g, '$1/assets/');

  const url = `${SITE_URL}/${p.slug}/`;
  const has = re => re.test(html);
  const add = [];
  if (!has(/<meta[^>]+charset/i)) add.push('<meta charset="utf-8">');
  if (!has(/<meta[^>]+name=["']viewport["']/i)) add.push('<meta name="viewport" content="width=device-width, initial-scale=1">');
  if (!has(/<title[\s>]/i)) add.push(`<title>${esc(p.title)}</title>`);
  if (!has(/<meta[^>]+name=["']description["']/i)) add.push(`<meta name="description" content="${esc(p.description)}">`);
  if (!has(/<link[^>]+rel=["']canonical["']/i)) add.push(`<link rel="canonical" href="${url}">`);
  if (!has(/property=["']og:title["']/i)) add.push(`<meta property="og:title" content="${esc(p.title)}">`);
  if (!has(/property=["']og:description["']/i)) add.push(`<meta property="og:description" content="${esc(p.description)}">`);
  if (!has(/property=["']og:url["']/i)) add.push(`<meta property="og:url" content="${url}">`);
  if (!has(/property=["']og:type["']/i)) add.push('<meta property="og:type" content="website">');
  if (!has(/property=["']og:image["']/i)) add.push(`<meta property="og:image" content="${SITE_URL}/assets/logo.png">`);
  if (!has(/<link[^>]+rel=["'][^"']*icon/i)) {
    add.push('<link rel="icon" href="/assets/favicon.ico" sizes="16x16 32x32 48x48">');
    add.push('<link rel="icon" type="image/png" sizes="256x256" href="/assets/favicon-256.png">');
    add.push('<link rel="apple-touch-icon" href="/assets/apple-touch-icon.png">');
  }
  if (!add.length) return html;
  if (/<\/head>/i.test(html)) return html.replace(/<\/head>/i, `${add.join('\n')}\n</head>`);
  console.warn(`  ! ${p.slug}: no </head> found, SEO tags not added`);
  return html;
}

console.log(`postbuild: publishing client pages to ${SITE_URL}`);
const published = [];
for (const p of PAGES) {
  const from = join(pagesDir, p.file);
  if (!existsSync(from)) { console.warn(`  ! ${p.slug}: ${p.file} not found in src/assets/pages, skipped`); continue; }
  const out = join(dist, p.slug);
  await mkdir(out, { recursive: true });
  await writeFile(join(out, 'index.html'), prepare(await readFile(from, 'utf8'), p));
  published.push(p);
  console.log(`  + /${p.slug}/`);
}
if (existsSync(pagesDir)) {
  const known = new Set(PAGES.map(p => p.file));
  for (const f of await readdir(pagesDir)) {
    if (f.endsWith('.html') && !known.has(f)) console.warn(`  ! ${f} is in src/assets/pages but not in page.config.ts`);
  }
}

// ---- 3: sitemap, robots, 404 ----
const urls = [{ loc: `${SITE_URL}/`, priority: '1.0' }, ...published.map(p => ({ loc: `${SITE_URL}/${p.slug}/`, priority: '0.8' }))];
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  urls.map(u => `  <url><loc>${u.loc}</loc><lastmod>${today}</lastmod><priority>${u.priority}</priority></url>`).join('\n') + `\n</urlset>\n`;
await writeFile(join(dist, 'sitemap.xml'), sitemap);
await writeFile(join(dist, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /404/\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);

if (existsSync(join(dist, '404', 'index.html'))) await copyFile(join(dist, '404', 'index.html'), join(dist, '404.html'));

// ---- 4: site address ----
for (const f of ['index.html', '404.html', join('404', 'index.html'), 'index.csr.html']) {
  const file = join(dist, f);
  if (!existsSync(file)) continue;
  await writeFile(file, (await readFile(file, 'utf8')).replaceAll('__SITE_URL__', SITE_URL));
}
console.log(`postbuild: done (${published.length} client pages, sitemap with ${urls.length} URLs)`);

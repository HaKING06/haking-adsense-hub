import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

const rootHtml = fs.readdirSync(ROOT).filter((f) => f.endsWith('.html')).sort();
const enDir = path.join(ROOT, 'en');
const arDir = path.join(ROOT, 'ar');
const enHtml = fs.existsSync(enDir)
  ? fs.readdirSync(enDir).filter((f) => f.endsWith('.html')).sort().map((f) => `en/${f}`)
  : [];
const arHtml = fs.existsSync(arDir)
  ? fs.readdirSync(arDir).filter((f) => f.endsWith('.html')).sort().map((f) => `ar/${f}`)
  : [];

const htmlFiles = [...rootHtml, ...enHtml, ...arHtml];
let errors = [];
let warnings = [];
const titles = new Map();
const descriptions = new Map();

function stripTags(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<header[\s\S]*?<\/header>/gi, ' ')
    .replace(/<footer[\s\S]*?<\/footer>/gi, ' ')
    .replace(/<aside[\s\S]*?<\/aside>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

for (const file of htmlFiles) {
  const full = path.join(ROOT, file);
  const html = fs.readFileSync(full, 'utf8');
  const isEnFile = file.startsWith('en/');
  const isArFile = file.startsWith('ar/');
  const baseName = path.basename(file);

  if (!html.startsWith('<!doctype html>')) errors.push(`${file}: missing <!doctype html>`);
  if (isEnFile && !html.includes('<html lang="en" dir="ltr"')) errors.push(`${file}: missing <html lang="en" dir="ltr">`);
  if (isArFile && !html.includes('<html lang="ar" dir="rtl"')) errors.push(`${file}: missing <html lang="ar" dir="rtl">`);
  if (!isEnFile && !isArFile && !html.includes('<html lang="tr" dir="ltr"')) errors.push(`${file}: missing <html lang="tr" dir="ltr">`);

  if (baseName === '404.html') {
    if (html.includes('adsbygoogle.js')) errors.push(`404.html must NOT contain AdSense script`);
  } else {
    if (!html.includes('ca-pub-2827419116684137')) errors.push(`${file}: missing AdSense tag`);
  }
  if (!html.includes('rel="canonical"')) errors.push(`${file}: missing canonical`);
  if (!html.includes('property="og:image"')) errors.push(`${file}: missing og:image`);
  if ((isEnFile || isArFile) && (!html.includes('hreflang="en"') || !html.includes('hreflang="ar"'))) {
    errors.push(`${file}: missing reciprocal hreflang="en" / "ar"`);
  }
  if (!html.includes('id="order-modal"')) errors.push(`${file}: missing global #order-modal`);

  // Ensure retired HaKING Forum is completely removed
  if (/proje-haking-forum\.html|forum\.haking\.tr/i.test(html)) {
    errors.push(`${file}: contains retired HaKING Forum reference`);
  }

  // Unique title & description
  const tm = html.match(/<title>([^<]+)<\/title>/);
  const dm = html.match(/<meta name="description" content="([^"]+)"/);
  if (!tm) errors.push(`${file}: missing <title>`);
  else {
    if (titles.has(tm[1])) errors.push(`${file}: duplicate title with ${titles.get(tm[1])}`);
    titles.set(tm[1], file);
  }
  if (!dm) errors.push(`${file}: missing description`);
  else {
    if (descriptions.has(dm[1])) errors.push(`${file}: duplicate description with ${descriptions.get(dm[1])}`);
    descriptions.set(dm[1], file);
  }

  // JSON-LD validation
  const ldMatches = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  if (!ldMatches.length) errors.push(`${file}: missing JSON-LD`);
  for (const m of ldMatches) {
    try { JSON.parse(m[1]); }
    catch (e) { errors.push(`${file}: invalid JSON-LD: ${e.message}`); }
  }

  // Validate internal href & img src relative to the HTML file's directory
  const refs = [...html.matchAll(/(?:href|src)="([^"]+)"/g)].map((m) => m[1]);
  const fileDir = path.dirname(full);
  for (const ref of refs) {
    if (ref.startsWith('http://') || ref.startsWith('https://') || ref.startsWith('mailto:') || ref.startsWith('#') || ref.startsWith('data:')) continue;
    const clean = ref.split('#')[0].split('?')[0];
    if (!clean) continue;
    const resolved = clean.startsWith('/') ? path.join(ROOT, clean.slice(1)) : path.resolve(fileDir, clean);
    if (!fs.existsSync(resolved)) {
      errors.push(`${file}: broken local reference -> ${ref}`);
    }
  }

  if (/#(?:7c3aed|8b5cf6|a855f7|6366f1|4f46e5|090b14)/i.test(html)) {
    errors.push(`${file}: contains forbidden purple/AI dark hex color`);
  }
}

for (const retired of ['proje-haking-forum.html', 'en/proje-haking-forum.html', 'ar/proje-haking-forum.html']) {
  if (fs.existsSync(path.join(ROOT, retired))) errors.push(`Retired file still exists: ${retired}`);
}

for (const reqFile of [
  'ads.txt', 'robots.txt', 'sitemap.xml', 'sitemap-images.xml', 'halit-gunes.vcf',
  '.well-known/security.txt', 'rss.xml', 'llms.txt', 'llms-full.txt',
  'search-index.json', 'en/search-index.json', 'ar/search-index.json',
  'projects-quickview.json', 'en/projects-quickview.json', 'ar/projects-quickview.json',
  'manifest.webmanifest', 'browserconfig.xml', 'humans.txt', 'opensearch.xml', '_headers', 'favicon.ico',
]) {
  if (!fs.existsSync(path.join(ROOT, reqFile))) errors.push(`Missing required file: ${reqFile}`);
}

const adsTxt = fs.readFileSync(path.join(ROOT, 'ads.txt'), 'utf8').trim();
if (adsTxt !== 'google.com, pub-2827419116684137, DIRECT, f08c47fec0942fa0') {
  errors.push(`ads.txt altered unexpectedly: ${adsTxt}`);
}
const trQv = JSON.parse(fs.readFileSync(path.join(ROOT, 'projects-quickview.json'), 'utf8'));
const enQv = JSON.parse(fs.readFileSync(path.join(ROOT, 'en/projects-quickview.json'), 'utf8'));
const arQv = JSON.parse(fs.readFileSync(path.join(ROOT, 'ar/projects-quickview.json'), 'utf8'));
JSON.parse(fs.readFileSync(path.join(ROOT, 'search-index.json'), 'utf8'));
JSON.parse(fs.readFileSync(path.join(ROOT, 'en/search-index.json'), 'utf8'));
JSON.parse(fs.readFileSync(path.join(ROOT, 'ar/search-index.json'), 'utf8'));
JSON.parse(fs.readFileSync(path.join(ROOT, 'manifest.webmanifest'), 'utf8'));

if (trQv.length !== 20 || enQv.length !== 20 || arQv.length !== 20) {
  errors.push(`Expected 20 quickview projects per language, got TR=${trQv.length}, EN=${enQv.length}, AR=${arQv.length}`);
}
for (const [dirBase, list, lbl] of [
  [ROOT, trQv, 'projects-quickview.json'],
  [enDir, enQv, 'en/projects-quickview.json'],
  [arDir, arQv, 'ar/projects-quickview.json'],
]) {
  for (const item of list) {
    if (!fs.existsSync(path.resolve(dirBase, item.image))) errors.push(`${lbl} broken image -> ${item.image}`);
  }
}

const sm = fs.readFileSync(path.join(ROOT, 'sitemap.xml'), 'utf8');
const smCount = (sm.match(/<loc>/g) || []).length;

console.log(`VERIFIED ${htmlFiles.length} HTML files (${rootHtml.length} TR + ${enHtml.length} EN + ${arHtml.length} AR) | ${smCount} sitemap URLs | ${errors.length} errors`);
if (errors.length) {
  console.error('ERRORS:');
  errors.forEach((e) => console.error('  X', e));
  process.exit(1);
}
console.log('ALL CHECKS PASSED!');

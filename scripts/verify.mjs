import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

const rootHtml = fs.readdirSync(ROOT).filter((f) => f.endsWith('.html')).sort();
const enDir = path.join(ROOT, 'en');
const enHtml = fs.existsSync(enDir)
  ? fs.readdirSync(enDir).filter((f) => f.endsWith('.html')).sort().map((f) => `en/${f}`)
  : [];

const htmlFiles = [...rootHtml, ...enHtml];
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
  const baseName = path.basename(file);

  if (!html.startsWith('<!doctype html>')) errors.push(`${file}: missing <!doctype html>`);
  if (isEnFile && !html.includes('<html lang="en"')) errors.push(`${file}: missing <html lang="en">`);
  if (!isEnFile && !html.includes('<html lang="tr"')) errors.push(`${file}: missing <html lang="tr">`);

  if (baseName === '404.html') {
    if (html.includes('adsbygoogle.js')) errors.push(`404.html must NOT contain AdSense script (policy violation)`);
  } else {
    if (!html.includes('ca-pub-2827419116684137')) errors.push(`${file}: missing AdSense tag`);
  }
  if (!html.includes('rel="canonical"')) errors.push(`${file}: missing canonical`);
  if (!html.includes('property="og:image"')) errors.push(`${file}: missing og:image`);
  if (isEnFile && !html.includes('hreflang="en"')) errors.push(`${file}: missing hreflang="en"`);

  // Ensure retired HaKING Forum is completely removed
  if (/proje-haking-forum\.html|forum\.haking\.tr/i.test(html)) {
    errors.push(`${file}: contains retired HaKING Forum reference`);
  }

  // Check unique title & description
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

  // Validate every JSON-LD block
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

  // Check for forbidden purple tones in inline styles
  if (/#(?:7c3aed|8b5cf6|a855f7|6366f1|4f46e5|090b14)/i.test(html)) {
    errors.push(`${file}: contains old purple/AI dark hex color`);
  }

  // Word count check on main content (excluding 404 & sitemap)
  if (baseName !== '404.html' && baseName !== 'site-haritasi.html') {
    const mainMatch = html.match(/<main[^>]*>([\s\S]*?)<\/main>/i);
    const words = mainMatch ? stripTags(mainMatch[1]).split(/\s+/).filter(Boolean).length : 0;
    if (words < 240) warnings.push(`${file}: low word count (${words} words)`);
  }
}

// Ensure retired file does not exist
if (fs.existsSync(path.join(ROOT, 'proje-haking-forum.html'))) {
  errors.push('Retired proje-haking-forum.html still exists on disk');
}
if (fs.existsSync(path.join(ROOT, 'en', 'proje-haking-forum.html'))) {
  errors.push('Retired en/proje-haking-forum.html still exists on disk');
}

// Validate required root & EN files
for (const reqFile of [
  'ads.txt', 'robots.txt', 'sitemap.xml', 'sitemap-images.xml', 'halit-gunes.vcf',
  '.well-known/security.txt', 'rss.xml', 'llms.txt', 'llms-full.txt',
  'search-index.json', 'en/search-index.json',
  'projects-quickview.json', 'en/projects-quickview.json',
  'manifest.webmanifest', 'browserconfig.xml', 'humans.txt', 'opensearch.xml', '_headers', 'favicon.ico',
]) {
  if (!fs.existsSync(path.join(ROOT, reqFile))) errors.push(`Missing required file: ${reqFile}`);
}

const adsTxt = fs.readFileSync(path.join(ROOT, 'ads.txt'), 'utf8').trim();
if (adsTxt !== 'google.com, pub-2827419116684137, DIRECT, f08c47fec0942fa0') {
  errors.push(`ads.txt altered unexpectedly: ${adsTxt}`);
}
const robotsTxt = fs.readFileSync(path.join(ROOT, 'robots.txt'), 'utf8');
if (!robotsTxt.includes('sitemap-images.xml')) {
  errors.push('robots.txt missing sitemap-images.xml directive');
}
const imgSm = fs.readFileSync(path.join(ROOT, 'sitemap-images.xml'), 'utf8');
const imgLocs = [...imgSm.matchAll(/<image:loc>https:\/\/haking\.tr\/([^<]+)<\/image:loc>/g)].map((m) => m[1]);
if (imgLocs.length < 25) errors.push(`sitemap-images.xml has too few images (${imgLocs.length})`);
for (const rel of imgLocs) {
  if (!fs.existsSync(path.join(ROOT, rel))) errors.push(`sitemap-images.xml broken image -> ${rel}`);
}
const vcf = fs.readFileSync(path.join(ROOT, 'halit-gunes.vcf'), 'utf8');
if (!vcf.includes('BEGIN:VCARD') || !vcf.includes('Halit Güneş')) {
  errors.push('halit-gunes.vcf invalid vCard content');
}

const trSearch = JSON.parse(fs.readFileSync(path.join(ROOT, 'search-index.json'), 'utf8'));
const enSearch = JSON.parse(fs.readFileSync(path.join(ROOT, 'en/search-index.json'), 'utf8'));
const trQv = JSON.parse(fs.readFileSync(path.join(ROOT, 'projects-quickview.json'), 'utf8'));
const enQv = JSON.parse(fs.readFileSync(path.join(ROOT, 'en/projects-quickview.json'), 'utf8'));
JSON.parse(fs.readFileSync(path.join(ROOT, 'manifest.webmanifest'), 'utf8'));

if (trQv.length !== 20) errors.push(`Expected 20 TR quickview projects, got ${trQv.length}`);
if (enQv.length !== 20) errors.push(`Expected 20 EN quickview projects, got ${enQv.length}`);
for (const item of trQv) {
  if (!fs.existsSync(path.join(ROOT, item.image))) errors.push(`projects-quickview.json broken image -> ${item.image}`);
}
for (const item of enQv) {
  if (!fs.existsSync(path.resolve(enDir, item.image))) errors.push(`en/projects-quickview.json broken image -> ${item.image}`);
}
if (JSON.stringify(trSearch).includes('forum.haking.tr') || JSON.stringify(enSearch).includes('forum.haking.tr')) {
  errors.push('Search index still references forum.haking.tr');
}

// Verify sitemap URLs
const sm = fs.readFileSync(path.join(ROOT, 'sitemap.xml'), 'utf8');
const smCount = (sm.match(/<loc>/g) || []).length;

console.log(`VERIFIED ${htmlFiles.length} HTML files (${rootHtml.length} TR + ${enHtml.length} EN) | ${smCount} sitemap URLs | ${imgLocs.length} indexed images | ${errors.length} errors | ${warnings.length} warnings`);
if (warnings.length) {
  console.log('WARNINGS:');
  warnings.forEach((w) => console.log('  !', w));
}
if (errors.length) {
  console.error('ERRORS:');
  errors.forEach((e) => console.error('  X', e));
  process.exit(1);
}
console.log('ALL CHECKS PASSED!');

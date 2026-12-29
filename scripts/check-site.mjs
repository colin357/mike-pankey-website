// Checks the built site in dist/: links, anchors, metadata, headings, alt text and JSON-LD.
import { readdirSync, readFileSync, existsSync, statSync } from 'node:fs';
import { join } from 'node:path';

const dist = new URL('../dist/', import.meta.url).pathname;
const files = readdirSync(dist, { recursive: true }).filter((f) => f.endsWith('.html'));
const errors = [];
const seen = { title: new Map(), description: new Map() };
const html = Object.fromEntries(files.map((f) => [f, readFileSync(join(dist, f), 'utf8')]));
const decode = (s) => s.replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, '&');

for (const [file, src] of Object.entries(html)) {
  const bad = (m) => errors.push(`${file}: ${m}`);
  const title = decode(src.match(/<title>(.*?)<\/title>/)?.[1] ?? '');
  const description = decode(src.match(/<meta name="description" content="(.*?)"/)?.[1] ?? '');
  if (title.length < 20 || title.length > 65) bad(`title is ${title.length} characters: ${title}`);
  if (file !== '404.html' && (description.length < 70 || description.length > 165)) bad(`description is ${description.length} characters`);
  for (const [k, v] of [['title', title], ['description', description]]) {
    if (seen[k].has(v)) bad(`same ${k} as ${seen[k].get(v)}`);
    seen[k].set(v, file);
  }
  const h1 = src.match(/<h1[\s>]/g)?.length ?? 0;
  if (h1 !== 1) bad(`${h1} h1 elements`);
  if (!src.includes('rel="canonical"')) bad('no canonical');
  for (const [img] of src.matchAll(/<img\b[^>]*>/g)) if (!/\balt(=|\s|>)/.test(img)) bad('image without alt');
  const ids = [...src.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  if (new Set(ids).size !== ids.length) bad('duplicate id');
  for (const [, json] of src.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)) {
    try {
      const faq = JSON.parse(json)['@graph'].find((n) => n['@type'] === 'FAQPage');
      const text = decode(src.replace(/<script.*?<\/script>/gs, ''));
      for (const q of faq?.mainEntity ?? []) if (!text.includes(q.acceptedAnswer.text)) bad(`FAQ markup not visible on page: ${q.name}`);
    } catch (e) { bad(`JSON-LD: ${e.message}`); }
  }
  for (const [, link] of src.matchAll(/<a\b[^>]*\shref="([^"]+)"/g)) {
    if (/^(https?:|mailto:|tel:)/.test(link)) continue;
    const [path, hash] = link.split('#');
    const target = path ? join(path.slice(1), 'index.html') : file;
    if (!html[target]) { bad(`broken link ${link}`); continue; }
    if (hash && !html[target].includes(`id="${hash}"`)) bad(`broken anchor ${link}`);
  }
}
for (const f of ['robots.txt', 'llms.txt', 'sitemap-index.xml', 'og.jpg', 'favicon.svg']) if (!existsSync(join(dist, f)) || !statSync(join(dist, f)).size) errors.push(`missing or empty ${f}`);

console.log(errors.length ? errors.join('\n') : `OK: ${files.length} pages, no problems.`);
process.exit(errors.length ? 1 : 0);

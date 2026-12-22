/**
 * Runs the built edge Worker + static assets locally in workerd (Miniflare)
 * and checks geo-language routing and legacy redirects.
 *
 * Usage: npm run build:cf && npm run test:worker
 */
import { Miniflare } from 'miniflare';
import path from 'node:path';
const root = process.cwd();
const out = path.join(root, '.cloudflare/output/v1/workers/default');
const fs = await import('node:fs');
const wc = JSON.parse(fs.readFileSync(path.join(out, 'worker.config.json'), 'utf8'));
const mf = new Miniflare({ workers: [{
  config: {
    name: wc.name,
    compatibilityDate: wc.compatibilityDate,
    env: wc.env,
    assets: { ...wc.assets, directory: path.join(out, 'assets'), hasUserWorker: true },
    manifest: {
      mainModule: 'worker.js',
      modulesRoot: path.join(out, 'bundle'),
      modules: { 'worker.js': { type: 'esm', contents: fs.readFileSync(path.join(out, 'bundle/worker.js'), 'utf8') } },
    },
  },
}] });
const base = 'https://dszczepanski.dev';
let fail = 0;
async function t(name, url, { method = 'GET', headers = {}, cf } = {}, expect) {
  const res = await mf.dispatchFetch(base + url, { method, headers, cf, redirect: 'manual' });
  const body = method === 'HEAD' ? '' : await res.text();
  const got = { status: res.status, location: res.headers.get('location'), vary: res.headers.get('vary'), cc: res.headers.get('cache-control'), cookie: res.headers.get('set-cookie'), lang: (body.match(/<html lang="(\w+)"/) || [])[1] };
  const ok = Object.entries(expect).every(([k, v]) => got[k] === v) && got.cookie === null;
  if (!ok) fail++;
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name.padEnd(48)} ${JSON.stringify(got)}`);
}
const DE = { country: 'DE' };
await t('root, DE, no Accept-Language → /en/', '/', { cf: DE }, { status: 302, location: base + '/en/', vary: 'Accept-Language, CF-IPCountry', cc: 'private, no-store' });
await t('HEAD root, DE → /en/', '/', { method: 'HEAD', cf: DE }, { status: 302, location: base + '/en/' });
await t('root, DE, AL en-US,en;q=0.9,pl;q=0.8 → /en/', '/', { cf: DE, headers: { 'Accept-Language': 'en-US,en;q=0.9,pl;q=0.8' } }, { status: 302 });
await t('root, DE, AL pl-PL,pl;q=0.9,en;q=0.8 → PL', '/', { cf: DE, headers: { 'Accept-Language': 'pl-PL,pl;q=0.9,en;q=0.8' } }, { status: 200, lang: 'pl' });
await t('root, DE, AL de,en;q=0.5,pl;q=0.5 (pl==en) → PL', '/', { cf: DE, headers: { 'Accept-Language': 'de,en;q=0.5,pl;q=0.5' } }, { status: 200, lang: 'pl' });
await t('root, DE, AL de,en;q=0.8,pl;q=0.3 → /en/', '/', { cf: DE, headers: { 'Accept-Language': 'de,en;q=0.8,pl;q=0.3' } }, { status: 302 });
await t('root, DE, AL de,pl;q=0.7 (no en) → PL', '/', { cf: DE, headers: { 'Accept-Language': 'de,pl;q=0.7' } }, { status: 200, lang: 'pl' });
await t('root, DE, AL pl;q=0 → /en/', '/', { cf: DE, headers: { 'Accept-Language': 'de,pl;q=0' } }, { status: 302 });
await t('/?lang=pl, DE → PL', '/?lang=pl', { cf: DE }, { status: 200, lang: 'pl' });
await t('root, DE, Googlebot → PL', '/', { cf: DE, headers: { 'User-Agent': 'Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)' } }, { status: 200, lang: 'pl' });
await t('root, US, LinkedInBot → PL', '/', { cf: { country: 'US' }, headers: { 'User-Agent': 'LinkedInBot/1.0' } }, { status: 200 });
await t('root, DE, WhatsApp preview → PL', '/', { cf: DE, headers: { 'User-Agent': 'WhatsApp/2.23' } }, { status: 200 });
await t('root, DE, Referer www internal → PL', '/', { cf: DE, headers: { Referer: 'https://www.dszczepanski.dev/en/' } }, { status: 200, lang: 'pl' });
await t('root, DE, Referer apex internal → PL', '/', { cf: DE, headers: { Referer: 'https://dszczepanski.dev/projekty/kilov/' } }, { status: 200 });
await t('root, DE, Referer external → /en/', '/', { cf: DE, headers: { Referer: 'https://dszczepanski.dev.evil.example/' } }, { status: 302 });
await t('root, DE, Referer garbage → /en/', '/', { cf: DE, headers: { Referer: 'not a url' } }, { status: 302 });
await t('root, PL → PL (Vary set)', '/', { cf: { country: 'PL' } }, { status: 200, lang: 'pl', vary: 'Accept-Language, CF-IPCountry' });
await t('root, no country → PL', '/', {}, { status: 200, lang: 'pl' });
await t('root + utm, US → /en/?utm…', '/?utm_source=x', { cf: { country: 'US' } }, { status: 302, location: base + '/en/?utm_source=x' });
await t('/en/, DE → EN asset', '/en/', { cf: DE }, { status: 200, lang: 'en' });
await t('/projekty/fitapp → 301', '/projekty/fitapp', {}, { status: 301, location: base + '/projekty/kilov/' });
await t('/projekty/fitapp/ → 301', '/projekty/fitapp/', {}, { status: 301, location: base + '/projekty/kilov/' });
await t('/en/projects/fitapp → 301', '/en/projects/fitapp', {}, { status: 301, location: base + '/en/projects/kilov/' });
await t('/en/projects/fitapp/?x=1 → 301 keeps query', '/en/projects/fitapp/?x=1', {}, { status: 301, location: base + '/en/projects/kilov/?x=1' });
await t('/projekty/kilov/ → 200 PL', '/projekty/kilov/', {}, { status: 200, lang: 'pl' });
await t('/en/projects/kilov/ → 200 EN', '/en/projects/kilov/', {}, { status: 200, lang: 'en' });
await t('/nope → 404 page', '/nope', {}, { status: 404, lang: 'pl' });
await t('/projekty/fitapp/index.html → 404 (no stale page)', '/projekty/fitapp/index.html', {}, { status: 404 });
await mf.dispose();
console.log(fail ? `\n${fail} FAILED` : '\nALL PASSED');
process.exit(fail ? 1 : 0);

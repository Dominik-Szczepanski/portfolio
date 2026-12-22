/**
 * Edge entrypoint for dszczepanski.dev.
 *
 * Runs ONLY for the paths listed in `assets.runWorkerFirst` (cloudflare.config.ts):
 * the root `/` (geo-language routing) and the legacy FitApp URLs (301 → Kilov).
 * Every other request (`/_astro/*`, `/en/*`, images, fonts…) is served straight
 * from Workers Static Assets without invoking this code.
 *
 * Zero cookies, zero storage, zero tracking: the decision is made per request
 * from headers Cloudflare already provides.
 *
 * `Env` (with the `ASSETS` binding) is generated from cloudflare.config.ts by
 * `cf workers types` into .cloudflare/types/index.d.ts.
 */

const LEGACY_REDIRECTS: Readonly<Record<string, string>> = {
  '/projekty/fitapp': '/projekty/kilov/',
  '/projekty/fitapp/': '/projekty/kilov/',
  '/en/projects/fitapp': '/en/projects/kilov/',
  '/en/projects/fitapp/': '/en/projects/kilov/',
};

const BOT_USER_AGENT =
  /bot|crawl|spider|slurp|facebookexternalhit|linkedinbot|twitterbot|discordbot|slackbot|whatsapp|telegrambot|applebot|preview/i;

const INTERNAL_ORIGINS = new Set(['https://dszczepanski.dev', 'https://www.dszczepanski.dev']);

const ROOT_VARY = 'Accept-Language, CF-IPCountry';

/** Highest q-value for a primary language subtag (e.g. `pl` matches `pl`, `pl-PL`). */
function languageQuality(acceptLanguage: string, primary: string): number {
  let best = 0;
  for (const part of acceptLanguage.split(',')) {
    const [rawTag = '', ...params] = part.trim().split(';');
    const tag = rawTag.trim().toLowerCase();
    if (tag !== primary && !tag.startsWith(`${primary}-`)) continue;

    let q = 1;
    for (const param of params) {
      const [key, value] = param.trim().split('=');
      if (key?.trim().toLowerCase() === 'q') {
        const parsed = Number.parseFloat(value ?? '');
        q = Number.isFinite(parsed) ? Math.min(Math.max(parsed, 0), 1) : 0;
      }
    }
    if (q > best) best = q;
  }
  return best;
}

function prefersPolish(acceptLanguage: string | null): boolean {
  if (!acceptLanguage) return false;
  const header = acceptLanguage.trim().toLowerCase();
  if (header.startsWith('pl')) return true;

  const pl = languageQuality(header, 'pl');
  return pl > 0 && pl >= languageQuality(header, 'en');
}

function isInternalReferer(referer: string | null): boolean {
  if (!referer) return false;
  try {
    return INTERNAL_ORIGINS.has(new URL(referer).origin);
  } catch {
    return false;
  }
}

function shouldRedirectToEnglish(request: Request): boolean {
  const url = new URL(request.url);
  if (url.searchParams.get('lang') === 'pl') return false;

  const headers = request.headers;
  if (BOT_USER_AGENT.test(headers.get('User-Agent') ?? '')) return false;
  if (isInternalReferer(headers.get('Referer'))) return false;
  if (prefersPolish(headers.get('Accept-Language'))) return false;

  const country = request.cf?.country;
  return typeof country === 'string' && country !== '' && country !== 'PL';
}

function redirect(location: URL, status: 301 | 302, extraHeaders: HeadersInit = {}): Response {
  const headers = new Headers(extraHeaders);
  headers.set('Location', location.toString());
  return new Response(null, { status, headers });
}

export default {
  async fetch(request, env): Promise<Response> {
    const url = new URL(request.url);

    const legacyTarget = LEGACY_REDIRECTS[url.pathname];
    if (legacyTarget) {
      const target = new URL(legacyTarget, url.origin);
      target.search = url.search;
      return redirect(target, 301);
    }

    const isRootDocument = url.pathname === '/' && (request.method === 'GET' || request.method === 'HEAD');
    if (!isRootDocument) {
      return env.ASSETS.fetch(request);
    }

    if (shouldRedirectToEnglish(request)) {
      const target = new URL('/en/', url.origin);
      target.search = url.search;
      return redirect(target, 302, {
        Vary: ROOT_VARY,
        'Cache-Control': 'private, no-store',
      });
    }

    // Serve the Polish homepage. Its content negotiation depends on the same
    // request headers, so tell shared caches not to reuse it blindly.
    const asset = await env.ASSETS.fetch(request);
    const response = new Response(asset.body, asset);
    response.headers.append('Vary', ROOT_VARY);
    return response;
  },
} satisfies ExportedHandler<Env>;

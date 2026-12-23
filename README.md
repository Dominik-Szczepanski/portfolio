# dszczepanski.dev

Personal portfolio of Dominik Szczepański: projects, the way I work, and contact details. Available in Polish and English.

**Live:** [dszczepanski.dev](https://dszczepanski.dev)

## Stack

- **[Astro](https://astro.build)**: fully static output, with project write-ups in content collections
- **[Tailwind CSS v4](https://tailwindcss.com)** and self-hosted fonts
- **[Cloudflare Workers Static Assets](https://developers.cloudflare.com/workers/static-assets/)**: hosting, plus a small edge Worker
- **TypeScript**, with the Worker tested locally in Miniflare

## Language detection

The Worker picks the language for `/` from the `Accept-Language` header and the visitor's country. Visitors from Poland, or whose browser prefers Polish, get the Polish page; visitors from other countries are redirected to `/en/`. Crawlers, internal navigation and `/?lang=pl` are never redirected. The Worker sets no cookies and stores nothing. Pages other than `/` and a few legacy redirects are served directly as static assets.

## Lighthouse

| Performance | Accessibility | Best Practices | SEO |
|---|---|---|---|
| 100 | 100 | 100 | 100 |

## Development

```bash
npm install
npm run dev          # local dev server
npm run check        # generate Worker types, astro check, tsc
npm run build        # static build into dist/
npm run build:cf     # static build + Worker, ready for Cloudflare
npm run test:worker  # routing and redirect tests (run build:cf first)
```

## Structure

| Path | Contents |
|---|---|
| `src/pages/` | Routes, with English under `en/` |
| `src/components/` | Page sections and the project layout |
| `src/content/projects/` | Project write-ups (PL / EN) |
| `src/i18n/content.ts` | Interface copy in both languages |
| `src/worker.ts` | Edge Worker: language routing and legacy redirects |
| `scripts/` | Cloudflare build output and Worker tests |
| `cloudflare.config.ts` | Worker, domain and asset configuration |

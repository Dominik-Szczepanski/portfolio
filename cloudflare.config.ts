import { bindings, defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "dominik-portfolio",
    compatibilityDate: "2026-12-16",
    // Tiny edge Worker: `/` geo-language routing + legacy FitApp → Kilov 301s.
    // Built into .cloudflare/output by scripts/build-cloudflare.mjs (static
    // Astro emits no Worker bundle itself), then deployed with --prebuilt.
    entrypoint: "./src/worker.ts",
    domains: ["dszczepanski.dev", "www.dszczepanski.dev"],
    env: {
      ASSETS: bindings.assets(),
    },
    assets: {
      notFoundHandling: "404-page",
      // Only these paths invoke the Worker; everything else (/_astro/*, /en/*,
      // /og-image.png, fonts…) is served directly from static assets.
      runWorkerFirst: [
        "/",
        "/projekty/fitapp",
        "/projekty/fitapp/",
        "/en/projects/fitapp",
        "/en/projects/fitapp/",
      ],
    },
    observability: {
      enabled: true,
      traces: {
        enabled: true,
      },
    },
  },
});

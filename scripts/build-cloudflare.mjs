/**
 * Writes Cloudflare Build Output (`.cloudflare/output/v1/`) for this project:
 * the static Astro site from `dist/` as Workers Static Assets, plus the tiny
 * edge Worker (`src/worker.ts`) that handles `/` language routing and legacy
 * redirects.
 *
 * Why a script: with a Worker entrypoint, `cf build` delegates to the
 * framework (`astro build`), and a fully static Astro build emits no Worker
 * bundle. This script keeps `cloudflare.config.ts` as the single source of
 * truth (it is loaded and validated with Cloudflare's own parser) and writes
 * the Build Output that `cf deploy --prebuilt` uploads. No Wrangler config.
 *
 * Usage: astro build && node scripts/build-cloudflare.mjs
 */
import { existsSync } from 'node:fs';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';
import { loadAndParseConfig } from '@cloudflare/config';
import {
  cleanBuildOutputDir,
  getWorkerBundleDir,
  readBuildOutput,
  writeAssets,
  writeRootConfig,
  writeWorkerConfig,
} from '@cloudflare/build-output-utils';
import ts from 'typescript';

const root = process.cwd();
const distDir = path.join(root, 'dist');
const MAIN_MODULE = 'worker.js';

if (!existsSync(path.join(distDir, 'index.html'))) {
  throw new Error('dist/index.html not found — run `astro build` first.');
}

const buildContext = { isPreview: false, mode: 'production' };
const { config } = await loadAndParseConfig(path.join(root, 'cloudflare.config.ts'), buildContext);
const worker = config.worker;
if (!worker?.entrypoint) {
  throw new Error('cloudflare.config.ts must define worker.entrypoint.');
}

// The entrypoint is dependency-free by design, so a plain TypeScript
// transpile is a complete bundle. Refuse anything that would need bundling.
const entryPath = path.resolve(root, worker.entrypoint);
const source = await readFile(entryPath, 'utf8');
if (/^\s*import\s|^\s*export\s+[^;]*\sfrom\s/m.test(source)) {
  throw new Error(`${path.relative(root, entryPath)} must not import modules (it is transpiled, not bundled).`);
}
const { outputText, diagnostics } = ts.transpileModule(source, {
  fileName: entryPath,
  reportDiagnostics: true,
  compilerOptions: {
    target: ts.ScriptTarget.ES2024,
    module: ts.ModuleKind.ESNext,
    removeComments: false,
  },
});
if (diagnostics?.length) {
  throw new Error(ts.formatDiagnostics(diagnostics, ts.createCompilerHost({})));
}

await cleanBuildOutputDir(root);
await writeRootConfig({
  root,
  settings: { accountId: config.accountId, complianceRegion: config.complianceRegion },
  buildContext,
  producer: { name: 'dominik-portfolio/build-cloudflare', version: '1.0.0' },
});

const bundleDir = getWorkerBundleDir(root);
await mkdir(bundleDir, { recursive: true });
await writeFile(path.join(bundleDir, MAIN_MODULE), outputText);

await writeAssets({ root, sourceDirectory: distDir });
await writeWorkerConfig({
  root,
  config: worker,
  manifest: { type: 'partial', mainModule: MAIN_MODULE, modules: {} },
});

// Validate the tree with the same reader `cf deploy --prebuilt` uses.
await readBuildOutput(root);
console.log(`Build Output written to .cloudflare/output/v1 (Worker "${worker.name}" + static assets from dist/).`);

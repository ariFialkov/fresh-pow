import { existsSync, readdirSync, renameSync, rmSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { defineConfig } from 'vite';

// The model files are glTF binaries whatever they are called: GLTFLoader
// reads the magic bytes, not the name. The platform Fresh Pow is uploaded to
// rejects `.glb` on its file-type allowlist and accepts `.fbx`, so every build
// ships the same bytes under `.fbx` — no flag needed. VITE_MODEL_EXT picks
// another (`VITE_MODEL_EXT=glb npm run build` for the plain names). This is
// the one place the extension is decided: the game reads it via __MODEL_EXT__,
// and this plugin renames what lands in dist/models to match.
const MODEL_EXT = (process.env.VITE_MODEL_EXT || 'fbx').replace(/^\./, '');
const PUBLIC_MODELS = resolve('public/models');

function modelExtension() {
  let outDir = 'dist';
  // the .fbx in public/models are the originals the tools/*.html converters
  // read in dev; nothing at runtime loads them, so they stay out of the build
  const toolSources = existsSync(PUBLIC_MODELS)
    ? readdirSync(PUBLIC_MODELS).filter((f) => f.endsWith('.fbx'))
    : [];

  return {
    name: 'fresh-pow-model-extension',
    configResolved(cfg) {
      outDir = cfg.build.outDir;
    },
    // dev serves public/ straight off disk, where the files are still .glb
    configureServer(server) {
      if (MODEL_EXT === 'glb') return;
      server.middlewares.use((req, _res, next) => {
        const [path, query] = (req.url || '').split('?');
        if (path.startsWith('/models/') && path.endsWith(`.${MODEL_EXT}`)) {
          const glb = `${path.slice(0, -MODEL_EXT.length)}glb`;
          // only when a .glb of that name really exists, so the tools' own
          // .fbx requests are left alone
          if (existsSync(join(PUBLIC_MODELS, glb.slice('/models/'.length)))) {
            req.url = query ? `${glb}?${query}` : glb;
          }
        }
        next();
      });
    },
    closeBundle() {
      const dir = resolve(outDir, 'models');
      if (!existsSync(dir)) return;
      for (const f of toolSources) rmSync(join(dir, f), { force: true });
      if (MODEL_EXT === 'glb') return;
      for (const f of readdirSync(dir)) {
        if (f.endsWith('.glb')) renameSync(join(dir, f), join(dir, `${f.slice(0, -3)}${MODEL_EXT}`));
      }
    },
  };
}

// The Rollerz platform: every round's result, every balance and every payout
// comes from its servers, through two scripts loaded ahead of the game — the
// SDK, then the Ragency engine that certifies what the game shows. The
// testing environment is the default for every build, as the platform asks
// of anything uploaded to its beta; a release sets
//   VITE_ROLLERZ_URL=https://prod.rollerz.dev npm run build
// The value is checked here, at build time: a typo, a stray http:// or any
// other host would hand the game's money flow to a script nobody vetted, so
// it fails the build instead of shipping.
const ROLLERZ_ORIGINS = ['https://test.rollerz.dev', 'https://prod.rollerz.dev'];
const ROLLERZ_URL = (process.env.VITE_ROLLERZ_URL || ROLLERZ_ORIGINS[0]).replace(/\/+$/, '');
if (!ROLLERZ_ORIGINS.includes(ROLLERZ_URL)) {
  throw new Error(`VITE_ROLLERZ_URL must be one of ${ROLLERZ_ORIGINS.join(', ')} — got "${ROLLERZ_URL}"`);
}

function rollerzScripts() {
  return {
    name: 'fresh-pow-rollerz-scripts',
    // in <head>, SDK first and Ragency second, from the same environment —
    // the order and placement the platform documents
    // — the game's own page only, not the asset tools under tools/
    transformIndexHtml: (html, ctx) => (/(^|\/)index\.html$/.test(ctx.path) && !ctx.path.includes('/tools/')
      ? [
        { tag: 'script', attrs: { src: `${ROLLERZ_URL}/sdk/sdk.global.js` }, injectTo: 'head' },
        { tag: 'script', attrs: { src: `${ROLLERZ_URL}/ragency/ragency.global.js` }, injectTo: 'head' },
      ]
      : []),
  };
}

export default defineConfig({
  // Relative base so the built app works from any static host or sub-path
  base: './',
  plugins: [modelExtension(), rollerzScripts()],
  define: {
    __ROLLERZ_URL__: JSON.stringify(ROLLERZ_URL),
    __MODEL_EXT__: JSON.stringify(MODEL_EXT),
  },
  build: {
    target: 'es2020',
    chunkSizeWarningLimit: 1200,
  },
});

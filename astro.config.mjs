// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// Vercel sets VERCEL_PROJECT_PRODUCTION_URL at build time, so links in the sitemap and
// share previews always point at the real domain. Set SITE_URL to override (e.g. a custom domain).
const site =
  process.env.SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : 'http://localhost:4321');

// https://astro.build/config
export default defineConfig({
  site,
  // Page addresses never end in a slash; vercel.json has the matching setting for production.
  trailingSlash: 'never',
  integrations: [sitemap()],
  // Generate strict SHA-256 CSP meta tags for Astro's inlined scripts and styles.
  security: {
    csp: {
      directives: [
        "default-src 'self'",
        "object-src 'self'", // PDF drawings embedded via <object type="application/pdf">
        "base-uri 'none'",
        "form-action 'none'",
        "img-src 'self' data: blob:",
        "font-src 'self' data:",
        "connect-src 'self'",
      ],
      scriptDirective: {
        // 'wasm-unsafe-eval' is required by three.js MeshoptDecoder (WebAssembly) for compressed .glb models.
        resources: ["'self'", "'wasm-unsafe-eval'"],
      },
      styleDirective: {
        // Inline <style> elements are hashed; `attribute` allows style="..." on Shiki tokens and color swatches.
        resources: [
          { resource: "'self'", kind: 'element' },
          { resource: "'unsafe-inline'", kind: 'attribute' },
        ],
      },
    },
  },
  // The stylesheet is small; inlining it removes a render-blocking request.
  build: { inlineStylesheets: 'always' },
  // Fetch a page when a link is hovered or tapped, so the page transition starts right away.
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  // Code blocks in write-ups use the same light/dark themes as the source viewer.
  markdown: { shikiConfig: { themes: { light: 'github-light', dark: 'github-dark-dimmed' } } },
  vite: {
    plugins: [tailwindcss()],
    // three.js is imported lazily, so the dev server can't discover it up front. Without this,
    // the first visit to a 3D page can get a 504 "Outdated Optimize Dep" and the viewer never loads.
    optimizeDeps: {
      include: [
        'three',
        'three/addons/loaders/GLTFLoader.js',
        'three/addons/controls/OrbitControls.js',
        'three/addons/environments/RoomEnvironment.js',
        'three/addons/libs/meshopt_decoder.module.js',
        'three/addons/lines/LineSegments2.js',
        'three/addons/lines/LineSegmentsGeometry.js',
        'three/addons/lines/LineMaterial.js',
      ],
    },
    // The 3D viewer (three.js) is ~170 KB gzipped and only loads on pages with a model.
    build: { chunkSizeWarningLimit: 1200 },
  },
});

// How Cloudflare hosts the game. Read by cf, Cloudflare's command line tool.
import { defineConfig } from 'cf/config';

export default defineConfig({
  worker: {
    name: 'cats-site',
    compatibilityDate: '2026-12-31',
    // Every deploy points this address at the Worker.
    domains: ['cats.andernet.dev'],
    // A branch's test copy gets an address of its own.
    previewUrls: true,
    // The files come from the folder in the deploy command: `cf deploy ./public`.
    // No server code runs, and Cloudflare serves files like these for free.
    assets: {
      // An address that doesn't exist shows public/404.html, as before.
      notFoundHandling: '404-page',
    },
  },
});

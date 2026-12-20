# Core Vision Software Development – company site

Angular 21 site: home page (services, our work with live previews, NearDrop, process, about, FAQ, contact)
plus a build step that publishes each client page as its own real page.

## Run locally
    npm install
    npm start          # http://localhost:4200  (client pages show at /<slug>)

Needs Node 20.19+, 22.12+ or 24+  (check with `node -v`).

## Before you deploy
1. Copy your client HTML files into `src/assets/pages/` (file name = slug + `.html`, as in `page.config.ts`).
2. Open `src/site.json` and fill in `contact.email`, `contact.phone` and `contact.whatsapp`
   (WhatsApp as digits with country code, e.g. 919000000000). Empty fields are simply hidden.
3. When you move to a custom domain, change `url` in `src/site.json`.

## Add a client
1. Add `src/assets/pages/<slug>.html`
2. Add one entry in `src/app/core/page.config.ts` (optional `image`, `location`, `showcase: false`)
3. Build. The page appears in "Our work", at `/<slug>/`, and in `sitemap.xml`.

## Render settings (static site)
- Build command:   `npm install && npm run build`
- Publish directory: `dist/static-sites`
- Remove any "/* -> /index.html" rewrite rule so unknown addresses show the 404 page.

`npm run build` runs `ng build` and then `scripts/postbuild.mjs` automatically.

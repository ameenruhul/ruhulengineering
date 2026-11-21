# Ruhul Engineering

A local, photography-led engineering journal built with Next.js 16.4.6 (App Router), React 19.3.1, TypeScript and Tailwind CSS 4. No CMS, backend credentials, tracking or external image hotlinks.

## Run locally

With Node.js 22.13+ or a current LTS release and npm installed:

```sh
npm install
npm run dev
```

Open http://localhost:3000. The development server is currently left running for review. Stop it with Ctrl+C in its terminal when finished.

This Mac supplies Node through Codex but does not have npm on its normal PATH. A workspace-local npm was prepared in the ignored `.tools/` folder. On this Mac you can use `./scripts/npm-local.sh run dev` (and the same wrapper for build, lint, typecheck or test:e2e). No global shell settings were changed. The wrapper's Codex fallback is specific to this Mac; use normal npm elsewhere.

## Checks and production

```sh
npm run lint
npm run typecheck
npm run test:e2e
npm run build
npm start
```

The Playwright suite expects the dev server at port 3000 and Google Chrome installed. It checks all 11 content routes at 1440px and 390px, images, overflow, menu keyboard behaviour, categories, email draft, 404, sitemap, robots and reduced motion. `node scripts/capture.mjs` regenerates the desktop/mobile homepage screenshots in `artifacts/screenshots/`.

## Structure

- `src/data/stories.ts`: six typed story objects, hero/gallery choices, crop position and factual editorial text.
- `src/data/image-sources.json`: source page, original URL, downloaded URL, rights note and dimensions for every photograph.
- `src/app/`: homepage, story index and dynamic stories, About, Capabilities, Contact, metadata, sitemap, robots and not-found page.
- `src/components/`: shared header/menu, feature/grid/card, article, footer, enquiry form and project CTA.
- `src/app/globals.css`: responsive editorial layout and tokens. Local Barlow Condensed and Inter fonts are served through next/font; font licenses are in `public/fonts/`.

## Add or replace imagery

All 16 selected images are local WebP files in `public/images/stories/`. The owner explicitly authorized reusing the photographs from their published site, including the client project photographs. No stock or generated documentary images are used. Third-party-looking irrigation stock and unattributed barn diagrams were excluded.

Put a replacement in `public/images/uploads/`, then change the relevant story's `hero` or `gallery` object in `src/data/stories.ts`: `src`, `width`, `height`, `alt` and optional CSS `position`. No layout changes are needed. Add its provenance to `src/data/image-sources.json`. Keep image descriptions factual and record client permission for new assets.

The owner-approved story photography and brand logo are included in the repository so deployments are self-contained. Raw research downloads, local tooling, screenshots and uploaded replacement drafts are excluded. To restore a missing published asset, run `node scripts/restore-assets.mjs` after npm install; existing files are preserved. Public image hosts can expire, so keep the checked-in originals.

Add a new story object to `stories.ts`; the index, static route generation and sitemap pick it up automatically. The homepage composition is intentionally curated in `src/app/page.tsx`.

## Contact

The form builds a `mailto:ameen@marshall.edu` draft with the visitor's details. The visitor must send it from their own mail application. No message is sent or stored by the site. A direct email link is always available. No credentials are needed. A future email backend requires separately configured credentials, server-side validation and a real delivery response.

## Publish when ready

The source is prepared for GitHub. Publishing source does not deploy the live domain. For Vercel, import the project when you are ready, select the Next.js preset, include/restore photography, and set `NEXT_PUBLIC_SITE_URL` to the actual HTTPS domain before building. On a Node-capable host, install dependencies, restore imagery, set that variable, run `npm run build`, then `npm start` behind your host's HTTPS proxy. Keep the image optimizer enabled. If using a source-only deployment, include sharp in the build dependencies for the restoration step.

`.env.example` documents the public URL. The default public domain is https://ruhulengineering.com; Open Graph images, robots and sitemap use this address. The local development preview remains http://localhost:3000. There are no private variables in version 1.

## Editorial boundaries

Each story links to its original published account. MuthoSech is explicitly attributed to the founder's earlier Tinkers/Arduino community period. The Arduino story is founder history, not client delivery. Tinkers Technologies remains a separate entity. The bike is a prototype; no commercial production claim is made. Fleet testing is attributed to the source; numerical performance and financial claims are omitted. ML filtering is described as future exploration in that project. AI/ML service scope is a proposed capability, not an invented deployment record.

See `ASSET_CREDITS.md`, `ASSETS_NEEDED.md` and `artifacts/QA.md` for provenance, optional replacements and verification.

## Brand asset

The owner-supplied original logo is stored unchanged at `public/images/brand/ruhul-logo.png` and used in the header and footer. Its artwork contains the historical `engineering.shop` lettering; the configured website domain is `ruhulengineering.com`. The contact address remains `ameen@marshall.edu`.

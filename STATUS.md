# kkstore — STATUS
_Updated 2026-11-30 (America/Chicago). Prior notes retained in `docs/STATUS-before-things-worth-keeping.md`._

## What this is
Kari's existing store at karikounkel.shop: static HTML on Vercel, Supabase product/category catalog and product-image uploads, Stripe Edge Function checkout, existing admin and iPad POS. Things Worth Keeping extends this same application and catalog.

## Where it lives
- Existing GitHub repo: `kari-kounkel/kkstore`, production branch `main`.
- Original Windows checkout: `C:\dev\kkstore`; this isolated Cloud checkout: `/workspace/kkstore`.
- Feature branch: `codex/things-worth-keeping`.
- Vercel: `kkstore`, project `prj_fTw74Y91c8hn2iz2vp9583rwaUU8`; domains include `karikounkel.shop`, `www.karikounkel.shop`, `kkstore-kohl.vercel.app`.
- Supabase: `lheytkgixafdhluuvrbg`; existing products/categories, orders/POS, product-images bucket.
- GA4: `G-WHKMKCD1SD`.

## Built so far
- Product-image follow-up: seven new white-background mockup images cover eight existing listings; Daily Marble original retained (nine listings total). Applied only to preview catalog. Review at `/product-image-review` via preview banner. Original artwork preserved; mockups need visual/format review. Inventory of 53 listings still missing source images in `docs/PRODUCT-IMAGE-INVENTORY.md`.

- Existing store/dealer, original product modals/checkout, admin, CoA pages, and POS preserved.
- Things Worth Keeping preview at `/things-worth-keeping`: editorial weekly feature, photographs, six editable collections, search/source filters, original products and support for labeled Amazon affiliate recommendations.
- Same admin extended for recommendations and collection management. Product slugs stay stable after renaming. Fixed existing category-label double toggle and false-success saves. Added proper Supabase Auth/RLS support to replace browser-password-only admin access at release.
- Same Vercel project gains recommendation HTML routes with server-rendered social metadata, canonical URLs, preview images, sharing links, and unpublished 404.
- Full Amazon product-link checks for `karikounkel06-20`, required account/image-rights confirmation, prominent exact disclosure, no Amazon scraping or price/availability display.
- Existing GA4 outbound click event; disabled in isolated preview.
- Local preview uses a public-data copy, isolated writes/uploads, mock admin, disabled checkout, no live database writes or schema changes.
- Unit, browser/mobile, analytics payload, syntax, and disposable PostgreSQL publication/RLS tests passed. See handoff for exact checks.

## Decisions (and why)
- Reuse existing repository, static pages, Vercel project, products/categories, product-images, and GA4. No new catalog/app/paid service.
- Add curation fields to products and collection fields to categories; use existing featured and sort_order. Curation publication is separate from existing store status.
- Amazon recommendations stay out of the old dealer/cart. Their own pages identify affiliate source and link directly to Amazon.
- Account verification combines structural URL checks and Kari's explicit confirmation; it does not claim independent Amazon account ownership verification.
- Four existing original products demonstrate the preview. No real Amazon endorsements/links invented. Initial recommendations are drafts from existing copy.
- Production must wait for Kari's preview approval. Live Supabase was inspected read-only; release SQL tested locally only.

## Where it stopped
Release authorized by Kari ("go go go"). Standalone Marbleverse hidden in the live catalog and removed from preview/review assets; Daily Marble retained. Storefront-only additive migration applied. Automatic review rejected live admin/RLS/storage-policy changes; those remain unapplied in `supabase/keeping-admin-policies.sql` pending explicit approval. Storefront deployment in progress.

Working isolated preview, product-image review board, and reviewable implementation complete. Production is unchanged. The feature branch is local to this Cloud checkout, not merged or deployed. `docs/THINGS-WORTH-KEEPING.md` records architecture/history findings, tests, limitations, and release steps.

## Next steps
1. Kari reviews the shopping page and same-admin workflow in the Cloud preview.
2. Approve starter curation/featured item and proposed product mockups; supply actual Amazon SiteStripe links and authorized photographs. Provide original covers/photos or software screen captures for the 53 catalog listings currently missing images.
3. After approval, activate Kari's Supabase Auth admin account, apply the release SQL once, and deploy through the existing Vercel project. Curate approved catalog rows using admin. Public social previews/real GA4 delivery require a release smoke test.

## Pending / frozen items
- Current: preview approval, verified Amazon content, approved personal wording/images, production admin activation; no Auth users existed at inspection.
- Existing POS notes conflict about schema/deployment status. Earlier notes say schema applied and routes deployed but function blocked by CLI login; other paragraphs say schema/function not applied. Verify before any future POS work. No POS changes in this task.
- Existing POS: WisePOS E reader/return M2, event tax rates, and real prices for several physical books remain decisions from prior notes; current state unverified.
- Prior work: final CoA PDF/domain/content; reader chapters and buy link; notification hub domain/order alerts; cross-publishing pipeline; GA4 unification across other projects. All preserved, outside current scope.
- Other prior notes (FlowSuite interface/structure, missing Frank tax tool, old NDA upload/branding cleanup, I-9 deferral, secure-key inventory, consolidated Twilio number) are preserved in the archived STATUS file and remain unverified, not resolved by this work.

## Key files
- `assets/product-studio/manifest.json`, image files and `docs/PRODUCT-IMAGE-INVENTORY.md`: product image treatments and outstanding sources. `scripts/build-image-review.py` builds the preview-only review board.

- `index.html`, `admin.html`, `vercel.json`: existing storefront/admin/deployment, extended in place.
- `things-worth-keeping.html`, `keeping.css`, `keeping-page.js`, `keeping-admin.js`: curated experience and admin extensions.
- `lib/keeping.js`, `lib/keeping-server.js`, `api/keeping.js`: shared validation/rendering and server-rendered Vercel route.
- `supabase/keeping-schema.sql`: release-only catalog/policy extension, not applied live.
- `scripts/seed-preview.py`, `scripts/preview-server.js`: isolated development adapters, excluded from production.
- `tests/`: unit, browser, analytics and disposable SQL security checks.
- `docs/THINGS-WORTH-KEEPING.md`: complete handoff; `docs/STATUS-before-things-worth-keeping.md`: prior development history.
- Existing unrelated code: `pos/`, `coa/`, `budget-pro/`, `supabase/functions/`.

> RELEASE UPDATE: Storefront and reviewed images are LIVE on karikounkel.shop, approved by Kari. Marbleverse is hidden. Existing POS production changes preserved. Additive storefront schema and catalog data applied; admin/RLS/storage permissions were rejected by automatic review and remain unapplied. Apply only `supabase/keeping-admin-policies.sql` after explicit approval; do not reapply the original full schema. Remaining notes below describe the original preview handoff.

# Things Worth Keeping — preview handoff

Built November 30, 2026 (America/Chicago) in the existing `kari-kounkel/kkstore` repository on `codex/things-worth-keeping`.

## Architecture reviewed

- `STATUS.md`, `CLAUDE.md`, Git history (including initial catalog, admin revamp, image uploads, external-link products, per-product SPA URLs, and POS additions).
- Live home HTML matched the repository before edits. Vercel project `kkstore`, ID `prj_fTw74Y91c8hn2iz2vp9583rwaUU8`, owns `karikounkel.shop`. Node 24, no framework/build pipeline. Existing catch-all serves the static store and product modals.
- Supabase project `lheytkgixafdhluuvrbg`: existing `products` (62 public rows at inspection), `categories` (9), `product-images` bucket, Stripe Edge Functions, POS/order tables. Inspected columns, constraints, and RLS read-only.
- GA4 `G-WHKMKCD1SD` is the existing analytics property.
- Original admin used a password in browser code and anonymous REST writes; RLS allowed only public reads and service-role writes. Therefore that password could not authorize edits. No Supabase Auth users existed at inspection. Anonymous image uploads/updates were permitted. Release SQL replaces these with authenticated store-admin policies.
- Prior development notes conflict about POS deployment/schema status. No unrelated deployment, order, POS, notification, or book-content changes were made.

## What changed

- `/things-worth-keeping`, six editable collections, weekly product/collection feature, search and source filtering, original product photographs, warm editorial layout, and a navigation entry visible on mobile.
- `/things-worth-keeping/<product-slug>` is rendered by a small Vercel function in this same application. It supplies HTML, canonical URL, Open Graph/Twitter metadata, and a preview image before JavaScript. Missing/unpublished recommendations return 404 with noindex. Existing product checkout URLs remain in use.
- Existing `admin.html`: shortcut for recommendations, product source, note, destination, image rights, affiliate confirmation, and curation publication checkbox. Reuses title, images, categories, featured, status, and display order. Collections are editable there as well; slugs stay stable when names change. Added accessible checkbox behavior, labels, modal focus handling, and failed-save errors.
- Amazon products use `link`, never cart/Stripe, and are shown only on the curated shelf. No price/availability fields appear in their shopping pages. Prices are cleared on Amazon saves. Unpublished Amazon records are private under RLS.
- Full HTTPS Amazon US product links must have exactly one `tag=karikounkel06-20`. Host/path/tag checks **do not prove account ownership**: curator must confirm the link was generated under the account. Short links must first be expanded by Kari in her browser. No Amazon scraping, product lookup, or fetched Amazon assets.
- `product_outbound_click` event sends product ID, product source, and destination to existing GA4 using beacon transport. Preview suppresses analytics.

## Preview

Start/restart from the repo:

```sh
python scripts/seed-preview.py
node scripts/preview-server.js
```

`seed-preview.py` only READS public Supabase data. Copies are persisted to ignored `.preview/catalog.json`. Four existing originals are sample-curated using existing copy (with a stale order-limited claim removed). Local original product images and font files are included, with font licenses. There are **no real Amazon recommendations seeded**.

Preview admin auto-signs into a development-only mock session and writes only this local copy. Uploads go to ignored `.preview/uploads`. Checkout calls return a disabled response. Production URLs/keys in served HTML are replaced with the local mock endpoint, third-party widgets are removed, and preview has a banner/noindex/no-store. The development server and test data are excluded from Vercel uploads; no production authentication bypass is present in `admin.html`.

Cloud port 3000 exposes an owner-authenticated preview. The shopping page is `/things-worth-keeping`; admin is `/admin.html`. This preview is temporary and is not a public social-crawler destination. Public social-card rendering still needs a post-approval smoke test on the real deployment.

## Validation

- `node --test tests/keeping.test.js`: affiliate URL edge cases, publication rules, escaped SSR metadata/content, unpublished 404, original destinations.
- `python tests/preview-browser.py`: Chromium at 320/390/768/1440px, navigation, collection/search/source filters, original photos, sharing metadata and buttons, copy link, image upload, wrong/correct affiliate tag, verification reset on URL change, publish/edit/unpublish, slug stability, draft API exclusion, 404, create/rename collections, mobile editor, failed-save recovery, JavaScript errors. Restores all test catalog writes.
- `python tests/analytics-browser.py`: verifies the production outbound event payload without sending analytics requests.
- Disposable PostgreSQL 17: `tests/db-fixture.sql` → `supabase/keeping-schema.sql` → `tests/db-security.sql`, with `ON_ERROR_STOP=1`. Verified SQL applies, correct-tag publishing, incorrect hosts/tags/missing photos/unlicensed photos rejected, anon writes/uploads denied, user-editable metadata cannot grant admin, legitimate admin reads drafts and edits products/collections/uploads, public sees published Amazon rows only. No live DDL applied. Fixture is local only and must never run against Supabase.
- JavaScript syntax and `git diff --check` passed. Screenshots inspected on desktop/mobile.

## Release only after Kari approves the preview

1. Confirm starter curation/wording, intended featured item, and image rights. Supply first real Amazon product links generated in the current Associates account and authorized photographs. Preview copy is a draft, not an approved personal endorsement.
2. Create/activate Kari's Supabase Auth account securely and grant `app_metadata.store_admin = true` using an administrator. Do not put an admin/service key in the browser or Git. No email invitations or account changes were performed in this task.
3. Apply `supabase/keeping-schema.sql` once, as the coordinated release change. It is a release script, not a pre-existing migrations pipeline; the constraints/policies are intentionally created once inside a transaction. Retains the existing service-role access/Stripe architecture. No production data is automatically curated by this script.
4. Deploy the feature branch to the **existing** Vercel `kkstore` project after approval; preserve existing domains and other routes. `SITE_ORIGIN` is optional and defaults to `https://karikounkel.shop`. The route function needs the HTML templates traced into its bundle (referenced by literal filesystem paths).
5. Sign in via existing admin, curate/publish approved originals and verified Amazon recommendations, then smoke-test admin saves/uploads, mobile nav, original checkout handoff (without payment), drafts returning 404, actual affiliate tags, disclosure, GA4 DebugView, and public social-card fetches. The existing checkout functions were not changed or deployed.

No new repository, application, Supabase project/branch, paid service, production deployment, live catalog mutation, message, or social post was created.

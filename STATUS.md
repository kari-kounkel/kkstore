# kkstore — STATUS
_Updated 2026-12-06 America/Chicago. Prior history retained in docs/STATUS-before-things-worth-keeping.md and the Phase One handoff._

## What this is
Published change requested: one main storefront using the approved Things Worth Keeping design, with a two-way Chicken Dealing toggle. Source branch is `codex/unified-storefront`; Kari explicitly approved immediate production publication.

Kari's existing karikounkel.shop commercial catalog plus Things Worth Keeping, a curated editorial collection. Static HTML/Vercel, existing Supabase products/categories and product-images bucket, existing Stripe checkout and POS. Preserve the approved Daily Marble look, collections and navigation.

## Where it lives
- Existing repo: `kari-kounkel/kkstore`; current source/release branch `codex/things-worth-keeping` (production has been deployed from this branch, not main).
- Cloud checkout `/workspace/kkstore`; original Windows location `C:\dev\kkstore`.
- Existing Vercel project `kkstore`, `prj_fTw74Y91c8hn2iz2vp9583rwaUU8`; main domain `karikounkel.shop`.
- Existing Supabase project `lheytkgixafdhluuvrbg`; GA4 `G-WHKMKCD1SD`.
- Management: https://karikounkel.shop/admin.html ; editorial page: https://karikounkel.shop/things-worth-keeping .

## Built so far
- Kari explicitly approved the Allegra K photo-permission email. Sent exact prepared request from kari@karikounkel.com to cs@allegra-k.com; Gmail returned SENT, thread 1a24eab242b9b3f3. Await approved photos and written reuse/background-removal permission; dress remains private with verified affiliate link.
- Allegra K dress: Kari supplied the full SiteStripe link for B0C6D9SDC2; validated and saved, affiliate_verified=true. Her enthusiastic recommendation saved alongside her existing review excerpt. Still hidden/unpublished; authorized photo missing and brand-permission email subsequently approved and sent; response pending.
- ESV New Testament set is now PUBLISHED: Kari supplied the account-generated SiteStripe link; exact ASIN and single correct Associate tag validated, existing recommendation/images retained, affiliate_verified=true, status live. Public recommendation page/API, disclosure, outbound attributes and social image verified. Prior Amazon browser blocker no longer blocks this listing.
- ESV New Testament recommendation: retrieved official Crossway promotional media pack, deployed two authentic publisher photos, verified live HTTP 200 and attached both to existing private draft with documented image authorization. Manually tagged destination saved using karikounkel06-20 but NOT account-verified; affiliate_verified=false and unpublished. Amazon rejected Cloud Browser session/client before SiteStripe. See docs/ESV-RECOMMENDATION-READINESS.md for exact remaining blocker/provenance.
- Added eleven more identified Amazon PRIVATE drafts from connected purchase/review emails: ESV New Testament Scripture Journal set (Ruth Chou Simons), four clothing picks, Burt’s Bees towelettes, MIYADIVA mirror, Cashmere Mist EDT set, e.l.f. CC Cream, ladybug party supplies and Advent wreath. Reused only complete excerpts of Kari’s own review wording; notes empty when no endorsement supplied. All hidden/unpublished/unverified, without images or prices. Clean product URLs are reference links, not verified affiliate links. See docs/AMAZON-DISCOVERED-DRAFTS-2026-12-04.md.
- Canva connected; book-image recovery inventory created in docs/BOOK-IMAGE-RECOVERY-PLAN.md and docs/book-cover-candidates.csv. Located multiple authentic cover candidates, including My Brain Is Mustard. Kari confirmed the $20 edition is PAPERBACK. Distinguish full-cover/front/hardcover/manuscript/advertisement files; no Canva designs or live images changed. Original-quality export is not exposed by current Canva tools; computer Downloads/screenshots remain unsearched.
- Unified storefront preview: root, /shop, /store and legacy collection landing use the approved design. Shows existing live originals alongside validated published Amazon recommendations. Unpublished editorial notes/links stay out of the unified API. New original-product details reuse the same design and route purchases to existing transactional pages. Chicken-dealing view and cart preserved at /chicken-deals, with accessible return toggle inside its full-screen panel. No database, admin, Stripe or POS changes. Existing author-site .com routes have not been changed.
- Fixed Amazon recommendation publication rejection: database counted `dib_tag` as a second affiliate tag. Applied `fix_amazon_affiliate_query_tag_count`, retaining all other gates. Transactional validation accepted the Screwtape URL shape and rejected duplicate tags/unauthorized images; no catalog test rows retained. Admin now hides checkout fields for Amazon entries and keeps actionable save errors visible. Real Kari retry remains to be confirmed.
- Added six requested Amazon BOOK DRAFTS (C. S. Lewis’s Screwtape Letters; original Hunger Games trilogy and two prequels). All are private, unverified, unpriced, with no invented endorsement/images/links. Existing Screwtape Revisited untouched. Georgia series identity and recent-purchase product names/links still needed; see docs/AMAZON-RECOMMENDATION-QUEUE.md.

- Phase One storefront/images live. Daily Marble retained, standalone Marbleverse hidden. Both stickers live at $4, including the die-cut Do It Your Own Dumb Way sticker. Four original-product recommendations; six collections. Authentic source assets/approved mockups retained.
- Existing deployed POS changes at `b9c034f` preserved; checkout/POS code unchanged by Phase Two.
- Phase Two exact scoped admin policies explicitly approved by Kari and applied via `things_worth_keeping_scoped_admin_access`.
- Only designated authenticated admins may read drafts, add/update products/categories and upload/replace product-images. Anonymous upload/update ended. Amazon drafts private. No permanent-delete policy. No order/POS/checkout permission changes.
- Kari created and confirmed `kari@caresmn.com` through Supabase UI; that specific account received server-managed store_admin metadata. No passwords collected in chat or stored by the assistant.
- Local PostgreSQL and isolated browser verification passed; production role checks rolled back all canaries. Actual anonymous catalog POST denied 401; anonymous Storage upload denied (statusCode 403). Production policies verified present.
- Admin-only operational fixes: safe login errors/loading feedback, removal of unsupported Delete action, password recovery in the existing page, reset-token validation/URL cleanup, confirmation, expired-link handling, reset-session logout. No third-party support widget on the credential page.
- Full 63-row catalog classification and prioritized image report completed. Only My Brain Is Mustard lacks an image among ten live/priced products. Nine active product images already exist. No new images generated in Phase Two. 33 software destinations returned HTTP 200; that does not establish functional/financial readiness.
- Daily Marble standard and weekly-feature/Amazon operating instructions documented.

## Decisions (and why)
- Approved visual design, existing navigation/collections, commercial catalog, checkout and POS preserved.
- Main shop is the commercial catalog; editorial publication is intentional and separate. Unpublishing a recommendation need not hide an original product from the main shop.
- Use the functioning email kari@caresmn.com for login/recovery; kcocares alias was not chosen.
- Admin scope is SELECT/INSERT/UPDATE only; unpublish replaces permanent deletion. User-editable metadata cannot grant privileges.
- Do not generate images for planned/retired/unapproved listings. Digital covers/screens must represent the actual product. No Amazon endorsements/links/images invented.
- Do not run the original full keeping-schema.sql on production; additive schema and the separately approved scoped policies are already applied.

## Where it stopped
Next dress: selected the existing Allegra K houndstooth draft (ASIN B0C6D9SDC2). Supplied exact Amazon product URL for SiteStripe. Official brand terms require written permission for commercial photo reuse, so no website images copied. Prepared a specific permission/image request to cs@allegra-k.com in docs/ALLEGRA-DRESS-READINESS.md; subsequently approved by Kari and sent; response pending.

Book-image recovery: three genuinely different Mustard paperback cover layouts visually compared and shown to Kari. Kari selected the wraparound cover DAG1Qab-JaQ and requested the front-only crop. Exact crop made and visually inspected (253 × 380 from available thumbnail); full-quality original PNG/PDF export is still required for the production image. Private inspection thumbnails are in .private/cover-recovery (ignored); do not deploy these as original-quality assets. Current Canva tools lack original export and CLI is not installed.

Kari explicitly instructed immediate publication. Unified storefront release 27eedb0 is live on the existing Vercel project (deployment dpl_8X2DARV35Xu1thbZ93zVm12Lfvp1). Live browser checks confirmed the unified default (45 products), two-way dealer toggle and /shop, /store, /things-worth-keeping aliases. The old physical index took precedence over the first rewrite-only deployment; corrected by moving the existing dealer page intact to chicken-deals.html and serving the unified design as index.html. Existing purchase permalinks still resolve to the dealer/checkout page. Mobile/desktop, two-way navigation, catalog gates, sharing and admin regression checks passed.

Production admin update READY at `dpl_CQiCa3mXLuf4aVUMtvJCu5cG3m58`, source `ece85081dd7262e571bbb7d04d76b09705d3f29b`. Storefront release and sticker remain live.

Kari's sign-in returned invalid_credentials (HTTP 400), despite confirmed account, valid API key, password present, correct role and enabled email provider. She requested a reset and added https://karikounkel.shop/admin.html to Supabase's allowed Redirect URLs, preserving existing settings. Recovery code tested and deployed; one requested Auth recovery email returned HTTP 200 for kari@caresmn.com. Kari subsequently confirmed she is logged in; production auth records verify successful sign-in at 2026-12-01 05:31:46 UTC (2026-11-30 23:31:46 America/Chicago), with store_admin=true. Login is verified. Real private save/upload remains to be confirmed; do not claim all independent management actions have been exercised yet.

## Next steps
- Review eleven discovered Amazon drafts in existing admin: confirm Bible artwork/edition, perfume variant and recommendations; obtain authorized photos and genuine SiteStripe links before publishing. Do not convert category-only emails into guessed items.
- Finish My Brain Is Mustard paperback artwork verification/export and its missing image first; retain existing active-book images while checking editions. See the new recovery plan for matched source IDs and held/unresolved titles.
0. Unified storefront publication explicitly approved by Kari. Preserve existing author website and all POS/checkout routes; production default and dealer toggle verified.
1. Sign-in is complete and verified. Kari only needs the K Co Store Admin tab now; setup/preview tabs can be closed.
2. Verify a real private recommendation save and authenticated image upload; then finish remaining independent operational checks. Local mocks/role simulation are not a substitute for her real session.
3. Obtain approved cover/authentic photo for My Brain Is Mustard, verify stock/fulfillment. Four digital books lack catalog download URLs: verify real buyer delivery before promotion.
4. Confirm which software/service offers are still active/monetized before screenshots. Confirm Chasing Chickens and Ladybug availability/prices before using existing pos/covers assets.
5. Add first genuine Amazon recommendations only with Kari's personal copy, verified-account links and authorized images.

## Pending / frozen items
- No remaining approval or login blocker. Real independent save/upload verification is still outstanding; other management actions passed isolated workflow and production role checks.
- Inventory: 3 active physical non-book goods, 7 active books/workbooks (4 digital editions), 0 other standalone active digital products, 33 software/service links, 1 retired listing, 19 requiring Kari review. No status/price changes made by inventory.
- Prior unrelated POS reader/tax/price questions, CoA final PDF/reader work, notification hub/GA4 unification, cross-publishing, and older FlowSuite/branding/NDA/I-9/key-inventory issues remain as recorded in archived STATUS. Their current state is unverified; no changes made here.

## Key files
- `docs/AMAZON-RECOMMENDATION-QUEUE.md`, `supabase/add-requested-book-drafts.sql`: requested private book drafts, rating reference and purchase-source limitations.

- `admin.html`, `admin-auth.js`, `keeping-admin.js`: existing management/auth flow.
- `supabase/keeping-admin-policies.sql`: exact approved/applied permissions.
- `docs/ADMIN-ACCESS-APPROVAL.md`, `docs/PHASE-TWO-ACCEPTANCE.md`: approval/evidence and honest remaining blocker.
- `docs/PHASE-TWO-CATALOG-PRIORITIES.md`, `docs/phase-two-catalog-inventory.csv`: every catalog row and image work order.
- `docs/SHOP-PHOTOGRAPHY-STANDARD.md`, `docs/RECOMMENDATION-MANAGEMENT.md`: approved visual standard and weekly/Amazon instructions.
- `tests/admin-login.py`, `tests/admin-recovery.py`, `tests/phase-two-access.sql`, existing preview/DB tests: verification.
- `index.html`, `things-worth-keeping.html`, `keeping.css`, `keeping-page.js`, `lib/`, `api/keeping.js`: approved storefront unchanged in Phase Two.
- `assets/product-studio/`, `assets/keeping/`, `pos/covers/`: existing images/source candidates.

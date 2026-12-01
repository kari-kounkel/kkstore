> LOGIN VERIFIED: Kari confirmed she is logged in. Production Auth records show a successful sign-in for kari@caresmn.com at 2026-12-01 05:31:46 UTC with store_admin=true. The prior credential/reset blocker is resolved. Real independent save/upload verification is still outstanding; do not conflate login with the full management acceptance matrix below.

# Phase Two acceptance record

## Production permissions

Kari explicitly approved the reviewed `supabase/keeping-admin-policies.sql` changes in this chat. Applied successfully as `things_worth_keeping_scoped_admin_access` to the existing project. The previous automatic-review blocker is resolved for this exact scope.

Verified in production: original public/service access retained; designated-admin SELECT/INSERT/UPDATE on products/categories; product-images INSERT/UPDATE only; anonymous image upload/update removed; Amazon drafts private. No permanent-delete admin policy, no order/POS/checkout changes.

Account `kari@caresmn.com` was created by Kari using Supabase's own UI, confirmed, and designated as the sole store admin by server-managed app_metadata. No password was requested in chat, read, logged, or stored by the assistant. No activation invitation was sent. Kari requested a password reset after invalid credentials; the Auth recovery request returned HTTP 200.

## Test matrix

| Requirement | Evidence | Real Kari production session |
| --- | --- | --- |
| Add/edit recommendations | Isolated Chromium workflow; production role transaction insert/update passed | Pending successful sign-in/save |
| Upload/replace authorized images | Isolated browser upload; local PostgreSQL image replacement and bucket isolation passed; actual production anonymous upload denied | Pending authenticated upload |
| Amazon links | Correct-tag acceptance, wrong-host/tag denial, change clears confirmation; no actual endorsement published | Pending real verified link supplied by Kari |
| Assign collections | Isolated browser and production-role update passed | Pending successful sign-in/save |
| Weekly feature | Isolated selection/fallback and production-role featured update passed | Pending successful sign-in/save |
| Publish/unpublish/reorder | Isolated browser and production role canary updates passed | Pending successful sign-in/save |
| Public draft privacy | Local and production-role anonymous/ordinary-user tests passed | Verified policy behavior |
| Prevent unauthorized writes/uploads | Actual anonymous REST POST denied 401; actual anonymous Storage request denied with statusCode 403 | Verified signed-out boundary |

All production canary writes used one transaction and were rolled back. No false endorsement, test image, or public test recommendation remains. Role simulation is not proof of a successful real login.

## Current sign-in investigation

Kari reported that she cannot sign in. The live `/admin.html` page displays both email/password inputs, loads without JavaScript exceptions, and uses the same valid public key as the live store. The Auth service responds 200 to public settings; email authentication is enabled. The new account is confirmed, not banned/deleted, has a password set, and has the correct admin claim. No successful production sign-in was recorded at the last check. Auth logs identify invalid_credentials (HTTP 400). Kari cleared autofill and still could not sign in, then requested recovery. She added the exact /admin.html callback to the existing Supabase Redirect URLs. Recovery support was tested with synthetic responses and deployed to the same Vercel project (`dpl_CQiCa3mXLuf4aVUMtvJCu5cG3m58`, source `ece85081dd7262e571bbb7d04d76b09705d3f29b`). One recovery email request returned HTTP 200. Real reset/login confirmation remains pending; do not claim access is verified yet.

Admin-only operational fixes deployed: show useful safe sign-in errors and loading feedback; remove the unsupported permanent Delete action. Existing storefront design, navigation, collections, checkout and POS preserved.

## Inventory and revenue readiness

All 63 original catalog rows classified in `phase-two-catalog-inventory.csv`; priorities in `PHASE-TWO-CATALOG-PRIORITIES.md`. Only one of ten live/priced products lacks an image: My Brain Is Mustard. Thirty-three software destinations returned HTTP 200, which is not proof of an active offer, checkout or functioning app. Four digital books/workbooks have no catalog download URL; verify buyer fulfillment before promotion. No new images generated in Phase Two.

Daily Marble visual standard documented in `SHOP-PHOTOGRAPHY-STANDARD.md`. Existing admin operating/weekly-feature instructions are in `RECOMMENDATION-MANAGEMENT.md`.

## Recovery security

Reset credentials are removed from the address bar immediately and retained only in memory during verification. The page validates the reset session and designated-admin role with Supabase before permitting a password change. Confirmation and minimum length are checked; on success, fields/token are cleared, the reset session is logged out, and Kari signs in normally. Expired links, invalid credentials, email confirmation and nonadmin errors are handled safely. No third-party support widget runs on the credential page. Synthetic recovery tests passed, including same-page hash navigation. This adds recovery to the existing admin; no new application, account store or infrastructure.

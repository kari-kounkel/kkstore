> UPDATE: Kari explicitly approved this revised scope; migration `things_worth_keeping_scoped_admin_access` applied successfully. Kari created and confirmed `kari@caresmn.com`, and only that account was marked store_admin. Account-level sign-in/save verification is still in progress. The packet below records the reviewed scope and earlier blocker.

# Production admin access — exact approval packet

Project: existing Supabase `lheytkgixafdhluuvrbg`, existing shop `karikounkel.shop`.
Management: https://karikounkel.shop/admin.html

## Current verified blockers

- Zero Supabase Auth users exist in this project. Kari cannot sign into the email/password form until an account is activated.
- Current product RLS permits public reads and service-role writes only. A browser session cannot authorize catalog edits.
- Current product-images policies permit anonymous uploads and updates. These are the existing rules, not changes introduced in Phase Two.
- The previous full-policy migration was rejected by automatic approval review because its production access-policy changes were not explicitly approved. It has not been applied. Phase Two does not treat the general request to review approvals as permission to bypass that rejection.

## Approval requested

Apply exactly `supabase/keeping-admin-policies.sql` once, after explicit approval:

| Resource | Proposed permission | Public/nonadmin behavior |
| --- | --- | --- |
| `public.products` | Designated admin reads drafts, adds rows, updates rows | Existing original-product public visibility retained; Amazon entries public only when live and published |
| `public.categories` | Designated admin reads, adds, updates collections | Existing public category reads retained |
| `storage.objects`, bucket `product-images` only | Designated admin uploads and replaces images | Existing public image reads retained; anonymous upload/update policies removed |

A designated admin is an authenticated account with **server-managed** `app_metadata.store_admin=true`. User-editable `user_metadata` cannot grant access. The browser contains only the existing public key, never a service-role key.

This revised script uses SELECT, INSERT and UPDATE policies. It grants no permanent-delete access. Unpublish is the supported way to remove a recommendation. It does not modify orders, POS tables, checkout Edge Functions, payment data, unrelated storage buckets, or storefront design.

The exact existing policies replaced are `Public can view live products`, `product-images anon insert`, and `product-images anon update`. The existing service-role product policy and public category/image-read policies remain.

## Account activation — separately required

1. Confirm the admin email (proposed: `kari@karikounkel.com`).
2. Create/activate the account through Supabase Auth's supported admin/invite flow, or have Kari create it securely. Do not manually insert auth.users, expose a temporary password in chat, or store credentials in Git.
3. Mark **only that verified account** with `app_metadata.store_admin=true` using a trusted administrator. Refresh/sign in after the change so the JWT has the new claim.
4. If an invitation is required, get explicit authorization to send it. No invite or other message has been sent during this review.

## Verification after approval and activation

Use Kari's real authenticated browser session and a private test recommendation. Verify add/edit, authorized image upload/replacement, valid/wrong-tag affiliate links, collections, featured status, publish/unpublish, and sort order. Confirm signed-out and ordinary signed-in users cannot write, upload, or read Amazon drafts; confirm a removed recommendation returns 404. Remove test visibility using unpublish. Do not claim independent production admin success from a mock preview or database-owner SQL session.

Before activation, tests against disposable PostgreSQL and the isolated admin preview establish implementation behavior only. They do not establish that Kari can log into production.

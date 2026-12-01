# Kari's recommendation management

Direct management: https://karikounkel.shop/admin.html
Live editorial page: https://karikounkel.shop/things-worth-keeping
Main commercial shop: https://karikounkel.shop/

## Access state

The scoped production policies were explicitly approved and applied during Phase Two. Only an authenticated account with server-managed `app_metadata.store_admin=true` may add/edit the catalog and upload/replace product images. No permanent-delete policy was granted. Kari created and confirmed `kari@caresmn.com`, and that account now has the designated-admin role. Real sign-in is verified after password recovery; independent save/upload confirmation remains outstanding; use the password created for this shop account, not the Supabase dashboard account password. The admin page now has “Forgot your store password?” and a secure reset callback.

## Main shop and editorial collection

The main shop is the commercial catalog. Things Worth Keeping is a deliberately curated subset plus personal recommendations. Publishing a product in the main catalog does not automatically recommend it. Unchecking **Publish this recommendation** removes the editorial recommendation but can leave an original product for sale in the main shop. Amazon recommendations remain outside the commercial cart.

Keep all existing collection names and navigation. No collection needs to be filled simply because it exists.

## Publish the weekly featured product

1. Sign in at the management link and **Edit** the existing product. Choose **Kari's original product** for something you make; use **+ Recommendation** for a new external recommendation.
2. Check **Include in Things Worth Keeping**. Add your own personal recommendation, an authorized product image, and at least one existing curated collection.
3. Confirm the image-rights checkbox. After uploading/replacing a photograph, confirm it again.
4. Set **Status = Live**, **Featured? = Yes**, and check **Publish this recommendation**. Save Product.
5. Edit the previous weekly recommendation and set **Featured? = No**. Do not change unrelated main-shop featured products. You can keep the previous recommendation published.
6. Refresh the editorial page and confirm the chosen product is the weekly feature. There is no automatic weekly rotation. If multiple published curated products are featured, the lowest Sort Order wins (then title).

To reorder recommendations, edit **Sort Order**; lower numbers appear first. To unpublish, uncheck **Publish this recommendation** and save. Use unpublish instead of permanent deletion. To hide the original product from the main shop too, first unpublish its recommendation, then change its catalog Status to Hidden.

## Amazon affiliate recommendation checklist

1. In Amazon SiteStripe, select the correct Associates account and generate the actual product link under **karikounkel06-20**.
2. Use **+ Recommendation**, select **Amazon affiliate recommendation**, and paste the full HTTPS Amazon.com product URL. Expand amzn.to short links in your own browser first. The host/product path/tag must pass validation.
3. Confirm you generated that link in the correct account. Software can check the URL/tag; it cannot independently prove account ownership. Changing the URL clears that confirmation.
4. Write your own real recommendation. Upload your own photo or other authorized content; confirm rights. Do not invent an endorsement or copy Amazon's product content.
5. Choose existing collections. Save unpublished while reviewing. Publish only after link, recommendation and image authorization are confirmed.
6. Check the live destination, source label and exact Amazon disclosure. No Amazon prices or availability are displayed. Its shop button goes directly to Amazon; it does not enter Stripe checkout.

No real Amazon product was added, endorsed, or published as part of Phase Two. No account invitation was sent. At Kari’s request, one password-reset email was requested through Supabase Auth for kari@caresmn.com; the request returned HTTP 200. Recovery returns to this existing admin page, which verifies the reset session and lets Kari set her password privately.

## Acceptance evidence and limitations

- Scoped policy tests passed in disposable PostgreSQL: admin catalog operations, wrong-tag/missing-image rejection, ordinary/anonymous write denial, user_metadata privilege denial, draft privacy, product-images bucket isolation and image replacement; no hard-delete access.
- Existing isolated browser workflow tests passed: recommendation add/edit, image upload, affiliate validation and URL-change confirmation reset, collection assignment, feature selection/fallback, publish/unpublish, ordering, mobile editing and failed-save recovery.
- Production checks verify the applied policy set. Additional role-simulation tests use a transaction and roll back canaries. These are not an authenticated session as Kari.
- After account activation, Kari must sign in and complete a real admin workflow before production operational readiness is declared. Authenticated upload/replacement still requires a real account session; local mocks do not establish it.

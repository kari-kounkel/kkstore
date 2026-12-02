# Unified storefront preview

Kari requested the approved Things Worth Keeping presentation as the main storefront, with a toggle to the existing chicken-dealing experience. This supersedes the proposed separate Shop My Creations / editorial entrances.

- `/`, `/shop`, `/store`, `/things-worth-keeping`: one unified main view.
- `/chicken-deals`: existing dealer/cart experience, with a return toggle inside the overlay and the catalog header.
- `/products/:slug`: original-product detail in the approved design; the purchase button reuses the existing product/checkout page.
- Existing `/things-worth-keeping/:slug` sharing URLs, original purchase permalinks, admin and POS routes are preserved.

The existing catalog remains the only source. Live original products appear without requiring an editorial endorsement; existing descriptions are reused. Coming-soon, hidden and preorder originals are not added to the main live shelf. Amazon entries still require every publication/affiliate/image gate. Draft editorial notes and destinations are removed from nonpublished original entries returned by the unified API. No new endorsements, images, prices or availability were created. Missing images use a title treatment rather than an invented product photo. Software listings still require the review recorded in the catalog inventory.

The author website at karikounkel.com is separate existing infrastructure and has not been changed. Aliases above are on karikounkel.shop. No production deployment until Kari reviews the preview. No database, auth, checkout, POS or admin permission changes.

Validation: shared publication/URL/rendering tests; isolated unified catalog/detail/toggle/cart persistence and mobile layout checks; existing isolated collection, upload, affiliate, publish/unpublish, reorder and failed-save editor regression suite. Preview checkout is disabled; no real purchase was made.

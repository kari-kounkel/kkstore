# Phase Two — catalog and image priorities

Snapshot: 2026-11-30 America/Chicago. All 63 rows read from the existing production catalog, including hidden listings. No products/statuses/prices were changed by this inventory. Classification reflects catalog evidence, not a stock audit or a completed purchase.

## Classification

| Classification | Count | Meaning |
| --- | ---: | --- |
| Active physical products | 3 | Live, priced physical goods other than books. |
| Active books and workbooks | 7 | Live, priced books/workbooks; includes four digital editions. |
| Active digital products | 0 | Standalone active digital goods outside the books/workbooks group. |
| Software and services | 33 | Live catalog links; business/operational readiness still to confirm. |
| Historical or inactive listings | 1 | Explicitly hidden. |
| Products requiring Kari review | 19 | Coming soon, preorder, missing price/access, or otherwise unapproved for image spending. |

44 rows are marked live, 17 coming soon, 1 preorder, and 1 hidden. Ten live rows have a positive catalog price. Nine of those ten already have an image. There are 53 missing-image rows overall, but **they are not a 53-image production queue**. The hidden Marbleverse row has an old image and is not a target.

## Image work order

1. **P1 — My Brain Is Mustard ($20 in catalog).** Only currently live/priced product without an image. Obtain the approved cover or authentic product photo. Do not invent its cover. Confirm stock and shipment readiness with Kari.
2. **P2 — retain and check the nine existing active product images.** No additional generation needed: Daily Marble; both stickers; Court of Accounts; Credit Comeback physical/digital; 40 Days for All Life; Culture Under Construction; A Crash Course. Confirm binding/format accuracy where a mockup depicts a physical book. All four digital editions lack a catalog download URL: verify real buyer delivery before promotion. Existing source checkout and notification webhook do not prove file delivery.
3. **P3 — validate the 33 software/service offers before screenshots.** Confirm current offering, destination usability, buyer access and payment/membership path. Only then capture a real screen or use approved branded artwork. A 200 response is not proof of functioning software or revenue readiness.
4. **Hold — Chasing Chickens and Ladybug Ladybug.** Existing cover candidates exist in `pos/covers/`; catalog still says preorder/coming soon with no price. Confirm current availability before imagery or promotion. Do not silently change those statuses.
5. **Hold — remaining planned/unapproved products.** Do not create mockups until Kari approves them as active. Keep Marbleverse retired.

## Every listing

The CSV contains each slug, classification, catalog status/format/price, image state, next action, editorial publication state, destination and HTTP result. Books/workbooks are grouped together regardless of delivery format to avoid double-counting; the format column identifies the four digital editions.

### Active books and workbooks

| Listing | Status / format | Image action |
| --- | --- | --- |
| A Crash Course: Preparing for a Catastrophic Event | live / digital | P2 — retain existing image |
| My Brain Is Mustard | live / physical_ship | P1 — missing active image |
| 40 Days for All Life (Digital Devotional) | live / digital | P2 — retain existing image |
| The Credit Comeback Kit (Digital) | live / digital | P2 — retain existing image |
| Culture Under Construction: A 20-Week Manager Development System | live / digital | P2 — retain existing image |
| The Credit Comeback Kit (Physical Book) | live / physical_ship | P2 — retain existing image |
| The Court of Accounts | live / physical_ship | P2 — retain existing image |

### Products requiring Kari review

| Listing | Status / format | Image action |
| --- | --- | --- |
| Chasing Chickens | preorder / physical_ship | Hold |
| Credit Comeback Program (Online) | live / free | Hold |
| Founder's Series Workbook | coming_soon / digital | Hold |
| Ladybug Ladybug | coming_soon / physical_ship | Hold |
| The Pickled Pardon | coming_soon / physical_ship | Hold |
| No One Brings Casseroles | coming_soon / physical_ship | Hold |
| Dear Kari | coming_soon / physical_ship | Hold |
| Unspoken Sorrow | coming_soon / physical_ship | Hold |
| Granny Bubblzz | coming_soon / physical_ship | Hold |
| Legacy Ladies | coming_soon / digital | Hold |
| The Gospel According to Kari | coming_soon / digital | Hold |
| Screwtape Revisited | coming_soon / physical_ship | Hold |
| The 13th Room | coming_soon / physical_ship | Hold |
| Sober Suits | coming_soon / physical_ship | Hold |
| Loan Amortization & Journal Entry Generator | coming_soon / digital | Hold |
| Home Daycare Tax Organizer | coming_soon / digital | Hold |
| Cash Drawer Helper | coming_soon / digital | Hold |
| Sightline Fleet | coming_soon / link | Hold |
| FlowSuite DAC | coming_soon / link | Hold |

### Historical or inactive listings

| Listing | Status / format | Image action |
| --- | --- | --- |
| Marbleverse: Because the Days Still Count | hidden / digital | Hold |

### Active physical products

| Listing | Status / format | Image action |
| --- | --- | --- |
| The Gentle Slap - K Co Sticker Club | live / physical_ship | P2 — retain existing image |
| The Daily Marble | live / physical_ship | P2 — retain existing image |
| Do It Your Own Dumb Way — Die-Cut Sticker | live / physical_ship | P2 — retain existing image |

### Software and services

| Listing | Status / format | Image action |
| --- | --- | --- |
| CARES Works Membership | live / link | P3 — validate offer first |
| Client Visit Summary | live / link | P3 — validate offer first |
| ACH Banking Form | live / link | P3 — validate offer first |
| Payroll Stub Calculator | live / link | P3 — validate offer first |
| Buying Time Scripts | live / link | P3 — validate offer first |
| Post-Meeting Debrief One-Pager | live / link | P3 — validate offer first |
| Building Your Advisory Team | live / link | P3 — validate offer first |
| Planning Meetings That Actually Work | live / link | P3 — validate offer first |
| In-House vs. Contract Decision Matrix | live / link | P3 — validate offer first |
| Founders Series — Module 1 | live / link | P3 — validate offer first |
| America 250 Meme Maker | live / link | P3 — validate offer first |
| Net Profit Ratios + What's Your Number | live / link | P3 — validate offer first |
| Steward — Budget Board | live / link | P3 — validate offer first |
| Pricing Metrics Framework | live / link | P3 — validate offer first |
| Finding a CPA — The Right Questions | live / link | P3 — validate offer first |
| Fractional CFO Scope Matrix | live / link | P3 — validate offer first |
| Busy vs. Profitable — The Busyness Audit | live / link | P3 — validate offer first |
| The Payroll Checklist Nobody Gave You | live / link | P3 — validate offer first |
| New Hire First 30 Days | live / link | P3 — validate offer first |
| CARES Ledger | live / link | P3 — validate offer first |
| Build Your Own Checklist | live / link | P3 — validate offer first |
| Separation Script + Resignation Templates | live / link | P3 — validate offer first |
| Vendor Decoder | live / link | P3 — validate offer first |
| Year-End QuickBooks Triage | live / link | P3 — validate offer first |
| Chart of Accounts Cheat Sheet | live / link | P3 — validate offer first |
| QuickBooks IIF Import — The Right Way | live / link | P3 — validate offer first |
| QBO Discovery Assessment | live / link | P3 — validate offer first |
| Stop Drowning in Email Attachments | live / link | P3 — validate offer first |
| Advanced Email Attachments | live / link | P3 — validate offer first |
| Bookkeeper Scope Matrix | live / link | P3 — validate offer first |
| What to Actually Say | live / link | P3 — validate offer first |
| Keepstead Pro | live / link | P3 — validate offer first |
| FlowSuite | live / link | P3 — validate offer first |

## Software link checks

Read-only HTTP checks of existing destinations. No login, purchase, or functional use was attempted.

| Destination | HTTP result |
| --- | --- |
| https://tools.caresmn.com | 200 |
| https://tools.caresmn.com/tools/client-visit-summary | 200 |
| https://tools.caresmn.com/tools/ach-form | 200 |
| https://tools.caresmn.com/tools/payroll-calculator | 200 |
| https://tools.caresmn.com/tools/buying-time-scripts | 200 |
| https://tools.caresmn.com/tools/post-meeting-debrief | 200 |
| https://tools.caresmn.com/tools/advisory-team | 200 |
| https://tools.caresmn.com/tools/meeting-planning | 200 |
| https://tools.caresmn.com/tools/inhouse-vs-contract | 200 |
| https://tools.caresmn.com/tools/founders-series-1 | 200 |
| https://tools.caresmn.com/tools/america-250-meme-maker | 200 |
| https://tools.caresmn.com/tools/net-profit-ratios | 200 |
| https://tools.caresmn.com/steward | 200 |
| https://tools.caresmn.com/tools/pricing-metrics | 200 |
| https://tools.caresmn.com/tools/finding-a-cpa | 200 |
| https://tools.caresmn.com/tools/fractional-cfo-scope | 200 |
| https://tools.caresmn.com/tools/busyness-audit | 200 |
| https://tools.caresmn.com/tools/payroll-checklist | 200 |
| https://tools.caresmn.com/tools/new-hire-30-days | 200 |
| https://tools.caresmn.com/tools/ledger | 200 |
| https://tools.caresmn.com/tools/checklist-builder | 200 |
| https://tools.caresmn.com/tools/separation-script | 200 |
| https://tools.caresmn.com/tools/vendor-decoder | 200 |
| https://tools.caresmn.com/tools/quickbooks-triage | 200 |
| https://tools.caresmn.com/tools/chart-of-accounts | 200 |
| https://tools.caresmn.com/tools/iif-import | 200 |
| https://tools.caresmn.com/tools/qbo-discovery | 200 |
| https://tools.caresmn.com/tools/email-attachments | 200 |
| https://tools.caresmn.com/tools/email-attachments-advanced | 200 |
| https://tools.caresmn.com/tools/bookkeeper-scope | 200 |
| https://tools.caresmn.com/tools/communication-templates | 200 |
| https://www.keepstead.pro | 200 |
| https://flowsuite.caresmn.com | 200 |

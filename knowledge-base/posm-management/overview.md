# Start Here: POSM (Point of Sale Material)

<div style="background-color: #eff6ff; border-left: 4px solid #1e40af; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #001e35;">Document Type:</strong> Start Here | <strong style="color: #001e35;">Module:</strong> POSM Management | <strong style="color: #001e35;">Audience:</strong> Everyone
</div>

---

## Module Overview

The POSM (Point of Sale Material) module manages promotional materials deployed at retail locations across Pakistan. Think of it as a complete tracking system for physical marketing assets like standees, shelf talkers, cooler displays, and banners that companies place in shops to boost product visibility and sales.

This module exists because FMCG companies spend significant budgets on retail promotional materials but often lack visibility into where these assets are deployed, whether they are properly maintained, and what sales impact they generate. POSM solves this by providing end to end tracking from material creation to deployment, maintenance visits, and ROI measurement.

Key users include Admin staff (who create and assign materials), Merchandisers (who visit shops and verify placement), Order Bookers (who may deploy materials), Sales Managers (who monitor deployment coverage), and Support staff (who troubleshoot field issues).

---

## Glossary

### Business Terms

| Term | Full Form | Simple Meaning |
|:-----|:----------|:---------------|
| POSM | Point of Sale Material | Physical promotional items placed in retail shops (standees, banners, shelf talkers, cooler displays) to attract customer attention and boost sales |
| Planogram | Plan + Diagram | Visual guide showing exactly how products and promotional materials should be arranged on shelves or displays. Like a blueprint for shop layout |
| Merchandiser | - | Field employee who visits retail shops specifically to check product placement, arrange displays, and verify POSM materials are properly positioned |
| Deployment | - | The act of physically placing POSM material at a retailer location. When a standee goes from warehouse to shop, it is deployed |
| Asset | - | A single physical unit of POSM material. If you have 500 standees, each standee is one asset with its own unique ID |
| Asset ID | - | Unique identifier assigned to each physical POSM unit (example: SS_000001 for first Summer Standee). Enables tracking individual items |
| General Trade | GT | Traditional retail shops like kiryana stores, pan shops, and small groceries. The backbone of Pakistani retail distribution |
| Modern Trade | MT | Organized retail formats like supermarkets (Imtiaz, Carrefour), hypermarkets, and chain stores with standardized operations |
| Channel | - | Type of retail outlet based on what they primarily sell (Grocery, Pharmacy, Cosmetics, Supermarket). Different channels may need different POSM types |
| Segment | - | Business classification of retailers (General Trade vs Modern Trade). Determines which promotional strategies apply |
| Classification | - | Rating system for retailers based on sales volume or potential (A Class, B Class, C Class). Helps prioritize POSM allocation |
| Pre Image | - | Photo taken by merchandiser showing the POSM or display area BEFORE they do any arrangement work |
| Post Image | - | Photo taken by merchandiser showing the POSM or display area AFTER they complete their arrangement work |
| ROI | Return on Investment | Measuring whether the money spent on POSM materials resulted in enough additional sales to justify the expense |
| Bulk Upload | - | Process of adding multiple records at once using an Excel file instead of entering them one by one through the system |
| Deployment Rule | - | Setting that controls which retailers are eligible to receive a specific POSM material. Can be open to all, or restricted by segment, channel, or specific retailer list |
| Visit Tracking | - | Date range during which merchandiser visits to this POSM are recorded and reported. Outside this range, visits may not count for reporting |
| Transfer | - | Moving a POSM asset from one retailer to another. The asset ID remains the same, but the location changes |
| Removal | - | Taking back a POSM asset from a retailer permanently. Could be because promotion ended, retailer closed, or asset is damaged beyond use |

### Technical Terms

| Term | Meaning |
|:-----|:--------|
| PK | Primary Key. The unique identifier column in a database table. No two rows can have the same PK value |
| FK | Foreign Key. A column that references the Primary Key of another table, creating a relationship between tables |
| Soft Delete | Instead of permanently removing a record, the system marks it as deleted (deleted_at timestamp). Record still exists but is hidden from normal queries |
| Status Code | Numeric value representing the current state of a record. POSM assets use 0=Pending, 1=Active, 2=Removed, 3=Transferred, 4=Damaged, 5=Deleted |
| Flag | A field that stores a small integer indicating a type or category. Used to group similar items (deployment rule flags, adjustment type flags) |
| geo_tag | Geographic tag indicating the assignment level: 1=Region, 2=Area, 3=Territory |
| deploy_rule | Deployment rule indicator: 1=Open, 2=Segment Based, 3=Channel Based, 4=Specific Retailer |
| tag | Product association type: 0=None, 1=Product, 2=Brand, 3=Category |
| Cascade | When an action on one record automatically triggers actions on related records. Example: Deleting a territory might cascade delete its POSM assignments |
| Audit Fields | Columns that track who created/modified a record and when (created_at, created_by, updated_at, updated_by) |
| AJAX | Asynchronous JavaScript and XML. Technique for loading data without refreshing the entire page. Used for dropdown filters and live search |
| Unique Key | A combination of values that uniquely identifies a record. Different from PK but also must be unique |

---

## Documentation Index

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin: 16px 0;">

| Document | Purpose | Primary Audience |
|:---------|:--------|:-----------------|
| Business Overview | Non technical explanation of how POSM works in the real world, with Pakistani market examples | Everyone |
| Technical Reference | Complete schema, APIs, workflows, and code structure for development and testing | Developers, QA |
| QA Guide | Test scenarios, edge cases, validation matrices, and risk areas for quality assurance | QA Engineers |
| Support Guide | Troubleshooting flowcharts and problem resolution steps for field support | Support Staff |

</div>

---

## What You Should Read

<div style="background-color: #ecfdf5; border-left: 4px solid #047857; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #047857;">Reading Guide:</strong> <span style="color: #334155;">Start with this glossary, then read the Business Overview. After that, proceed to your role specific document.</span>
</div>

**If you are a Developer:**
1. This document (Glossary)
2. Business Overview (understand the business context)
3. Technical Reference (your main working document)

**If you are a QA Engineer:**
1. This document (Glossary)
2. Business Overview (understand what you are testing)
3. Technical Reference (understand the implementation)
4. QA Guide (your test planning reference)

**If you are Support Staff:**
1. This document (Glossary)
2. Business Overview (understand user problems in context)
3. Support Guide (your troubleshooting reference)

---

## Quick Context: How POSM Fits in SELL360

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; padding: 16px; margin: 16px 0; border-radius: 8px; overflow-x: auto; font-family: monospace;">

```
SELL360 System
│
├── Employee Management ──────────► Who works for the company
├── Distributor Management ───────► Who distributes products
├── Retailer Management ──────────► Shops that sell products
├── Route Management ─────────────► Daily visit schedules
├── Product Management ───────────► What gets sold
├── Order Management ─────────────► Transactions
│
└── POSM Management ──────────────► Promotional materials at shops
    │                               (THIS MODULE)
    ├── Creates promotional assets
    ├── Assigns to geographic regions
    ├── Deploys to specific retailers
    ├── Tracks merchandiser visits
    └── Measures sales impact (ROI)
```

</div>

The POSM module connects with:
- **Retailer Module** for knowing which shops can receive materials
- **Employee Module** for knowing which merchandisers and order bookers handle deployment
- **Geographic Module** for assigning quantities to regions, areas, and territories
- **Product Module** for linking POSM materials to specific products, brands, or categories
- **Route Module** for scheduling merchandiser visits

---

## Key Concepts at a Glance

<div style="background-color: #eff6ff; border: 2px solid #1e40af; border-radius: 8px; padding: 20px; margin: 24px 0;">

### The POSM Lifecycle

| Stage | What Happens | Who Does It |
|:------|:-------------|:------------|
| Creation | POSM material is defined with name, quantity, image, and product links | Admin |
| Geographic Assignment | Total quantity is distributed across regions/areas/territories | Admin |
| Retailer Deployment | Individual assets are assigned to specific shops | Admin or Bulk Upload |
| Physical Deployment | Asset is physically placed at the shop | Order Booker or Merchandiser |
| Visit and Audit | Merchandiser visits to verify placement and capture photos | Merchandiser |
| Adjustment | Asset may be transferred, removed, or marked damaged | Field Staff or Admin |
| Reporting | Sales impact measured by comparing pre and post deployment performance | System |

</div>

---

<div style="text-align: center; color: #64748b; font-size: 11px; margin-top: 40px; padding-top: 20px; border-top: 1px solid #e2e8f0;">
<strong style="color: #001e35;">Allomate Solutions</strong> | POSM Management | Start Here<br>
<span style="color: #94a3b8;">Last Updated: January 2026</span>
</div>
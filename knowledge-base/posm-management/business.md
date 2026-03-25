# Business Overview: POSM (Point of Sale Material)

<div style="background-color: #eff6ff; border-left: 4px solid #1e40af; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #001e35;">Document Type:</strong> Business Overview | <strong style="color: #001e35;">Module:</strong> POSM Management | <strong style="color: #001e35;">Audience:</strong> Everyone
</div>

<div style="background-color: #fffbeb; border-left: 4px solid #b45309; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #b45309;">Prerequisites:</strong> <span style="color: #334155;">Read the Glossary in the Start Here document first. It defines all the terms used in this document.</span>
</div>

---

## What is This Module?

The POSM module is a complete management system for promotional materials that companies place in retail shops. These materials include standees, banners, shelf talkers, cooler wraps, danglers, and display units. The purpose of these materials is to catch shoppers' eyes and encourage them to buy specific products.

Imagine you are a biscuit company and you want to promote your new chocolate cookies. You create 500 attractive standees showing the product. But then what? Where do these 500 standees go? Which shops get them? How do you know if they are actually displayed properly? How do you measure if they helped sell more cookies?

This module answers all these questions. It tracks every single promotional item from the moment it is created until it is removed from the shop. It tells you exactly which shop has which standee, whether the merchandiser visited to check it, and whether sales improved after placing it there.

**The business problem it solves:** Companies spend lakhs of rupees on promotional materials but have no visibility into whether this investment is actually paying off. Materials get lost, damaged, or never properly displayed. Without tracking, marketing budgets are wasted.

**Where it fits:** POSM sits at the intersection of marketing (creating promotions), sales (deploying at retailers), and operations (merchandiser visits). It connects with retailer data, employee data, geographic territories, and product catalogs.

---

## Real World Example

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin: 16px 0;">

### Scenario: Bismillah Biscuits Launches Summer Campaign

Bismillah Biscuits, a fictional FMCG company based in Karachi, wants to promote their new mango cream biscuits during summer. The marketing team decides to create promotional standees for retail shops.

**Step 1: Creating the POSM Material**

The marketing admin logs into SELL360 and creates a new POSM material:
- Name: "Mango Cream Summer Standee 2026"
- Quantity: 500 units
- Image: Uploads the standee design
- Product Link: Links to the Mango Cream Biscuit SKU

The system now knows that 500 standees exist and they are meant to promote the Mango Cream Biscuit.

**Step 2: Geographic Assignment**

The National Sales Manager decides how to distribute these 500 standees across Pakistan:
- Karachi Region: 150 standees
- Lahore Region: 150 standees
- Islamabad Region: 100 standees
- Multan Region: 100 standees

The system ensures the total adds up to exactly 500. Each region now has a quota.

**Step 3: Deployment Rule Selection**

The marketing team decides this standee should only go to grocery shops (not pharmacies or general stores). They select "Channel Based" deployment and choose the Grocery channel. Now only grocery retailers are eligible.

**Step 4: Retailer Assignment**

The Karachi ASM (Area Sales Manager) assigns the 150 Karachi standees to specific shops:
- Ahmed General Store (Shop ID 12345): 2 standees
- Faisal Supermart (Shop ID 12346): 3 standees
- ... and so on

Each standee gets a unique ID: MCS_000001, MCS_000002, MCS_000003... up to MCS_000500.

**Step 5: Physical Deployment**

Order Booker Hamza visits Ahmed General Store. He places two standees near the biscuit shelf. He marks them as "Deployed" in the app.

**Step 6: Merchandiser Visit**

Two weeks later, Merchandiser Ayesha visits Ahmed General Store:
1. She takes a "Before" photo showing the current state of the standees
2. She cleans them and adjusts their position for better visibility
3. She takes an "After" photo showing the improved placement
4. She checks if the Mango Cream Biscuits are in stock (yes, 24 packets)
5. She submits her visit report

**Step 7: Measuring Success**

At the end of the campaign, the system generates a report:
- Before standee deployment: Ahmed General Store sold 50 packets/week
- After standee deployment: Ahmed General Store sold 85 packets/week
- Growth: 70%

The marketing team now has proof that the standees worked.

</div>

---

## Types of POSM Materials

POSM materials in the system can be categorized by what products they promote:

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; padding: 16px; margin: 16px 0; border-radius: 8px; overflow-x: auto; font-family: monospace;">

```
POSM Material Types (by Product Association)
│
├── Product Linked
│   └── Promotes specific SKUs
│       Example: "Mango Cream 50g Standee" linked to SKU #4521
│
├── Brand Linked
│   └── Promotes an entire brand
│       Example: "Bismillah Biscuits Banner" linked to Bismillah brand
│
├── Category Linked
│   └── Promotes a product category
│       Example: "Snacks Corner Display" linked to Snacks category
│
└── Unlinked
    └── General promotional material not tied to specific products
        Example: "Ramadan Greeting Banner" - no product link
```

</div>

**Why does this matter?** When a POSM is linked to specific products, the system can measure sales impact. If a standee is linked to Mango Cream Biscuits, the system knows to compare sales of that specific product before and after deployment.

---

## Deployment Rules Explained

Not every shop should get every promotional material. Deployment rules control which retailers are eligible.

### Rule 1: Open Deployment

<div style="background-color: #ecfdf5; border-left: 4px solid #047857; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #047857;">What it means:</strong> <span style="color: #334155;">Any retailer in the assigned geographic area can receive this POSM. No restrictions.</span>
</div>

**Example:** A general "Happy Eid" banner that any shop can display.

### Rule 2: Segment Based Deployment

<div style="background-color: #eff6ff; border-left: 4px solid #1e40af; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #1e40af;">What it means:</strong> <span style="color: #334155;">Only retailers in selected business segments can receive this POSM.</span>
</div>

**Example:** A premium cooler display that only goes to Modern Trade (supermarkets like Imtiaz, Chase Up) and not General Trade (kiryana stores).

### Rule 3: Channel Based Deployment

<div style="background-color: #eff6ff; border-left: 4px solid #1e40af; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #1e40af;">What it means:</strong> <span style="color: #334155;">Only retailers of selected channel types can receive this POSM.</span>
</div>

**Example:** A pharmacy branded shelf talker that only goes to Pharmacy channel shops, not grocery or cosmetics shops.

### Rule 4: Specific Retailer Deployment

<div style="background-color: #fef2f2; border-left: 4px solid #F12300; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #F12300;">What it means:</strong> <span style="color: #334155;">Each POSM unit is assigned to a specific named retailer. Most controlled deployment type.</span>
</div>

**Example:** 500 standees, each one assigned to a specific shop by name. Shop ID 12345 gets standee MCS_000001, Shop ID 12346 gets standee MCS_000002, and so on.

---

## Geographic Assignment

After creating a POSM material, the company must decide how to distribute quantities across their territories.

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; padding: 16px; margin: 16px 0; border-radius: 8px; overflow-x: auto; font-family: monospace;">

```
Geographic Hierarchy for POSM Assignment
│
├── Region Level Assignment
│   └── "Karachi Region gets 150 standees"
│       └── RSM decides how to further distribute within region
│
├── Area Level Assignment
│   └── "North Karachi Area gets 50 standees"
│       └── ASM decides which territories within area
│
└── Territory Level Assignment
│   └── "Nazimabad Territory gets 20 standees"
│       └── TSM assigns to specific retailers
```

</div>

**Key Rule:** The total of all geographic assignments must exactly equal the POSM quantity. If you have 500 standees, you must assign exactly 500 across all regions/areas/territories. Not 499, not 501.

---

## Asset Lifecycle

Every POSM asset goes through a lifecycle from creation to eventual removal.

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; padding: 16px; margin: 16px 0; border-radius: 8px; overflow-x: auto; font-family: monospace;">

```
                    ┌─────────────────────────────────────────┐
                    │             POSM LIFECYCLE              │
                    └─────────────────────────────────────────┘

    ┌──────────┐         ┌──────────┐         ┌──────────┐
    │ CREATED  │────────►│ PENDING  │────────►│ DEPLOYED │
    └──────────┘         └──────────┘         └──────────┘
         │                    │                     │
    Material is          Assigned to           Physically
    defined with         specific              placed at
    quantity             retailer              the shop
                                                   │
                         ┌─────────────────────────┼─────────────────────────┐
                         │                         │                         │
                         ▼                         ▼                         ▼
                   ┌──────────┐            ┌──────────────┐           ┌──────────┐
                   │ REMOVED  │            │ TRANSFERRED  │           │ DAMAGED  │
                   └──────────┘            └──────────────┘           └──────────┘
                        │                        │                         │
                   Taken back              Moved to a                 Asset is
                   from shop               different shop             broken or
                   permanently             (same asset ID)            unusable
                                                │
                                                ▼
                                        New record at
                                        target retailer
```

</div>

### Status Explanations

| Status | What Happened | Real World Scenario |
|:-------|:--------------|:--------------------|
| Pending | Asset assigned but not yet placed | Standee is allocated to Ahmed Store but Order Booker has not visited yet |
| Deployed | Asset physically at the shop | Standee is standing inside Ahmed Store |
| Removed | Asset taken back permanently | Campaign ended, standee collected from shop |
| Transferred | Asset moved to different shop | Ahmed Store closed, standee moved to Faisal Store |
| Damaged | Asset cannot be used anymore | Standee torn or broken, needs replacement |
| Deleted | Record removed from system | Data entry error, record should not exist |

---

## Planograms: Visual Display Guidelines

A planogram is a picture or diagram showing exactly how products and POSM materials should be arranged.

<div style="background-color: #eff6ff; border-left: 4px solid #1e40af; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #1e40af;">Think of it this way:</strong> <span style="color: #334155;">If you are assembling furniture from IKEA, you follow the instruction booklet. A planogram is the instruction booklet for how to arrange a shop display.</span>
</div>

**Why planograms exist:** Different shop types need different arrangements. A pharmacy counter looks different from a grocery shelf. A supermarket endcap needs a different layout than a kiryana store counter.

**How they work:**
1. Marketing team creates planogram images for each scenario
2. Planograms are assigned to specific territory + channel combinations
3. When a merchandiser visits a grocery shop in Nazimabad, they see the planogram for "Nazimabad + Grocery"
4. Merchandiser uses the image as a guide for arranging the POSM

**Assignment Types:**

| Type | How It Works | Example |
|:-----|:-------------|:--------|
| Channel Based | Planogram assigned by territory + segment + channel | "All grocery shops in Karachi South Area get Layout A" |
| Classification Based | Planogram assigned by territory + retailer classification | "All A Class retailers in Lahore get Premium Layout" |

---

## Merchandiser Visits

Merchandisers are field employees who visit shops specifically to check and maintain POSM materials.

### What Happens During a Visit

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin: 16px 0;">

**Step 1: Check In**
Merchandiser arrives at the shop and checks in through the mobile app. System records location and time.

**Step 2: Pre Image Capture**
Before touching anything, merchandiser takes photos of all POSM materials showing their current state. This is evidence of how the shopkeeper maintained them.

**Step 3: Arrangement Work**
Merchandiser cleans the materials, repositions them for better visibility, replaces damaged items if available, and arranges products according to planogram.

**Step 4: Post Image Capture**
After completing the work, merchandiser takes photos showing the improved arrangement. This proves the work was done.

**Step 5: Product Audit**
For each product linked to the POSM, merchandiser checks:
- Is the product available on shelf? (Yes/No)
- How many units are in stock? (Count)

**Step 6: Check Out**
Merchandiser submits the visit report and moves to the next shop.

</div>

### Why Pre and Post Images Matter

- **Accountability:** If a shopkeeper complains that merchandiser never visits, photos prove otherwise
- **Quality Control:** Managers can review if merchandisers are doing good work
- **Training:** Poor quality photos or arrangements can identify training needs
- **Dispute Resolution:** If there is disagreement about POSM condition, photos provide evidence

---

## Key Relationships

Understanding how POSM connects to other parts of the system:

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; padding: 16px; margin: 16px 0; border-radius: 8px; overflow-x: auto; font-family: monospace;">

```
                              ┌─────────────┐
                              │    POSM     │
                              │  Material   │
                              └──────┬──────┘
                                     │
         ┌───────────────────────────┼───────────────────────────┐
         │                           │                           │
         ▼                           ▼                           ▼
┌─────────────────┐         ┌─────────────────┐         ┌─────────────────┐
│    Products     │         │   Geographic    │         │   Deployment    │
│  Brands, SKUs   │         │    Regions,     │         │    Criteria     │
│   Categories    │         │ Areas, Terr.    │         │ Segments, Chan. │
└─────────────────┘         └────────┬────────┘         └─────────────────┘
                                     │
                                     ▼
                            ┌─────────────────┐
                            │   Retailers     │
                            │  Specific shops │
                            │  receiving POSM │
                            └────────┬────────┘
                                     │
                   ┌─────────────────┼─────────────────┐
                   │                 │                 │
                   ▼                 ▼                 ▼
          ┌──────────────┐  ┌──────────────┐  ┌──────────────┐
          │ Order Booker │  │ Merchandiser │  │  Distributor │
          │  (deploys)   │  │  (visits)    │  │  (supplies)  │
          └──────────────┘  └──────────────┘  └──────────────┘
```

</div>

**POSM to Products:** Links determine which product sales to measure for ROI calculation.

**POSM to Geography:** Assignment determines which regions/areas/territories receive how many units.

**POSM to Deployment Criteria:** Rules determine which types of retailers are eligible.

**POSM to Retailers:** Individual assets are assigned to specific shops with unique Asset IDs.

**POSM to Employees:** Order Bookers deploy, Merchandisers visit and audit, Managers review.

**POSM to Distributors:** Each retailer assignment includes the distributor reference for supply chain tracking.

---

## What This Module Does NOT Do

<div style="background-color: #fef2f2; border-left: 4px solid #b91c1c; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #b91c1c;">Important Boundaries:</strong> <span style="color: #334155;">Understanding what POSM does NOT handle prevents confusion and incorrect expectations.</span>
</div>

| What POSM Does NOT Do | Why | Where to Look Instead |
|:----------------------|:----|:----------------------|
| Create or manage retailers | POSM only assigns to existing retailers | Retailer Management module |
| Manage employee schedules | POSM only tracks which employee deployed/visited | Route Management module |
| Handle inventory or stock | POSM tracks promotional materials, not products | Inventory Management module |
| Process orders or sales | POSM measures sales impact but does not create orders | Order Management module |
| Manage product catalogs | POSM links to products but does not create them | Product Management module |
| Track delivery logistics | POSM tracks deployment status, not physical delivery | Logistics/Distribution module |
| Generate marketing designs | POSM stores images but does not create them | External design tools |

---

## Key Business Rules (Simplified)

<div style="background-color: #ecfdf5; border-left: 4px solid #047857; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #047857;">Business Rules:</strong> <span style="color: #334155;">These are the fundamental rules that govern how POSM works. Violations will cause system errors or incorrect data.</span>
</div>

### Material Creation Rules

- Every POSM material must have a name
- Every POSM material must have a quantity (how many physical units exist)
- Every POSM material must have an image uploaded
- If editing an existing POSM, you cannot reduce quantity below the number already deployed

### Geographic Assignment Rules

- The sum of all geographic assignments must exactly equal the total material quantity
- You must choose one geographic level (Region OR Area OR Territory) for assignment
- You cannot assign the same material at multiple geographic levels simultaneously
- Deployment date range must be set (start and end dates)
- Visit tracking date range must be set (when merchandiser visits count)

### Deployment Rules

- Segment Based deployment only shows retailers matching selected segments
- Channel Based deployment only shows retailers matching selected channels
- Specific Retailer deployment requires manual assignment of each asset to each shop
- Cannot assign more assets to a retailer than remaining undeployed quantity

### Asset Tracking Rules

- Each physical asset gets a unique Asset ID (format: INITIALS_000001)
- Asset IDs are sequential within each POSM material
- Once an asset is deployed, it can be transferred, removed, or marked damaged
- Transferred assets keep the same Asset ID but change retailer
- Removed or damaged assets cannot be reassigned

### Planogram Rules

- A POSM can have multiple planograms for different situations
- Each planogram must have at least one image
- Planograms are matched to retailers by territory + segment + channel OR territory + classification
- Multiple planograms can apply to the same retailer (merchandiser sees all applicable ones)

### Visit and Audit Rules

- Pre image should be captured before any work
- Post image should be captured after completing work
- Product audits check availability and quantity for linked products
- Managers can update/correct images after submission
- Visit tracking only counts during the defined tracking date range

### Reporting Rules

- Pre sale period: Sales data before POSM deployment
- Post sale period: Sales data after POSM deployment
- ROI calculation compares the two periods
- Reports can filter by POSM, geography, product, brand

---

## Summary

The POSM module provides end to end management of promotional materials at retail locations. It answers the fundamental questions every marketing team asks:

1. **Where are our materials?** - Complete tracking of every asset with unique IDs
2. **Are they displayed properly?** - Merchandiser visits with photo evidence
3. **Is the investment working?** - Sales comparison reports showing ROI

For a company like Bismillah Biscuits distributing across Pakistan, this means visibility into 500 standees across thousands of shops, proof that merchandisers are doing their jobs, and data to justify the next campaign budget.

---

<div style="text-align: center; color: #64748b; font-size: 11px; margin-top: 40px; padding-top: 20px; border-top: 1px solid #e2e8f0;">
<strong style="color: #001e35;">Allomate Solutions</strong> | POSM Management | Business Overview<br>
<span style="color: #94a3b8;">Last Updated: January 2026</span>
</div>
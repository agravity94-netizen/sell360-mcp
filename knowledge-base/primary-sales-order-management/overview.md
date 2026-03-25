# Start Here: Primary Sales Order Cycle

<div style="background-color: #eff6ff; border-left: 4px solid #1e40af; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #001e35;">Document Type:</strong> Start Here | <strong style="color: #001e35;">Module:</strong> Primary Sales Order Cycle | <strong style="color: #001e35;">Audience:</strong> Everyone
</div>

---

## Module Overview

The Primary Sales Order Cycle module manages the complete flow of orders from the Company to Distributors in SELL360. This is the foundation of how products move from the company warehouse into the distribution network across Pakistan.

This module exists because FMCG companies need to track every carton, every rupee, and every transaction as goods flow from the company to distributors, and then onward to sub distributors. Without this system, companies would have no visibility into their primary sales channel.

Everyone interacts with this module. Sales managers create orders, warehouse teams execute them, finance tracks payments, and distributors receive stock. Even support staff troubleshoot order issues daily.

---

## Glossary

### Business Terms

| Term | Full Form | Simple Meaning |
|:-----|:----------|:---------------|
| Primary Sales | N/A | Sales from Company directly to Distributors. Think of it as the first sale in the chain, before goods reach retailers or consumers. |
| Sole Distributor | N/A | A standard distributor who buys directly from the Company and operates independently. No sub distributors under them. |
| Sole Handler | N/A | A special type of distributor who manages sub distributors. They act as a mini company for their region, handling orders for smaller distributors under them. |
| Sub Distributor | N/A | A smaller distributor who operates under a Sole Handler. They may receive goods from the Company directly or through their parent Sole Handler. |
| Fulfillment | N/A | Who actually delivers the goods to a distributor. Either the Company delivers directly, or the Sole Handler delivers to their sub distributors. |
| Parent Distributor | N/A | The Sole Handler that a sub distributor reports to. If a sub distributor has a parent, orders may trigger automatic matching orders for the parent. |
| Child Order | N/A | An automatically created order for a Sole Handler when the Company directly fulfills an order to one of their sub distributors. This keeps the Sole Handlers records synchronized. |
| Forward Sales | N/A | When a Sole Handler sells stock to their sub distributors. The system tracks this to match with primary sales from the Company. |
| Return Order | N/A | An order that reverses the normal flow. The distributor sends goods back to the Company or parent distributor instead of receiving them. |
| Order Booker | OB | Field staff who visit retailers and book orders. Not directly part of primary sales, but their secondary orders eventually drive primary sales demand. |
| RSM | Regional Sales Manager | Senior manager overseeing all sales activities in a region (multiple cities). |
| ASM | Area Sales Manager | Manager responsible for sales in a specific area (usually one city or part of a city). |
| TSM | Territory Sales Manager | Front line manager handling a specific territory within an area. |
| CNIC | Computerized National Identity Card | Pakistans national ID card. Required for distributor registration and verification. |
| Ledger | N/A | The financial record that tracks what distributors owe the Company. Every completed order creates a ledger entry. |
| Invoice | N/A | The official billing document created when an order is completed. Shows all products, quantities, prices, and taxes. |
| Carton | N/A | The primary unit of measurement for FMCG distribution. Most primary sales are counted in cartons rather than individual pieces. |

### Technical Terms

| Term | Meaning |
|:-----|:--------|
| PK | Primary Key. A unique identifier for each record in a database table. Like a CNIC for data rows. |
| FK | Foreign Key. A reference to another tables primary key. Creates relationships between tables. |
| Soft Delete | Instead of permanently removing data, the system marks it as inactive or deleted. Data can be recovered if needed. |
| Cascade | When one action automatically triggers related actions. Example: completing an order cascades to create invoices, update stock, and potentially create child orders. |
| Flag | A numeric code that indicates a type or category. Example: distributor_flag = 3 means Sole Handler. |
| Status | The current state of an order in its lifecycle. Orders move through statuses like pending, processed, executed, and completed. |
| Stock In | When inventory is added to a distributors stock. Happens when they receive goods. |
| Stock Out | When inventory is removed from a distributors stock. Happens when they send goods to sub distributors or return goods. |
| Balance | The running total of stock after each transaction. System tracks this to know current inventory levels. |
| Transaction Log | A record of every stock movement. Used for auditing and troubleshooting stock discrepancies. |
| DXA | Document Units. A measurement unit used in document formatting. 1440 DXA equals 1 inch. Not relevant to daily operations but appears in technical documentation. |
| API | Application Programming Interface. How different parts of the system talk to each other. Distributors use the Distributor API to place orders from their mobile app. |

---

## Documentation Index

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin: 16px 0;">

| Document | Purpose | Primary Audience |
|:---------|:--------|:-----------------|
| Business Overview | Explains how primary sales work using real world examples. Covers distributor types, order flow, and business rules without any technical details. | Everyone |
| Technical Reference | Complete schema documentation, API endpoints, workflows with code references, and business rule implementations. | Developers, QA |
| QA Guide | Test scenarios, edge cases, validation matrices, and risk areas specific to primary sales testing. | QA Engineers |
| Support Guide | Troubleshooting flowcharts, common problems, and escalation procedures for order related issues. | Support Staff |

</div>

---

## Quick Orientation

<div style="background-color: #eff6ff; border: 2px solid #1e40af; border-radius: 8px; padding: 20px; margin: 24px 0;">

### What You Need to Know First

| Question | Answer |
|:---------|:-------|
| What is this module? | Handles orders from Company to Distributors (primary sales channel) |
| Why does it exist? | Tracks product movement and money flow from Company into the distribution network |
| Who uses it? | Sales team (creates orders), Warehouse (executes), Finance (tracks payments), Distributors (receives stock) |
| Key dependency? | Requires Distributor Management module to be set up first |
| What makes it complex? | Sole Handler / Sub Distributor hierarchy with automatic order creation |

</div>

---

## Reading Path by Role

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin: 16px 0;">

**If you are a Developer:**
1. Start Here (this document) to understand terminology
2. Business Overview to understand the why behind the system
3. Technical Reference for schema, APIs, and implementation details

**If you are a QA Engineer:**
1. Start Here (this document) to understand terminology
2. Business Overview to understand normal user expectations
3. Technical Reference to understand what can break
4. QA Guide for test scenarios and edge cases

**If you are Support Staff:**
1. Start Here (this document) to understand terminology
2. Business Overview to understand how the system should work
3. Support Guide for troubleshooting and escalation

**If you are a Manager or Stakeholder:**
1. Start Here (this document) to understand terminology
2. Business Overview for a complete picture without technical details

</div>

---

## Key Concepts at a Glance

### Distributor Types

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; padding: 16px; margin: 16px 0; border-radius: 8px; overflow-x: auto; font-family: monospace;">

```
COMPANY (Source of all goods)
    │
    ├── Sole Distributor ─────────── Independent, buys directly from Company
    │
    ├── Sole Handler ─────────────── Parent distributor managing sub distributors
    │       │
    │       └── Sub Distributor ──── Operates under a Sole Handler
    │
    └── Other Distributor ────────── Miscellaneous distributor type
```

</div>

### Order Lifecycle

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; padding: 16px; margin: 16px 0; border-radius: 8px; overflow-x: auto; font-family: monospace;">

```
pending-approval → pending → processed → executed → completed
                                                        │
                                                        └── [cancelled] (can happen at any stage)
```

</div>

### Fulfillment Types

| Type | What It Means | Example |
|:-----|:--------------|:--------|
| Company Fulfills | Company delivers goods directly to the distributor | Company truck delivers to Karachi distributor |
| Sole Handler Fulfills | The parent Sole Handler delivers to their sub distributor | Lahore Sole Handler delivers to their Sheikhupura sub distributor |

---

## Common Abbreviations in This Module

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin: 16px 0;">

| Abbreviation | Meaning | Where You Will See It |
|:-------------|:--------|:----------------------|
| dist | Distributor | Table names: orders_dist, order_contents_dist |
| pref | Preference / Variant | Product variants like pack sizes |
| qty | Quantity | Stock and order tables |
| amt | Amount | Financial calculations |
| inv | Invoice | Billing related tables and screens |
| mgmt | Management | Stock management tables |
| exec | Executed | Order status when dispatched |

</div>

---

## What This Module Connects To

<div style="background-color: #ecfdf5; border-left: 4px solid #047857; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #047857;">Dependencies:</strong> <span style="color: #334155;">This module requires these other modules to function properly.</span>
</div>

| Connected Module | Relationship |
|:-----------------|:-------------|
| Distributor Management | Orders are placed FOR distributors. Distributor types and hierarchy must exist first. |
| Product Management | Orders contain products. Products and their variants must exist before ordering. |
| Employee Management | Orders are created BY employees. User authentication and permissions required. |
| Geographic Management | Distributors are assigned to territories. Geographic setup affects order routing. |
| Finance / Ledger | Completed orders create ledger entries. Financial tracking happens downstream. |

---

<div style="text-align: center; color: #64748b; font-size: 11px; margin-top: 40px; padding-top: 20px; border-top: 1px solid #e2e8f0;">
<strong style="color: #001e35;">Allomate Solutions</strong> | Primary Sales Order Cycle | Start Here<br>
<span style="color: #94a3b8;">Last Updated: January 2025</span>
</div>
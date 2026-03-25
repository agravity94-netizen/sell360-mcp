# Distributor Portal

<div style="background-color: #eff6ff; border-left: 4px solid #1e40af; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #001e35;">Document Type:</strong> Start Here | <strong style="color: #001e35;">Module:</strong> Distributor Portal | <strong style="color: #001e35;">Audience:</strong> Everyone
</div>

**The Distributor Portal is the complete operations hub for distributors to manage secondary sales, inventory, dispatch, execution, and financials in SELL360.**

---

## Module Overview

The Distributor Portal provides a web based interface for distributors to manage their entire distribution operation. It handles everything from receiving orders booked by field staff, processing and dispatching those orders through salesmen, tracking execution and delivery, managing retailer credits, and generating business reports.

This module exists because distributors need a central system to coordinate between Order Bookers in the field, salesmen who deliver goods, and their own inventory and financial records. Without this system, distributors would manage all operations manually through paper records and phone calls.

Primary users include Distributor Admins who log into the portal, their Salesmen who receive dispatched goods, and indirectly the Order Bookers whose orders flow into this system.

---

## Glossary

### Business Terms

| Term | Full Form | Simple Meaning |
|:-----|:----------|:---------------|
| Distributor | - | A business entity that buys products from the company and sells to retailers. Think of them as the middleman between the company and shops. |
| Sub Distributor | - | A smaller distributor who buys from a larger Sole Distributor instead of directly from the company. |
| Sole Distributor | - | The main distributor in a region who may supply to sub distributors. |
| Retailer | - | A shop or store that buys products from the distributor to sell to end consumers. Kiryana stores, general stores, supermarkets, etc. |
| Order Booker | OB | A field employee who visits retailers, takes orders, and sends them to the distributor portal. |
| Salesman | - | The person employed by the distributor who physically delivers goods to retailers and collects payment. |
| DSR | Daily Sale Report | A summary document showing all sales, collections, and expenses for a salesman on a single day. |
| Load Sheet | - | A document listing all products loaded onto a delivery vehicle for a salesman trip. |
| Assignment | - | A batch of orders grouped together and assigned to a specific salesman for delivery. |
| Counter Sale | CS | A sale made directly at the distributor warehouse when a retailer walks in to buy. No order booker involved. |
| Spot Sale | - | An immediate sale made by a salesman during delivery to a retailer who had not placed an order. |
| Credit Sale | - | A sale where the retailer takes goods but pays later. The amount becomes receivable. |
| Recovery | - | Collection of money from retailers for previous credit sales. |
| FOC | Free of Cost | Products given free as part of a trade scheme. Also called bonus or free goods. |
| Segment | - | A classification of retailers by trade type. Example: General Trade, Modern Trade, HoReCa. |
| Channel | - | A more specific classification of retailers. Example: Grocery, Pharmacy, Restaurant. Same as Retailer Type. |
| Route | - | A defined path covering specific retailers, assigned to Order Bookers for daily visits. |
| Territory | - | A geographic area containing multiple routes, managed by a TSM. |
| Area | - | A collection of territories, managed by an ASM. |
| Region | - | The largest geographic unit containing multiple areas, managed by an RSM. |
| RSM | Regional Sales Manager | Manages all sales operations in a region. |
| ASM | Area Sales Manager | Manages sales operations in an area. Reports to RSM. |
| TSM | Territory Sales Manager | Manages sales operations in a territory. Reports to ASM. |
| CNIC | Computerized National Identity Card | Pakistani national ID card. Required for salesman and retailer registration. |
| NTN | National Tax Number | Tax registration number issued by FBR. Required for registered businesses. |
| STRN | Sales Tax Registration Number | Provincial sales tax registration number. |
| Filer | - | A business or individual registered with FBR for income tax. Gets lower tax rates. |
| Non Filer | - | Not registered with FBR. Subject to higher withholding tax rates. |
| TP | Trade Price | The price at which distributor sells to retailer. |
| Retail Price | RP | The suggested price at which retailer sells to consumer. |
| Cost Price | CP | The price at which distributor buys from the company. |
| Opening Balance | OB | The starting balance for a retailer or distributor at the beginning of operations. |
| Slab Discount | - | Volume based discount where higher quantities get better discount rates. |
| Trade Scheme | - | A promotional offer like Buy 12 Get 1 Free. |
| Catalogue | - | A collection of products with their prices assigned to a distributor. |

### Technical Terms

| Term | Meaning |
|:-----|:--------|
| API | Application Programming Interface. How different software systems talk to each other. |
| Endpoint | A specific URL path where you can send requests to perform an action. |
| Bearer Token | A security credential sent with each request to prove you are logged in. |
| Payload | The data you send with a request, usually in JSON format. |
| JSON | JavaScript Object Notation. A standard format for sending data. |
| GET | An API request type for retrieving data. Does not change anything. |
| POST | An API request type for creating new data or performing actions. |
| PUT | An API request type for updating existing data. |
| DELETE | An API request type for removing data. |
| Status Code | A number returned by API to indicate success (200) or various errors (400, 404, 500). |
| FK | Foreign Key. A database field that links one table to another. |
| Soft Delete | Marking a record as inactive instead of permanently deleting it. Data remains for history. |
| Cascade | When changing one record automatically updates related records. |
| Flag | A numeric code that indicates type or status. Example: status = 1 means active. |
| Pref ID | Preference ID. A unique identifier for a specific product variant (item + unit combination). |
| Assignment ID | A unique code generated when orders are assigned to a salesman. Format: AS + IDs + Date. |
| Load ID | The identifier for a load sheet created during dispatch. |

---

## Documentation Index

| Document | Purpose | Primary Audience |
|:---------|:--------|:-----------------|
| Business Overview | Explains what the Distributor Portal does, the order to cash workflow, and how different roles interact. No technical details. | Everyone |
| Technical Reference | Complete database schema, all API endpoints with examples, validation rules, and workflow diagrams. | Developers, QA |
| QA Guide | Test scenarios covering all workflows, edge cases, validation testing, and risk areas with priority rankings. | QA Engineers |
| Support Guide | Troubleshooting flowcharts for common distributor issues, error message explanations, and escalation criteria. | Support Staff |

---

## Quick Facts

<div style="background-color: #eff6ff; border: 2px solid #1e40af; border-radius: 8px; padding: 20px; margin: 24px 0;">

| Question | Answer |
|:---------|:-------|
| What is this module? | Web portal for distributors to manage secondary sales operations |
| Who uses it? | Distributor Admins, Warehouse Staff, Accountants |
| Base URL | `/api/distributor/` |
| Authentication | Bearer Token (JWT) |
| Main workflows | Order Processing → Dispatch → Execution → DSR |
| Key dependencies | Employee Management, Retailer Management, Product Catalogue, Route Management |

</div>

---

## Order Status Codes Quick Reference

| Code | Status | Meaning |
|:----:|:-------|:--------|
| 1 | Pending | Order booked by OB, waiting for distributor to process |
| 2 | Processed | Salesman assigned, ready for dispatch |
| 3 | Completed | Delivered and payment received |
| 4 | Cancelled | Order cancelled before delivery |
| 5 | Credit Sale | Delivered but payment pending |

---

## Getting Started

1. **Everyone** should read the **Business Overview** first to understand how the Distributor Portal fits into the overall SELL360 ecosystem and the order to cash workflow.

2. **Developers and QA** should then proceed to the **Technical Reference** for complete API documentation, database schemas, and validation rules.

3. **QA Engineers** should read the **QA Guide** for comprehensive test scenarios, edge cases, and risk based testing priorities.

4. **Support Staff** should focus on the **Business Overview** followed by the **Support Guide** for troubleshooting common issues without needing technical knowledge.

---

<div style="text-align: center; color: #64748b; font-size: 11px; margin-top: 40px; padding-top: 20px; border-top: 1px solid #e2e8f0;">
<strong style="color: #001e35;">Allomate Solutions</strong> | Distributor Portal | Start Here<br>
<span style="color: #94a3b8;">Last Updated: January 2025</span>
</div>
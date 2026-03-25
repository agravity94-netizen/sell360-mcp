# Technical Reference: Primary Sales Order Cycle

<div style="background-color: #ecfdf5; border-left: 4px solid #047857; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #001e35;">Document Type:</strong> Technical Documentation | <strong style="color: #001e35;">Module:</strong> Primary Sales Order Cycle | <strong style="color: #001e35;">Audience:</strong> Developers, QA Engineers
</div>

<div style="background-color: #fffbeb; border-left: 4px solid #b45309; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #b45309;">Prerequisites:</strong> <span style="color: #334155;">Read the Business Overview first to understand the why behind these technical implementations.</span>
</div>

---

## How to Use This Document

This is reference material, not a tutorial. Use it when you need to:

- Understand the database schema for a specific table
- Find the correct API endpoint for an operation
- Trace the logic flow for order completion
- Debug stock discrepancies
- Understand validation rules

**You do not need to memorize this.** Bookmark it and return when needed.

| If You Need To... | Go To Section |
|:------------------|:--------------|
| Understand table structures | Database Schema |
| Build or test API calls | API Reference |
| Debug order completion issues | Workflows → Order Completion |
| Troubleshoot stock problems | Stock Management Flow |
| Understand automatic order creation | Workflows → Sole Handler Auto Order |
| Find code locations | Code Structure |

---

## Quick Reference Cards

<div style="background-color: #eff6ff; border: 2px solid #1e40af; border-radius: 8px; padding: 20px; margin: 24px 0;">

### Distributor Types at a Glance

| Flag | Type | Has Parent? | Has Children? | Fulfillment Options |
|:----:|:-----|:-----------:|:-------------:|:--------------------|
| 1 | Sole Distributor | No | No | Company only |
| 2 | Other | No | No | Company only |
| 3 | Sole Handler | Optional | Yes | Company only |
| 4 | Sub Distributor | Yes (required) | No | Company OR Sole Handler |

</div>

<div style="background-color: #eff6ff; border: 2px solid #1e40af; border-radius: 8px; padding: 20px; margin: 24px 0;">

### Order Statuses at a Glance

| Code | Status | Description | Stock Impact? |
|:----:|:-------|:------------|:-------------:|
| 0 | pending-approval | Awaiting approval | No |
| 1 | pending | Approved, in queue | No |
| 2 | processed | Picked and packed | No |
| 3 | executed | Dispatched | No |
| 4 | completed | Delivered | **Yes** |
| 5 | cancelled | Terminated | No |

</div>

<div style="background-color: #eff6ff; border: 2px solid #1e40af; border-radius: 8px; padding: 20px; margin: 24px 0;">

### Order Types at a Glance

| Value | Type | Stock Direction | Use Case |
|:-----:|:-----|:----------------|:---------|
| 1 | Booked Visited | IN to distributor | Field sales visit |
| 2 | Backend | IN to distributor | Admin/web order |
| 3 | Return | OUT from distributor | Returns processing |
| 4 | Booked Unvisited | IN to distributor | Remote/phone order |

</div>

<div style="background-color: #eff6ff; border: 2px solid #1e40af; border-radius: 8px; padding: 20px; margin: 24px 0;">

### Fulfillment Types at a Glance

| Value | Name | Who Delivers | Used For |
|:-----:|:-----|:-------------|:---------|
| 1 | Company | Company warehouse | All except Sole Handler fulfilled |
| 2 | Sole Distributor | Parent Sole Handler | Sub Distributors under Sole Handler |

</div>

---

## Database Schema

### Overview

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin: 16px 0;">

| Table | Purpose | Key Relationships |
|:------|:--------|:------------------|
| `orders_dist` | Primary sales orders | → distributor_details, → order_contents_dist |
| `order_contents_dist` | Order line items | → orders_dist, → items (products) |
| `stock_mangement` | Stock transaction log | → distributor_details, → order_contents_dist |
| `stock_mangement_summary` | Current stock snapshot | → distributor_details, → items |
| `distributor_current_stock` | Quick stock lookup | → distributor_details, → items |
| `distributor_details` | Distributor master | → distributor_types, self-referencing parent |
| `distributor_types` | Distributor categories | Referenced by distributor_details |

</div>

---

### Core Tables

<details open>
<summary style="font-weight: 600; color: #001e35; cursor: pointer; padding: 8px 0;">orders_dist - Primary Sales Orders</summary>

<div style="padding: 12px 0;">

<div style="background-color: #eff6ff; border-left: 4px solid #1e40af; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #1e40af;">Purpose:</strong> <span style="color: #334155;">Stores all primary sales orders from Company to Distributors. This is the main transaction table for the module.</span>
</div>

**Identity Fields**

| Column | Type | Description |
|:-------|:-----|:------------|
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">id</mark> | int PK | Unique order identifier |
| order_uid | varchar | Human readable order reference |
| parent_order_uid | varchar | Format: `employee_id-distributor_id-order_id` |

**Relationship Fields**

| Column | Type | Description |
|:-------|:-----|:------------|
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">distributor_id</mark> | int FK | Receiving distributor (required) |
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">parent_distributor_id</mark> | int | Parent distributor ID (0 = no parent) |
| distributor_type_id | int FK | Reference to distributor_types |
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">parent_order_id</mark> | int | Original order ID (for auto-created orders, 0 = original) |
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">child_order_id</mark> | int | Auto-created order ID (for original orders, 0 = none) |

**Business Fields**

| Column | Type | Description |
|:-------|:-----|:------------|
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">order_type</mark> | tinyint | 1=Booked Visited, 2=Backend, 3=Return, 4=Booked Unvisited |
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">order_fulfilment_by</mark> | int | 1=Company, 2=Sole Distributor |
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">status</mark> | varchar(50) | pending-approval/pending/processed/executed/completed/cancelled |
| total_amount_after_tax | double | Final order amount including taxes |

**Audit Fields**

| Column | Type | Description |
|:-------|:-----|:------------|
| created_at | datetime | Order creation timestamp |
| created_by | int | Employee who created |
| completed_at | datetime | Completion timestamp |
| completed_by | int | Employee who completed |

**Critical Relationships:**
- `parent_order_id > 0` indicates this is an auto-created Sole Handler order
- `child_order_id > 0` indicates an auto order was created from this original
- `parent_distributor_id > 0` indicates the distributor has a parent (Sub Distributor scenario)

</div>
</details>

<details open>
<summary style="font-weight: 600; color: #001e35; cursor: pointer; padding: 8px 0;">order_contents_dist - Order Line Items</summary>

<div style="padding: 12px 0;">

<div style="background-color: #eff6ff; border-left: 4px solid #1e40af; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #1e40af;">Purpose:</strong> <span style="color: #334155;">Stores individual line items for each order. One order has many content rows.</span>
</div>

**Identity Fields**

| Column | Type | Description |
|:-------|:-----|:------------|
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">id</mark> | int PK | Line item identifier |
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">order_id</mark> | int FK | Parent order reference |

**Relationship Fields**

| Column | Type | Description |
|:-------|:-----|:------------|
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">item_id</mark> | int FK | Product ID |
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">pref_id</mark> | int FK | Product variant/preference ID |
| distributor_id | int FK | Receiving distributor (denormalized) |
| parent_distributor_id | int | Parent distributor (denormalized) |

**Quantity Fields**

| Column | Type | Description |
|:-------|:-----|:------------|
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">parent_qty_sold</mark> | double | Ordered quantity in primary units |
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">executed_qty</mark> | double | Actually delivered quantity |

**Status Fields**

| Column | Type | Description |
|:-------|:-----|:------------|
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">item_status</mark> | int | 0=Deleted/Cancelled, 1=Active |

**Why denormalized fields?** The `distributor_id` and `parent_distributor_id` are copied from the order header for faster stock queries. Stock management queries this table directly without joining to orders_dist.

</div>
</details>

---

### Stock Tables

<details open>
<summary style="font-weight: 600; color: #001e35; cursor: pointer; padding: 8px 0;">stock_mangement - Stock Transaction Log</summary>

<div style="padding: 12px 0;">

<div style="background-color: #eff6ff; border-left: 4px solid #1e40af; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #1e40af;">Purpose:</strong> <span style="color: #334155;">Immutable audit log of every stock movement. Used for tracing and debugging stock discrepancies.</span>
</div>

**Identity Fields**

| Column | Type | Description |
|:-------|:-----|:------------|
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">id</mark> | int PK | Transaction ID |

**Relationship Fields**

| Column | Type | Description |
|:-------|:-----|:------------|
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">distributor_id</mark> | int FK | Affected distributor |
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">item_id</mark> | int FK | Product |
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">pref_id</mark> | int FK | Product variant |

**Transaction Fields**

| Column | Type | Description |
|:-------|:-----|:------------|
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">module</mark> | varchar | Source module: 'Distributor Purchase', 'Distributor Purchase Return' |
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">type</mark> | enum | Transaction type: 'order', 'opening', 'purchase', 'damage', etc. |
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">status</mark> | enum | **'in'** (stock added) or **'out'** (stock removed) |
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">quantity</mark> | int | Movement quantity |
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">balance</mark> | int | Running balance after this transaction |

**Source Reference Fields**

| Column | Type | Description |
|:-------|:-----|:------------|
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">table</mark> | varchar | Source table name (e.g., 'order_contents_dist') |
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">table_id</mark> | int | Source table row ID |

**Audit Fields**

| Column | Type | Description |
|:-------|:-----|:------------|
| created_at | datetime | Transaction timestamp |

<div style="background-color: #fffbeb; border-left: 4px solid #b45309; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #b45309;">Note:</strong> <span style="color: #334155;">The table name is intentionally misspelled as "stock_mangement" (missing 'a'). This is a legacy naming issue. Do not attempt to rename.</span>
</div>

</div>
</details>

<details>
<summary style="font-weight: 600; color: #001e35; cursor: pointer; padding: 8px 0;">stock_mangement_summary - Current Stock Snapshot</summary>

<div style="padding: 12px 0;">

<div style="background-color: #eff6ff; border-left: 4px solid #1e40af; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #1e40af;">Purpose:</strong> <span style="color: #334155;">Maintains current sellable stock per product per distributor. Updated on every stock transaction.</span>
</div>

| Column | Type | Description |
|:-------|:-----|:------------|
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">id</mark> | int PK | Summary ID |
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">distributor_id</mark> | int FK | Distributor |
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">item_id</mark> | int FK | Product |
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">pref_id</mark> | int FK | Product variant |
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">sellable_qty</mark> | int | Current sellable stock |
| damage_qty | int | Damaged/unsellable stock |
| trade_price | double | Current trade price |
| gross_value | double | Calculated: sellable_qty × trade_price |

</div>
</details>

<details>
<summary style="font-weight: 600; color: #001e35; cursor: pointer; padding: 8px 0;">distributor_current_stock - Quick Stock Lookup</summary>

<div style="padding: 12px 0;">

<div style="background-color: #eff6ff; border-left: 4px solid #1e40af; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #1e40af;">Purpose:</strong> <span style="color: #334155;">Simplified current stock view for fast lookups. Does not include variant level detail.</span>
</div>

| Column | Type | Description |
|:-------|:-----|:------------|
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">id</mark> | int PK | Record ID |
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">distributor_id</mark> | int FK | Distributor |
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">item_id</mark> | int FK | Product |
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">quantity</mark> | double | Current stock quantity |
| last_stock_management_id | int FK | Last transaction reference |
| last_updated_on | timestamp | Last update time |

</div>
</details>

---

### Reference Tables

<details>
<summary style="font-weight: 600; color: #001e35; cursor: pointer; padding: 8px 0;">distributor_details - Distributor Master (Relevant Fields)</summary>

<div style="padding: 12px 0;">

<div style="background-color: #eff6ff; border-left: 4px solid #1e40af; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #1e40af;">Purpose:</strong> <span style="color: #334155;">Master table for distributors. Only fields relevant to Primary Sales are shown here.</span>
</div>

| Column | Type | Description |
|:-------|:-----|:------------|
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">id</mark> | int PK | Distributor ID |
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">parent_id</mark> | int | Parent distributor ID (0 = no parent) |
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">distributor_type_id</mark> | int FK | Reference to distributor_types |
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">fulfilment_by</mark> | int | 1=Company fulfills, 2=Sole Handler fulfills |

</div>
</details>

<details>
<summary style="font-weight: 600; color: #001e35; cursor: pointer; padding: 8px 0;">distributor_types - Distributor Categories</summary>

<div style="padding: 12px 0;">

<div style="background-color: #eff6ff; border-left: 4px solid #1e40af; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #1e40af;">Purpose:</strong> <span style="color: #334155;">Defines distributor categories. The distributor_flag field is critical for business logic.</span>
</div>

| Column | Type | Description |
|:-------|:-----|:------------|
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">id</mark> | int PK | Type ID |
| name | varchar | Type name |
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">distributor_flag</mark> | int | **Critical**: 1=Sole, 2=Other, 3=Sole Handler, 4=Sub Distributor |

</div>
</details>

---

### Entity Relationship Diagram

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; padding: 16px; margin: 16px 0; border-radius: 8px; overflow-x: auto; font-family: monospace;">

```
┌─────────────────────────────────────────────────────────────────────────────────┐
│                           PRIMARY SALES ENTITY RELATIONSHIPS                     │
└─────────────────────────────────────────────────────────────────────────────────┘

┌──────────────────────┐          ┌──────────────────────┐
│   distributor_types  │          │  distributor_details │
├──────────────────────┤          ├──────────────────────┤
│ id (PK)              │◄────────┐│ id (PK)              │
│ name                 │         ││ parent_id ───────────┼──┐ (self-reference)
│ distributor_flag     │         ││ distributor_type_id ─┼──┘
└──────────────────────┘         ││ fulfilment_by        │
                                 │└──────────┬───────────┘
                                 │           │
                                 │           │ 1:N
                                 │           ▼
                                 │┌──────────────────────┐
                                 ││     orders_dist      │
                                 │├──────────────────────┤
                                 ││ id (PK)              │
                                 ││ distributor_id (FK) ─┼───────────────────┐
                                 ││ parent_distributor_id│                   │
                                 ││ order_type           │                   │
                                 ││ order_fulfilment_by  │                   │
                                 ││ status               │                   │
                                 ││ parent_order_id ─────┼──┐ (self-ref)     │
                                 ││ child_order_id ──────┼──┘                │
                                 │└──────────┬───────────┘                   │
                                 │           │                               │
                                 │           │ 1:N                           │
                                 │           ▼                               │
                                 │┌──────────────────────┐                   │
                                 ││ order_contents_dist  │                   │
                                 │├──────────────────────┤                   │
                                 ││ id (PK)              │                   │
                                 ││ order_id (FK)        │                   │
                                 ││ item_id (FK)         │                   │
                                 ││ pref_id (FK)         │                   │
                                 ││ distributor_id       │───────────────────┤
                                 ││ parent_distributor_id│                   │
                                 ││ parent_qty_sold      │                   │
                                 ││ executed_qty         │                   │
                                 │└──────────┬───────────┘                   │
                                 │           │                               │
                                 │           │ Referenced by                 │
                                 │           ▼                               │
                                 │┌──────────────────────┐                   │
                                 ││   stock_mangement    │                   │
                                 │├──────────────────────┤                   │
                                 ││ id (PK)              │                   │
                                 ││ distributor_id (FK) ─┼───────────────────┤
                                 ││ item_id (FK)         │                   │
                                 ││ pref_id (FK)         │                   │
                                 ││ status (in/out)      │                   │
                                 ││ quantity             │                   │
                                 ││ balance              │                   │
                                 ││ table                │                   │
                                 ││ table_id             │                   │
                                 │└──────────────────────┘                   │
                                 │                                           │
                                 │┌──────────────────────┐                   │
                                 ││stock_mangement_summary                   │
                                 │├──────────────────────┤                   │
                                 ││ id (PK)              │                   │
                                 ││ distributor_id (FK) ─┼───────────────────┘
                                 ││ item_id (FK)         │
                                 ││ pref_id (FK)         │
                                 ││ sellable_qty         │
                                 │└──────────────────────┘
                                 │
                                 │┌──────────────────────┐
                                 ││distributor_current_stock
                                 │├──────────────────────┤
                                 ││ id (PK)              │
                                 ││ distributor_id (FK)  │
                                 ││ item_id (FK)         │
                                 ││ quantity             │
                                 └└──────────────────────┘
```

</div>

**Key Relationships:**
- `orders_dist.distributor_id` → `distributor_details.id` (which distributor receives the order)
- `orders_dist.parent_distributor_id` → `distributor_details.id` (parent, if exists)
- `orders_dist.parent_order_id` → `orders_dist.id` (self-reference for auto-created orders)
- `orders_dist.child_order_id` → `orders_dist.id` (self-reference for original orders)
- `order_contents_dist.order_id` → `orders_dist.id` (order has many line items)
- `stock_mangement.table_id` → `order_contents_dist.id` (when table = 'order_contents_dist')

---

## API Reference

### All Endpoints Overview

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin: 16px 0;">

| Method | Route | Purpose |
|:-------|:------|:--------|
| <span style="background-color: #047857; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">GET</span> | `/api/distributor/primary-sale/orders` | List orders for distributor |
| <span style="background-color: #047857; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">GET</span> | `/api/distributor/primary-sale/orders/{id}` | Get order details |
| <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">POST</span> | `/api/distributor/primary-sale/orders` | Create new order |
| <span style="background-color: #1e40af; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">PUT</span> | `/api/distributor/primary-sale/orders/{id}` | Update order |
| <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">DELETE</span> | `/api/distributor/primary-sale/orders/{id}` | Cancel order |
| <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">POST</span> | `/api/distributor/primary-sale/orders/{id}/complete` | Complete order |
| <span style="background-color: #047857; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">GET</span> | `/api/distributor/stock` | Get distributor stock |

</div>

---

### Primary CRUD Endpoints

<details open>
<summary style="font-weight: 600; color: #001e35; cursor: pointer; padding: 8px 0;">Create Order</summary>

<div style="padding: 12px 0;">

<div style="background-color: #eff6ff; border-left: 4px solid #1e40af; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #1e40af;">Purpose:</strong> <span style="color: #334155;">Creates a new primary sales order for a distributor. Used by both web admin and distributor mobile app.</span>
</div>

<span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">POST</span> `/api/distributor/primary-sale/orders`

**Parameters**

| Parameter | Type | Required | Description |
|:----------|:-----|:--------:|:------------|
| distributor_id | int | Yes | Receiving distributor ID |
| order_type | int | Yes | 1=Booked Visited, 2=Backend, 3=Return, 4=Booked Unvisited |
| items | array | Yes | Array of line items |
| items[].item_id | int | Yes | Product ID |
| items[].pref_id | int | Yes | Product variant ID |
| items[].quantity | double | Yes | Order quantity |

**Request Example**

```json
{
  "distributor_id": 145,
  "order_type": 2,
  "items": [
    {
      "item_id": 23,
      "pref_id": 45,
      "quantity": 100
    },
    {
      "item_id": 24,
      "pref_id": 48,
      "quantity": 50
    }
  ]
}
```

**Success Response (201 Created)**

```json
{
  "success": true,
  "message": "Order created successfully",
  "data": {
    "order_id": 5678,
    "order_uid": "ORD-2025-005678",
    "distributor_id": 145,
    "distributor_name": "Faisalabad Traders",
    "parent_distributor_id": 89,
    "parent_distributor_name": "Punjab Distribution Network",
    "order_type": 2,
    "order_fulfilment_by": 1,
    "status": "pending",
    "total_amount_after_tax": 125000.00,
    "items": [
      {
        "id": 12345,
        "item_id": 23,
        "item_name": "Zeera Biscuits",
        "pref_id": 45,
        "pref_name": "24 Pack Carton",
        "quantity": 100,
        "unit_price": 850.00,
        "total": 85000.00
      },
      {
        "id": 12346,
        "item_id": 24,
        "item_name": "Chocolate Cookies",
        "pref_id": 48,
        "pref_name": "12 Pack Carton",
        "quantity": 50,
        "unit_price": 800.00,
        "total": 40000.00
      }
    ],
    "created_at": "2025-01-15T10:30:00Z"
  }
}
```

**Error Response (422 Validation Error)**

```json
{
  "success": false,
  "message": "Validation failed",
  "errors": {
    "distributor_id": ["The selected distributor is invalid or inactive."],
    "items.0.quantity": ["Quantity must be greater than 0."]
  }
}
```

**What Happens Behind the Scenes:**

1. System validates distributor exists and is active
2. System looks up distributor type and parent information
3. Sets `parent_distributor_id` from `distributor_details.parent_id`
4. Sets `order_fulfilment_by` from `distributor_details.fulfilment_by`
5. Creates `orders_dist` record with status = 'pending'
6. Creates `order_contents_dist` records for each line item
7. Calculates totals and taxes
8. Returns complete order object

</div>
</details>

<details open>
<summary style="font-weight: 600; color: #001e35; cursor: pointer; padding: 8px 0;">Complete Order</summary>

<div style="padding: 12px 0;">

<div style="background-color: #eff6ff; border-left: 4px solid #1e40af; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #1e40af;">Purpose:</strong> <span style="color: #334155;">Marks an order as completed. Triggers invoice creation, stock updates, ledger entries, and automatic Sole Handler order creation.</span>
</div>

<span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">POST</span> `/api/distributor/primary-sale/orders/{id}/complete`

**Parameters**

| Parameter | Type | Required | Description |
|:----------|:-----|:--------:|:------------|
| id | int | Yes | Order ID (URL parameter) |

**Request Example**

```
POST /api/distributor/primary-sale/orders/5678/complete
```

**Success Response (200 OK)**

```json
{
  "success": true,
  "message": "Order completed successfully",
  "data": {
    "order_id": 5678,
    "status": "completed",
    "completed_at": "2025-01-15T14:45:00Z",
    "invoice_id": 9876,
    "invoice_number": "INV-2025-009876",
    "child_order_id": 5679,
    "stock_updated": true,
    "ledger_updated": true
  }
}
```

**Error Response (400 Bad Request)**

```json
{
  "success": false,
  "message": "Order cannot be completed",
  "errors": {
    "status": ["Order must be in 'executed' status to complete. Current status: processed"]
  }
}
```

**What Happens Behind the Scenes:**

1. Validates order is in 'executed' status
2. Updates order status to 'completed'
3. Sets `completed_at` and `completed_by`
4. Calls `primarySaleInvoiceCreate()` to generate invoice
5. Calls `distributorStockManagementOrder()` to update stock:
   - Receiving distributor: stock IN
   - Parent distributor (if exists): stock OUT
6. Calls `createOrderForSoleHandlerDistributor()` to check if auto order needed:
   - Checks if `parent_distributor_id` is a Sole Handler (flag = 3)
   - If yes and `child_order_id = 0`, creates matching order
   - Updates original order with `child_order_id`
7. Creates ledger entry for the distributor
8. Returns completion confirmation with all related IDs

</div>
</details>

<details>
<summary style="font-weight: 600; color: #001e35; cursor: pointer; padding: 8px 0;">Get Order Details</summary>

<div style="padding: 12px 0;">

<div style="background-color: #eff6ff; border-left: 4px solid #1e40af; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #1e40af;">Purpose:</strong> <span style="color: #334155;">Retrieves complete order details including line items and related order links.</span>
</div>

<span style="background-color: #047857; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">GET</span> `/api/distributor/primary-sale/orders/{id}`

**Success Response (200 OK)**

```json
{
  "success": true,
  "data": {
    "order_id": 5678,
    "order_uid": "ORD-2025-005678",
    "distributor_id": 145,
    "distributor_name": "Faisalabad Traders",
    "distributor_type": "Sub Distributor",
    "distributor_flag": 4,
    "parent_distributor_id": 89,
    "parent_distributor_name": "Punjab Distribution Network",
    "parent_distributor_flag": 3,
    "order_type": 2,
    "order_type_name": "Backend",
    "order_fulfilment_by": 1,
    "order_fulfilment_by_name": "Company",
    "status": "completed",
    "total_amount_after_tax": 125000.00,
    "parent_order_id": 0,
    "child_order_id": 5679,
    "items": [
      {
        "id": 12345,
        "item_id": 23,
        "item_name": "Zeera Biscuits",
        "pref_id": 45,
        "pref_name": "24 Pack Carton",
        "parent_qty_sold": 100,
        "executed_qty": 100,
        "unit_price": 850.00,
        "total": 85000.00,
        "item_status": 1
      }
    ],
    "created_at": "2025-01-15T10:30:00Z",
    "completed_at": "2025-01-15T14:45:00Z"
  }
}
```

</div>
</details>

<details>
<summary style="font-weight: 600; color: #001e35; cursor: pointer; padding: 8px 0;">List Orders</summary>

<div style="padding: 12px 0;">

<div style="background-color: #eff6ff; border-left: 4px solid #1e40af; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #1e40af;">Purpose:</strong> <span style="color: #334155;">Lists orders with filtering and pagination. Distributor API returns only that distributors orders.</span>
</div>

<span style="background-color: #047857; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">GET</span> `/api/distributor/primary-sale/orders`

**Query Parameters**

| Parameter | Type | Default | Description |
|:----------|:-----|:--------|:------------|
| status | string | all | Filter by status |
| order_type | int | all | Filter by order type |
| from_date | date | null | Start date filter |
| to_date | date | null | End date filter |
| page | int | 1 | Page number |
| per_page | int | 20 | Items per page |

**Success Response (200 OK)**

```json
{
  "success": true,
  "data": {
    "orders": [
      {
        "order_id": 5678,
        "order_uid": "ORD-2025-005678",
        "distributor_name": "Faisalabad Traders",
        "order_type": 2,
        "status": "completed",
        "total_amount_after_tax": 125000.00,
        "created_at": "2025-01-15T10:30:00Z"
      }
    ],
    "pagination": {
      "current_page": 1,
      "per_page": 20,
      "total": 156,
      "total_pages": 8
    }
  }
}
```

</div>
</details>

---

### Stock Endpoints

<details>
<summary style="font-weight: 600; color: #001e35; cursor: pointer; padding: 8px 0;">Get Distributor Stock</summary>

<div style="padding: 12px 0;">

<div style="background-color: #eff6ff; border-left: 4px solid #1e40af; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #1e40af;">Purpose:</strong> <span style="color: #334155;">Returns current stock levels for a distributor.</span>
</div>

<span style="background-color: #047857; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">GET</span> `/api/distributor/stock`

**Success Response (200 OK)**

```json
{
  "success": true,
  "data": {
    "distributor_id": 145,
    "distributor_name": "Faisalabad Traders",
    "stock": [
      {
        "item_id": 23,
        "item_name": "Zeera Biscuits",
        "pref_id": 45,
        "pref_name": "24 Pack Carton",
        "sellable_qty": 450,
        "damage_qty": 5,
        "trade_price": 850.00,
        "gross_value": 382500.00,
        "last_updated": "2025-01-15T14:45:00Z"
      }
    ],
    "summary": {
      "total_items": 45,
      "total_sellable_qty": 12500,
      "total_gross_value": 8750000.00
    }
  }
}
```

</div>
</details>

---

## Business Rules and Validations

### Identity Validations

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin: 16px 0;">

| Field | Rule | What Happens on Violation |
|:------|:-----|:--------------------------|
| distributor_id | Must exist in distributor_details | 422 error: "Invalid distributor" |
| distributor_id | Must be active (not soft deleted) | 422 error: "Distributor is inactive" |
| item_id | Must exist in items table | 422 error: "Invalid product" |
| pref_id | Must exist and belong to item_id | 422 error: "Invalid product variant" |
| order_id | Must exist for update/complete operations | 404 error: "Order not found" |

</div>

### Status Validations

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin: 16px 0;">

| Current Status | Allowed Transitions | Blocked Transitions |
|:---------------|:--------------------|:--------------------|
| pending-approval | pending, cancelled | processed, executed, completed |
| pending | processed, cancelled | pending-approval, executed, completed |
| processed | executed, cancelled | pending-approval, pending, completed |
| executed | completed, cancelled | pending-approval, pending, processed |
| completed | (none - final state) | All transitions blocked |
| cancelled | (none - final state) | All transitions blocked |

</div>

### Relationship Validations

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin: 16px 0;">

| Scenario | Validation Rule | Outcome |
|:---------|:----------------|:--------|
| Sub Distributor order | parent_distributor_id must be set | Auto-populated from distributor_details.parent_id |
| Sole Distributor order | parent_distributor_id must be 0 | No parent involvement in stock |
| Order with child_order_id > 0 | Cannot create another child order | createOrderForSoleHandlerDistributor exits early |
| Return order for Sub Distributor | Parent receives stock back | Stock IN for parent, OUT for child |

</div>

### Field Requirements by Order Type

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin: 16px 0;">

| Field | Booked Visited | Backend | Return | Booked Unvisited |
|:------|:--------------:|:-------:|:------:|:----------------:|
| distributor_id | ✓ Required | ✓ Required | ✓ Required | ✓ Required |
| items[] | ✓ Required | ✓ Required | ✓ Required | ✓ Required |
| visit_id | ✓ Required | Not needed | Not needed | Not needed |
| return_reason | Not needed | Not needed | ✓ Required | Not needed |

</div>

### Quantity Validations

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin: 16px 0;">

| Rule | Applies To | Validation |
|:-----|:-----------|:-----------|
| Quantity > 0 | All order types | quantity must be positive |
| executed_qty <= parent_qty_sold | Completion | Cannot deliver more than ordered |
| Return quantity <= current stock | Return orders | **[Inferred]** Cannot return more than available |

</div>

---

## Workflows

### Order Completion Workflow

<div style="background-color: #eff6ff; border-left: 4px solid #1e40af; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #1e40af;">Trigger:</strong> <span style="color: #334155;">completeOrder() method called via API or web admin</span>
</div>

**Preconditions:**
- Order exists and is in 'executed' status
- User has permission to complete orders
- All line items have valid executed_qty

**Step by Step Flow:**

1. **Update Order Status**
   - Set status = 'completed'
   - Set completed_at = current timestamp
   - Set completed_by = authenticated user ID

2. **Create Invoice**
   - Call `primarySaleInvoiceCreate($order_id, $distributor_id, $orderData)`
   - Generate invoice number
   - Create invoice record
   - Create ledger entry (debit for normal order, credit for return)

3. **Update Stock**
   - Call `distributorStockManagementOrder($order_id, 0, $distributor_id)`
   - For each line item in order_contents_dist:
     - If regular order (order_type != 3):
       - Receiving distributor: INSERT stock_mangement with status='in'
       - Parent distributor (if exists): INSERT stock_mangement with status='out'
     - If return order (order_type = 3):
       - Parent distributor: INSERT stock_mangement with status='in'
       - Returning distributor: INSERT stock_mangement with status='out'
   - Update stock_mangement_summary for all affected distributors
   - Update distributor_current_stock for all affected distributors

4. **Create Automatic Sole Handler Order (if applicable)**
   - Call `createOrderForSoleHandlerDistributor($order_id)`
   - Check conditions (see below)
   - If triggered, create child order and link

<div style="background-color: #ecfdf5; border: 1px solid #6ee7b7; padding: 16px; margin: 16px 0; border-radius: 8px; overflow-x: auto; font-family: monospace;">

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                        ORDER COMPLETION FLOW                                 │
└─────────────────────────────────────────────────────────────────────────────┘

    completeOrder($order_id)
              │
              ▼
    ┌─────────────────────┐
    │ Validate order is   │
    │ in 'executed' status│
    └──────────┬──────────┘
               │
               ▼
    ┌─────────────────────┐
    │ Update orders_dist  │
    │ status='completed'  │
    │ completed_at = now  │
    └──────────┬──────────┘
               │
    ┌──────────┴──────────┬────────────────────────┐
    │                     │                        │
    ▼                     ▼                        ▼
┌─────────────┐  ┌─────────────────┐  ┌────────────────────────┐
│ Invoice     │  │ Stock Mgmt      │  │ Sole Handler Check     │
│ Creation    │  │                 │  │                        │
│             │  │ For each item:  │  │ IF parent is Sole H    │
│ • Generate  │  │ • Receiving:    │  │ AND child_order_id = 0 │
│   invoice # │  │   status='in'   │  │ THEN create child order│
│ • Ledger    │  │ • Parent:       │  │                        │
│   entry     │  │   status='out'  │  │ Link orders via        │
│             │  │                 │  │ parent_order_id and    │
│             │  │ Update summary  │  │ child_order_id         │
└─────────────┘  └─────────────────┘  └────────────────────────┘
```

</div>

---

### Automatic Sole Handler Order Creation

<div style="background-color: #eff6ff; border-left: 4px solid #1e40af; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #1e40af;">Trigger:</strong> <span style="color: #334155;">createOrderForSoleHandlerDistributor() called at end of order completion</span>
</div>

**Trigger Conditions (ALL must be true):**

1. Order `child_order_id = 0` (no child order exists)
2. Order `parent_distributor_id > 0` (has a parent)
3. Parent distributor has `distributor_flag = 3` (is Sole Handler)

**Step by Step Flow:**

1. **Check Child Order Exists**
   ```sql
   SELECT COUNT(*) FROM orders_dist WHERE parent_order_id = $order_id
   ```
   - If count > 0: EXIT (already created)

2. **Get Original Order**
   ```sql
   SELECT * FROM orders_dist WHERE id = $order_id
   ```
   - If `parent_distributor_id = 0`: EXIT (no parent)

3. **Verify Parent is Sole Handler**
   ```sql
   SELECT dd.*, dt.distributor_flag
   FROM distributor_details dd
   JOIN distributor_types dt ON dt.id = dd.distributor_type_id
   WHERE dd.id = $parent_distributor_id
   AND dt.distributor_flag = '3'
   ```
   - If no result: EXIT (parent is not Sole Handler)

4. **Create New Order for Sole Handler**
   - Copy order data
   - Set `distributor_id` = Sole Handler ID
   - Set `parent_distributor_id` = Sole Handlers parent_id (if any)
   - Set `parent_order_id` = Original order ID
   - INSERT into orders_dist

5. **Copy Order Contents**
   ```sql
   INSERT INTO order_contents_dist (order_id, item_id, pref_id, ...)
   SELECT $new_order_id, item_id, pref_id, ...
   FROM order_contents_dist
   WHERE order_id = $original_order_id
   ```
   - Update `distributor_id` to Sole Handler ID

6. **Link Orders**
   ```sql
   UPDATE orders_dist
   SET child_order_id = $new_order_id
   WHERE id = $original_order_id
   ```

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; padding: 16px; margin: 16px 0; border-radius: 8px; overflow-x: auto; font-family: monospace;">

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                    AUTOMATIC SOLE HANDLER ORDER CREATION                     │
└─────────────────────────────────────────────────────────────────────────────┘

    createOrderForSoleHandlerDistributor($order_id)
              │
              ▼
    ┌─────────────────────────────────┐
    │ Does child order already exist? │
    │ SELECT COUNT(*) FROM orders_dist│
    │ WHERE parent_order_id = $order_id
    └──────────────┬──────────────────┘
                   │
           ┌───────┴───────┐
           │               │
        count > 0       count = 0
           │               │
           ▼               ▼
    ┌─────────────┐  ┌─────────────────────┐
    │    EXIT     │  │ Get original order  │
    │ (already    │  │ parent_distributor_id
    │  created)   │  └──────────┬──────────┘
    └─────────────┘             │
                        ┌───────┴───────┐
                        │               │
                     = 0            > 0
                        │               │
                        ▼               ▼
                 ┌─────────────┐  ┌─────────────────────┐
                 │    EXIT     │  │ Check if parent is  │
                 │ (no parent) │  │ Sole Handler (flag=3)│
                 └─────────────┘  └──────────┬──────────┘
                                             │
                                     ┌───────┴───────┐
                                     │               │
                                  Not Sole H      Is Sole H
                                     │               │
                                     ▼               ▼
                              ┌─────────────┐  ┌─────────────────────┐
                              │    EXIT     │  │ Create new order    │
                              │ (not Sole H)│  │ for Sole Handler    │
                              └─────────────┘  └──────────┬──────────┘
                                                         │
                                                         ▼
                                               ┌─────────────────────┐
                                               │ Copy order_contents │
                                               │ Update distributor  │
                                               │ references          │
                                               └──────────┬──────────┘
                                                         │
                                                         ▼
                                               ┌─────────────────────┐
                                               │ Link orders:        │
                                               │ original.child_order_id
                                               │   = new order ID    │
                                               └─────────────────────┘
```

</div>

**Order Linking Result:**

| Field | Original Order | Auto Created Order |
|:------|:---------------|:-------------------|
| parent_order_id | 0 | Original orders ID |
| child_order_id | Auto created orders ID | 0 |
| parent_order_uid | NULL | employee_id-distributor_id-order_id |

---

### Stock Management Flow

<div style="background-color: #eff6ff; border-left: 4px solid #1e40af; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #1e40af;">Key Method:</strong> <span style="color: #334155;">distributorStockManagementOrder() in PrimarySaleOrderTrait.php</span>
</div>

**For Regular Orders (order_type != 3):**

<div style="background-color: #ecfdf5; border: 1px solid #6ee7b7; padding: 16px; margin: 16px 0; border-radius: 8px; overflow-x: auto; font-family: monospace;">

```
distributorStockManagementOrder($order_id)
│
├── Get order details
│
├── FOR EACH item in order_contents_dist:
│   │
│   ├── Receiving Distributor (order.distributor_id)
│   │   └── updateDistStock($distributor_id, "in", $order_id)
│   │       │
│   │       ├── INSERT INTO stock_mangement:
│   │       │   • status = 'in'
│   │       │   • module = 'Distributor Purchase'
│   │       │   • type = 'Order'
│   │       │   • quantity = executed_qty
│   │       │   • balance = previous_balance + quantity
│   │       │
│   │       ├── UPDATE stock_mangement_summary:
│   │       │   • sellable_qty = new_balance
│   │       │   • gross_value = sellable_qty * trade_price
│   │       │
│   │       └── UPDATE distributor_current_stock:
│   │           • quantity = new_balance
│   │           • last_stock_management_id = new transaction ID
│   │
│   └── Sending Distributor (order.parent_distributor_id) IF > 0
│       └── updateDistStock($parent_distributor_id, "out", $order_id)
│           │
│           ├── INSERT INTO stock_mangement:
│           │   • status = 'out'
│           │   • module = 'Distributor Purchase'
│           │   • quantity = executed_qty
│           │   • balance = previous_balance - quantity
│           │
│           ├── UPDATE stock_mangement_summary:
│           │   • sellable_qty = new_balance
│           │
│           └── UPDATE distributor_current_stock:
│               • quantity = new_balance
```

</div>

**For Return Orders (order_type = 3):**

<div style="background-color: #fef2f2; border: 1px solid #fca5a5; padding: 16px; margin: 16px 0; border-radius: 8px; overflow-x: auto; font-family: monospace;">

```
distributorStockManagementOrder($order_id) [order_type = 3]
│
├── Get order details (order_type = 3)
│
├── FOR EACH item in order_contents_dist:
│   │
│   ├── Parent Distributor (order.parent_distributor_id) IF > 0
│   │   └── updateDistStock($parent_distributor_id, "in", $order_id)
│   │       │
│   │       └── status = 'in' (RECEIVES the returns)
│   │           module = 'Distributor Purchase Return'
│   │           balance INCREASES
│   │
│   └── Returning Distributor (order.distributor_id)
│       └── updateDistStock($distributor_id, "out", $order_id)
│           │
│           └── status = 'out' (SENDS the returns back)
│               module = 'Distributor Purchase Return'
│               balance DECREASES
```

</div>

---

## Cascading Updates

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin: 16px 0;">

| Trigger Action | Affected Tables | What Changes |
|:---------------|:----------------|:-------------|
| Order completed | stock_mangement | New transaction records created |
| Order completed | stock_mangement_summary | sellable_qty updated |
| Order completed | distributor_current_stock | quantity updated |
| Order completed | invoices (separate table) | Invoice created |
| Order completed | ledger (separate table) | Ledger entry created |
| Order completed (Sub Dist + Sole Handler parent) | orders_dist | Child order created |
| Order completed (Sub Dist + Sole Handler parent) | order_contents_dist | Child order items created |
| Order cancelled | orders_dist | status = 'cancelled' only |
| Order cancelled | (no stock tables) | No stock impact if cancelled before completion |

</div>

---

## Code Structure

<div style="background-color: #001e35; color: #94a3b8; padding: 16px; margin: 16px 0; border-radius: 8px; font-family: 'JetBrains Mono', Monaco, monospace; font-size: 13px; overflow-x: auto;">

```
app/
├── Http/
│   ├── Controllers/
│   │   ├── OrderManagement.php
│   │   │   └── completeOrder()           # Line 2262 - Main completion handler
│   │   │
│   │   └── DistributorApi/
│   │       └── PrimarySale/
│   │           └── PrimarySaleOrderController.php
│   │               └── Distributor mobile app endpoints
│   │
│   └── Traits/
│       └── Distributor/
│           ├── PrimarySaleOrderTrait.php
│           │   ├── distributorStockManagementOrder()    # Line 87
│           │   ├── updateDistStock()                    # Line 127
│           │   ├── createOrderForSoleHandlerDistributor() # Line 424
│           │   └── updateDistributorCurrentStockAndStockSummary() # Line 519
│           │
│           └── PrimarySaleInvoiceAndLedgerTrait.php
│               └── primarySaleInvoiceCreate()           # Line 14
│
└── Console/
    └── Commands/
        ├── CreateSoleHorders.php      # Batch create missing Sole Handler orders
        └── checkSoleHorders.php       # Verify Sole Handler order integrity
```

</div>

<div style="background-color: #fffbeb; border-left: 4px solid #b45309; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #b45309;">[Senior Developer Only]:</strong> <span style="color: #334155;">The console commands are used for data correction and integrity checks. Do not run in production without understanding the full impact.</span>
</div>

### Key Methods Reference

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin: 16px 0;">

| Method | Location | Purpose |
|:-------|:---------|:--------|
| `completeOrder()` | OrderManagement.php:2262 | Main entry point for order completion |
| `createOrderForSoleHandlerDistributor()` | PrimarySaleOrderTrait.php:424 | Auto create Sole Handler order |
| `distributorStockManagementOrder()` | PrimarySaleOrderTrait.php:87 | Main stock update orchestrator |
| `updateDistStock()` | PrimarySaleOrderTrait.php:127 | Update individual distributor stock |
| `updateDistributorCurrentStockAndStockSummary()` | PrimarySaleOrderTrait.php:519 | Sync summary tables |
| `primarySaleInvoiceCreate()` | PrimarySaleInvoiceAndLedgerTrait.php:14 | Create invoice and ledger |

</div>

---

## Dependencies

### External Packages

<div style="display: flex; flex-wrap: wrap; gap: 8px; margin: 16px 0;">
<span style="background-color: #eff6ff; color: #1e40af; padding: 4px 12px; border-radius: 16px; font-size: 12px; font-weight: 500;">Laravel Framework</span>
<span style="background-color: #ecfdf5; color: #047857; padding: 4px 12px; border-radius: 16px; font-size: 12px; font-weight: 500;">Carbon (Date handling)</span>
<span style="background-color: #fffbeb; color: #b45309; padding: 4px 12px; border-radius: 16px; font-size: 12px; font-weight: 500;">Laravel Sanctum (API auth)</span>
</div>

### Internal Module Dependencies

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin: 16px 0;">

| Depends On | Why |
|:-----------|:----|
| Distributor Management | Orders reference distributors, types, and hierarchy |
| Product Management | Order items reference products and variants |
| Employee Management | Authentication and authorization |
| Finance Module | Invoice and ledger creation |

</div>

### What Depends on This Module

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin: 16px 0;">

| Module | Dependency |
|:-------|:-----------|
| Reports | Primary sales reports pull from orders_dist |
| Dashboard | KPIs calculated from primary sales data |
| Secondary Sales | Stock availability depends on primary sales |
| Finance | Payment reconciliation against primary sales invoices |

</div>

---

<div style="text-align: center; color: #64748b; font-size: 11px; margin-top: 40px; padding-top: 20px; border-top: 1px solid #e2e8f0;">
<strong style="color: #001e35;">Allomate Solutions</strong> | Primary Sales Order Cycle | Technical Reference<br>
<span style="color: #94a3b8;">Last Updated: January 2025</span>
</div>
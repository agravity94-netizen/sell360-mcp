# Distributor Portal: Technical Reference

<div style="background-color: #ecfdf5; border-left: 4px solid #047857; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #001e35;">Document Type:</strong> Technical Documentation | <strong style="color: #001e35;">Module:</strong> Distributor Portal | <strong style="color: #001e35;">Audience:</strong> Developers, QA
</div>

<div style="background-color: #fffbeb; border-left: 4px solid #b45309; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #b45309;">Prerequisites:</strong> <span style="color: #334155;">Read the Business Overview first to understand the order to cash workflow and business context.</span>
</div>

---

## How to Use This Document

This is a reference document. You do not need to read it from start to finish or memorize everything.

**For Developers:**
- Jump to the API section relevant to your current task
- Use the Quick Reference Cards for common lookups
- Check Validation Rules before implementing form logic
- Review Workflows when building multi-step features

**For QA Engineers:**
- Use Database Schema to understand data relationships
- Reference API examples to verify expected responses
- Check Business Rules for test case design
- Review Workflows for end-to-end testing

**Finding What You Need:**
- Authentication issues → Section 5.1
- Order APIs → Section 5.6
- Dispatch/Execution → Sections 5.7, 5.8, 5.9
- Discounts and Schemes → Section 5.10
- Credit and Balance → Section 5.12

---

## Quick Reference Cards

<div style="background-color: #eff6ff; border: 2px solid #1e40af; border-radius: 8px; padding: 20px; margin: 24px 0;">

### API Essentials

| Item | Value |
|:-----|:------|
| Base URL | `/api/distributor/` |
| Auth Type | Bearer Token (JWT) |
| Auth Header | `Authorization: Bearer {token}` |
| Content Type | `application/json` |
| Success Code | `200` |
| Auth Failure | `202` |
| Validation Error | `400` or `422` |
| Not Found | `404` |
| Server Error | `500` |

</div>

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin: 16px 0;">

### Order Status Codes

| Code | Status | Can Transition To |
|:----:|:-------|:------------------|
| 1 | Pending | Processed (2), Cancelled (4) |
| 2 | Processed | Dispatched, Cancelled (4) |
| 3 | Completed | - (Final State) |
| 4 | Cancelled | - (Final State) |
| 5 | Credit Sale | Completed (3) via Recovery |

</div>

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin: 16px 0;">

### Order Types

| Type | Description | Initial Status |
|:-----|:------------|:---------------|
| `counter` | Counter/Walk-in sale | Completed (3) |
| `dispatch` | Update during dispatch | Processed (2) |
| `execution` | Update during execution | Depends on payment |
| `spot` | Spot sale on route | Completed (3) |

</div>

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin: 16px 0;">

### Common Flags

| Entity | Flag | Values |
|:-------|:-----|:-------|
| Distributor | `distributor_type_flag` | 1 = Sole Distributor, 2 = Sub Distributor |
| Distributor | `filer_status` | 1 = Filer, 0 = Non-Filer |
| Distributor | `status` | 1 = Active, 0 = Inactive |
| Distributor | `is_approved` | 1 = Approved, 0 = Pending |
| Employee | `employee_designation_flag` | 5 = Order Booker, 6 = Merchandiser |
| Salesman | `status` | 1 = Active, 0 = Inactive |
| Product | `is_active` | 1 = Active, 0 = Inactive |
| Product | `is_tax` | 1 = Taxable, 0 = Tax Exempt |
| Scheme | `status` | 1 = Active, 0 = Inactive |

</div>

---

## Database Schema

### Overview

<div style="background-color: #eff6ff; border-left: 4px solid #1e40af; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #1e40af;">Why This Matters:</strong> <span style="color: #334155;">Understanding the database structure helps you know where data comes from, what relationships exist, and what constraints apply.</span>
</div>

| Table Group | Tables | Purpose |
|:------------|:-------|:--------|
| Core | `distributor_details`, `sales_man`, `distributor_login_logs` | Distributor and salesman master data |
| Orders | `orders`, `order_contents`, `order_payment` | Order transactions and line items |
| Dispatch | `load_sheets`, `stock_allocation` | Load sheets and stock allocation |
| Execution | `dsrs`, `loadsheet_recovery` | Daily sale reports and recoveries |
| Inventory | `inventory_items`, `inventory_preferences`, `stock_mangement_summary` | Products and stock |
| Catalogue | `catalogues`, `catalogues_items`, `catalogue_assignment` | Product catalogues and pricing |
| Discounts | `schemes`, `scheme_items`, `scheme_assignment`, `discount_slabs`, `discount_slab_details` | Trade schemes and discounts |
| Financial | `retailer_invoice_summary`, `retailer_invoice_summary_details`, `distributor_ledger_summary` | Balance tracking |
| Geographic | `route`, `route_assignments`, `route_retailers` | Routes and assignments |
| Employee | `employees_info`, `distributor_employee_assignment` | Employee data |
| Retailer | `retailers_details`, `segments`, `retailer_types` | Retailer master data |

---

### Core Tables

<details open>
<summary style="font-weight: 600; color: #001e35; cursor: pointer; padding: 8px 0;">distributor_details</summary>

<div style="padding: 12px 0;">

<div style="background-color: #eff6ff; border-left: 4px solid #1e40af; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #1e40af;">Purpose:</strong> <span style="color: #334155;">Master table for all distributors. Contains credentials, location, tax info, and approval status.</span>
</div>

**Identity Fields**

| Column | Type | Description |
|:-------|:-----|:------------|
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">id</mark> | INT (PK) | Unique distributor identifier |
| distributor_code | VARCHAR | Business code (e.g., DIST001) |
| distributor_name | VARCHAR | Business name |
| distributor_username | VARCHAR | Login username |
| distributor_password | VARCHAR | Hashed password |

**Classification Fields**

| Column | Type | Description |
|:-------|:-----|:------------|
| distributor_type_id | INT (FK) | Reference to distributor types |
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">distributor_type_flag</mark> | TINYINT | 1 = Sole Distributor, 2 = Sub Distributor |

**Geographic Fields**

| Column | Type | Description |
|:-------|:-----|:------------|
| region_id | INT (FK) | Assigned region |
| distributor_area_id | INT (FK) | Assigned area |
| territory_id | INT (FK) | Assigned territory |
| distributor_city | INT (FK) | City reference |
| distributor_address | TEXT | Physical address |
| distributor_lats | VARCHAR | Latitude coordinate |
| distributor_longs | VARCHAR | Longitude coordinate |

**Contact Fields**

| Column | Type | Description |
|:-------|:-----|:------------|
| distributor_phone | VARCHAR | Primary phone |
| distributor_email | VARCHAR | Email address |

**Tax & Compliance Fields**

| Column | Type | Description |
|:-------|:-----|:------------|
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">filer_status</mark> | TINYINT | 1 = Tax Filer, 0 = Non-Filer |
| ntn | VARCHAR | National Tax Number |
| strn | VARCHAR | Sales Tax Registration Number |

**Status Fields**

| Column | Type | Description |
|:-------|:-----|:------------|
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">is_approved</mark> | TINYINT | 1 = Approved, 0 = Pending Approval |
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">status</mark> | TINYINT | 1 = Active, 0 = Inactive |

**Audit Fields**

| Column | Type | Description |
|:-------|:-----|:------------|
| created_at | TIMESTAMP | Record creation time |
| updated_at | TIMESTAMP | Last update time |

</div>
</details>

<details>
<summary style="font-weight: 600; color: #001e35; cursor: pointer; padding: 8px 0;">sales_man</summary>

<div style="padding: 12px 0;">

<div style="background-color: #eff6ff; border-left: 4px solid #1e40af; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #1e40af;">Purpose:</strong> <span style="color: #334155;">Salesmen employed by the distributor for physical delivery of goods.</span>
</div>

| Column | Type | Description |
|:-------|:-----|:------------|
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">id</mark> | INT (PK) | Unique salesman identifier |
| name | VARCHAR | Full name |
| phone | VARCHAR | Contact number |
| cnic | VARCHAR | CNIC number (format: 12345-1234567-1) |
| address | TEXT | Residential address |
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">segments_id</mark> | JSON | Array of segment IDs salesman can handle |
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">distributor_id</mark> | INT (FK) | Parent distributor |
| status | TINYINT | 1 = Active, 0 = Inactive |
| created_at | TIMESTAMP | Record creation time |

</div>
</details>

<details>
<summary style="font-weight: 600; color: #001e35; cursor: pointer; padding: 8px 0;">distributor_login_logs</summary>

<div style="padding: 12px 0;">

<div style="background-color: #eff6ff; border-left: 4px solid #1e40af; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #1e40af;">Purpose:</strong> <span style="color: #334155;">Audit trail for all login attempts, successful or failed.</span>
</div>

| Column | Type | Description |
|:-------|:-----|:------------|
| id | INT (PK) | Log entry ID |
| distributor_username | VARCHAR | Attempted username |
| distributor_id | INT | Distributor ID (if found) |
| ip_address | VARCHAR | Client IP address |
| browser | VARCHAR | Browser name |
| version | VARCHAR | Browser version |
| platform | VARCHAR | Operating system |
| userAgent | TEXT | Full user agent string |
| status | VARCHAR | success / failed |
| message | TEXT | Result message |
| created_at | TIMESTAMP | Login attempt time |

</div>
</details>

---

### Order Tables

<details open>
<summary style="font-weight: 600; color: #001e35; cursor: pointer; padding: 8px 0;">orders</summary>

<div style="padding: 12px 0;">

<div style="background-color: #eff6ff; border-left: 4px solid #1e40af; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #1e40af;">Purpose:</strong> <span style="color: #334155;">Main order header table. Contains order metadata, status, and relationships to retailers, employees, and distributors.</span>
</div>

**Identity Fields**

| Column | Type | Description |
|:-------|:-----|:------------|
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">id</mark> | INT (PK) | Unique order identifier |
| invoice_number | VARCHAR | Generated invoice number (e.g., INV-2024-001234) |
| order_type | VARCHAR | null, hold |

**Relationship Fields**

| Column | Type | Description |
|:-------|:-----|:------------|
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">distributor_id</mark> | INT (FK) | Distributor handling the order |
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">retailer_id</mark> | INT (FK) | Retailer placing the order |
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">employee_id</mark> | INT (FK) | Order Booker who took the order |
| route_id | INT (FK) | Route on which order was taken |
| assigned_route_id | INT (FK) | Route used for delivery |
| segment_id | INT (FK) | Retailer segment |
| channel_id | INT (FK) | Retailer channel/type |

**Assignment Fields**

| Column | Type | Description |
|:-------|:-----|:------------|
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">assignment_id</mark> | VARCHAR | Batch assignment identifier |
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">sales_man_id</mark> | INT (FK) | Assigned salesman |
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">load_id</mark> | INT (FK) | Load sheet reference |

**Financial Fields**

| Column | Type | Description |
|:-------|:-----|:------------|
| order_total | DECIMAL | Order value before tax |
| total_tax_amount | DECIMAL | Total tax amount |
| total_amount_after_tax | DECIMAL | Final order value |
| invoice_pending_amount | DECIMAL | Unpaid amount (for credit sales) |

**Status Fields**

| Column | Type | Description |
|:-------|:-----|:------------|
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">status</mark> | VARCHAR | Pending, Processed, Completed, Cancelled, CreditSale |
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">status_code</mark> | TINYINT | 1, 2, 3, 4, 5 |
| counter_sale | TINYINT | 1 = Counter sale, 0 = Regular |

**Timestamp Fields**

| Column | Type | Description |
|:-------|:-----|:------------|
| created_at | TIMESTAMP | Order creation time |
| processed_at | TIMESTAMP | When salesman was assigned |
| processed_by | INT | Distributor ID who processed |
| dispatched_at | TIMESTAMP | When dispatched |
| dispatched_by | INT | Distributor ID who dispatched |
| completed_at | TIMESTAMP | When completed |
| cancelled_at | TIMESTAMP | When cancelled |
| cancelled_by | INT | Who cancelled |

</div>
</details>

<details>
<summary style="font-weight: 600; color: #001e35; cursor: pointer; padding: 8px 0;">order_contents</summary>

<div style="padding: 12px 0;">

<div style="background-color: #eff6ff; border-left: 4px solid #1e40af; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #1e40af;">Purpose:</strong> <span style="color: #334155;">Order line items. Each row represents one product in an order with quantities, prices, and discounts.</span>
</div>

**Identity Fields**

| Column | Type | Description |
|:-------|:-----|:------------|
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">id</mark> | INT (PK) | Line item ID |
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">order_id</mark> | INT (FK) | Parent order |

**Product Fields**

| Column | Type | Description |
|:-------|:-----|:------------|
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">item_id</mark> | INT (FK) | Product ID |
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">pref_id</mark> | INT (FK) | Product preference (variant) ID |
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">unit_id</mark> | INT (FK) | Unit of measurement |

**Quantity Fields**

| Column | Type | Description |
|:-------|:-----|:------------|
| quantity | INT | Final quantity |
| item_quantity_booker | INT | Quantity booked by OB |
| dispatch_qty | INT | Quantity dispatched |
| executed_qty | INT | Quantity actually delivered |
| parent_qty | INT | Carton quantity |
| child_qty | INT | Piece quantity |

**Scheme Fields**

| Column | Type | Description |
|:-------|:-----|:------------|
| scheme_id | INT (FK) | Applied scheme |
| scheme_type | VARCHAR | Type of scheme |
| scheme_quantity_free | INT | Free quantity from scheme |
| scheme_discount | DECIMAL | Discount from scheme |
| foc_parent_qty | INT | Free cartons |
| foc_child_qty | INT | Free pieces |

**Discount Fields**

| Column | Type | Description |
|:-------|:-----|:------------|
| slab_id | INT (FK) | Applied slab discount |
| merchant_discount_pkr | DECIMAL | Slab discount amount |
| special_discount | DECIMAL | Additional special discount |

**Price Fields**

| Column | Type | Description |
|:-------|:-----|:------------|
| original_price | DECIMAL | Unit trade price |
| final_price | DECIMAL | Total line amount after discounts |
| total_amount_after_tax | DECIMAL | Final amount with tax |

**Tax Fields**

| Column | Type | Description |
|:-------|:-----|:------------|
| tax_in_percentage | DECIMAL | Tax rate |
| tax_in_value | DECIMAL | Tax amount |

</div>
</details>

<details>
<summary style="font-weight: 600; color: #001e35; cursor: pointer; padding: 8px 0;">order_payment</summary>

<div style="padding: 12px 0;">

<div style="background-color: #eff6ff; border-left: 4px solid #1e40af; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #1e40af;">Purpose:</strong> <span style="color: #334155;">Payment records for orders. Multiple payments possible per order (partial payments, recoveries).</span>
</div>

| Column | Type | Description |
|:-------|:-----|:------------|
| id | INT (PK) | Payment record ID |
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">order_id</mark> | INT (FK) | Related order |
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">retailer_id</mark> | INT (FK) | Paying retailer |
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">distributor_id</mark> | INT (FK) | Receiving distributor |
| amount_received | DECIMAL | Amount paid |
| payment_mode | VARCHAR | Cash, Credit, Bank Transfer |
| payment_detail | TEXT | Additional details |
| created_at | TIMESTAMP | Payment time |

</div>
</details>

---

### Dispatch & Execution Tables

<details open>
<summary style="font-weight: 600; color: #001e35; cursor: pointer; padding: 8px 0;">load_sheets</summary>

<div style="padding: 12px 0;">

<div style="background-color: #eff6ff; border-left: 4px solid #1e40af; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #1e40af;">Purpose:</strong> <span style="color: #334155;">Load sheet header. Created when dispatch is confirmed, links assignment to physical goods loaded.</span>
</div>

| Column | Type | Description |
|:-------|:-----|:------------|
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">id</mark> | INT (PK) | Load sheet ID |
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">assignment_id</mark> | VARCHAR | Related assignment |
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">distributor_id</mark> | INT (FK) | Distributor |
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">salesman_id</mark> | INT (FK) | Assigned salesman |
| processed_date | DATE | Date of processing |
| total_orders | INT | Number of orders |
| total_net_sale | DECIMAL | Total value |
| order_ids | JSON | Array of order IDs |
| status | VARCHAR | created, dispatched, completed |
| created_at | TIMESTAMP | Creation time |

</div>
</details>

<details>
<summary style="font-weight: 600; color: #001e35; cursor: pointer; padding: 8px 0;">stock_allocation</summary>

<div style="padding: 12px 0;">

<div style="background-color: #eff6ff; border-left: 4px solid #1e40af; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #1e40af;">Purpose:</strong> <span style="color: #334155;">Tracks stock allocated to each assignment. Created when orders are assigned to salesman.</span>
</div>

| Column | Type | Description |
|:-------|:-----|:------------|
| id | INT (PK) | Allocation record ID |
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">assignment_id</mark> | VARCHAR | Related assignment |
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">distributor_id</mark> | INT (FK) | Distributor |
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">item_id</mark> | INT (FK) | Product |
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">unit_id</mark> | INT (FK) | Unit |
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">pref_id</mark> | INT (FK) | Product preference |
| unit_weight | DECIMAL | Weight per unit |
| booked_qty | INT | Quantity from orders |
| extra_issue | INT | Additional stock for spot sales |
| allocated_qty | INT | Final allocated quantity |
| ttl_allocated_qty | INT | Total including extra |
| total_weight | DECIMAL | Total weight |
| status | VARCHAR | Allocation status |

</div>
</details>

<details>
<summary style="font-weight: 600; color: #001e35; cursor: pointer; padding: 8px 0;">dsrs (Daily Sale Reports)</summary>

<div style="padding: 12px 0;">

<div style="background-color: #eff6ff; border-left: 4px solid #1e40af; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #1e40af;">Purpose:</strong> <span style="color: #334155;">Daily summary of salesman performance. Created when execution is completed.</span>
</div>

| Column | Type | Description |
|:-------|:-----|:------------|
| id | INT (PK) | DSR ID |
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">load_id</mark> | INT (FK) | Related load sheet |
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">salesman_id</mark> | INT (FK) | Salesman |
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">distributor_id</mark> | INT (FK) | Distributor |
| date | DATE | Report date |
| total_sale | DECIMAL | Total sales value |
| total_recovery | DECIMAL | Cash collected |
| credit_sale | DECIMAL | Credit given |
| expense | DECIMAL | Expenses |
| net_cash | DECIMAL | Net cash to deposit |
| status | VARCHAR | Report status |
| created_at | TIMESTAMP | Creation time |

</div>
</details>

<details>
<summary style="font-weight: 600; color: #001e35; cursor: pointer; padding: 8px 0;">loadsheet_recovery</summary>

<div style="padding: 12px 0;">

<div style="background-color: #eff6ff; border-left: 4px solid #1e40af; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #1e40af;">Purpose:</strong> <span style="color: #334155;">Tracks recovery of old credit invoices during execution.</span>
</div>

| Column | Type | Description |
|:-------|:-----|:------------|
| id | INT (PK) | Recovery record ID |
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">assignment_id</mark> | VARCHAR | Current assignment |
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">invoice_number</mark> | VARCHAR | Old invoice being recovered |
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">retailer_id</mark> | INT (FK) | Retailer |
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">distributor_id</mark> | INT (FK) | Distributor |
| parent_order_id | INT (FK) | Original order ID |
| invoice_balance | DECIMAL | Original pending amount |
| added_amount | DECIMAL | Amount added to current |
| invoice_discount | DECIMAL | Discount given |
| recoverd_amount | DECIMAL | Amount recovered |
| created_at | TIMESTAMP | Record time |

</div>
</details>

---

### Inventory Tables

<details>
<summary style="font-weight: 600; color: #001e35; cursor: pointer; padding: 8px 0;">inventory_items</summary>

<div style="padding: 12px 0;">

<div style="background-color: #eff6ff; border-left: 4px solid #1e40af; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #1e40af;">Purpose:</strong> <span style="color: #334155;">Product master table. Contains all products in the system.</span>
</div>

| Column | Type | Description |
|:-------|:-----|:------------|
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">item_id</mark> | INT (PK) | Product ID |
| item_name | VARCHAR | Product name |
| item_sku | VARCHAR | Stock Keeping Unit code |
| thumbnail | VARCHAR | Image path |
| item_main_description | TEXT | Product description |
| item_brand | INT (FK) | Brand reference |
| main_cat | INT (FK) | Main category |
| sub_cat | INT (FK) | Sub category |
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">is_active</mark> | TINYINT | 1 = Active |
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">is_tax</mark> | TINYINT | 1 = Taxable |
| tax_class_id | INT (FK) | Tax class reference |

</div>
</details>

<details>
<summary style="font-weight: 600; color: #001e35; cursor: pointer; padding: 8px 0;">inventory_preferences</summary>

<div style="padding: 12px 0;">

<div style="background-color: #eff6ff; border-left: 4px solid #1e40af; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #1e40af;">Purpose:</strong> <span style="color: #334155;">Product variants. Links products to their packaging units (carton, piece, etc.).</span>
</div>

| Column | Type | Description |
|:-------|:-----|:------------|
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">pref_id</mark> | INT (PK) | Preference ID |
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">item_id</mark> | INT (FK) | Product reference |
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">unit_id</mark> | INT (FK) | Unit reference |

</div>
</details>

<details>
<summary style="font-weight: 600; color: #001e35; cursor: pointer; padding: 8px 0;">stock_mangement_summary</summary>

<div style="padding: 12px 0;">

<div style="background-color: #eff6ff; border-left: 4px solid #1e40af; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #1e40af;">Purpose:</strong> <span style="color: #334155;">Current stock levels per distributor per product.</span>
</div>

| Column | Type | Description |
|:-------|:-----|:------------|
| id | INT (PK) | Record ID |
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">distributor_id</mark> | INT (FK) | Distributor |
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">item_id</mark> | INT (FK) | Product |
| sellable_qty | INT | Available for sale |
| damage_qty | INT | Damaged stock |
| gross_value | DECIMAL | Total stock value |
| net_value | DECIMAL | Net value |

</div>
</details>

---

### Discount Tables

<details>
<summary style="font-weight: 600; color: #001e35; cursor: pointer; padding: 8px 0;">schemes</summary>

<div style="padding: 12px 0;">

<div style="background-color: #eff6ff; border-left: 4px solid #1e40af; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #1e40af;">Purpose:</strong> <span style="color: #334155;">Trade promotional schemes (Buy X Get Y Free, etc.).</span>
</div>

| Column | Type | Description |
|:-------|:-----|:------------|
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">id</mark> | INT (PK) | Scheme ID |
| division_id | INT (FK) | Division reference |
| title | VARCHAR | Scheme name |
| min_qty | INT | Minimum quantity to qualify |
| quantity_free | INT | Free quantity given |
| discount_on_tp | DECIMAL | Discount on trade price |
| gift_name | VARCHAR | Gift item name |
| gift_value | DECIMAL | Gift value |
| gift_picture | VARCHAR | Gift image |
| start_date | DATE | Scheme start |
| end_date | DATE | Scheme end |
| scheme_rule | INT | Rule type |
| scheme_type | VARCHAR | free_product, discount, gift |
| discount_type | VARCHAR | percentage, flat |
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">status</mark> | TINYINT | 1 = Active |

</div>
</details>

<details>
<summary style="font-weight: 600; color: #001e35; cursor: pointer; padding: 8px 0;">discount_slabs</summary>

<div style="padding: 12px 0;">

<div style="background-color: #eff6ff; border-left: 4px solid #1e40af; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #1e40af;">Purpose:</strong> <span style="color: #334155;">Volume based slab discount definitions.</span>
</div>

| Column | Type | Description |
|:-------|:-----|:------------|
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">id</mark> | INT (PK) | Slab ID |
| name | VARCHAR | Slab name |
| discount_filter | VARCHAR | slab, flat |
| discount_type | VARCHAR | percentage, value |
| slab_type | INT | Type code |
| slab_rule | INT | Rule code |
| packaging_type | INT | Applicable packaging |
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">status</mark> | TINYINT | 1 = Active |

</div>
</details>

<details>
<summary style="font-weight: 600; color: #001e35; cursor: pointer; padding: 8px 0;">discount_slab_details</summary>

<div style="padding: 12px 0;">

<div style="background-color: #eff6ff; border-left: 4px solid #1e40af; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #1e40af;">Purpose:</strong> <span style="color: #334155;">Slab tiers defining ranges and discount values.</span>
</div>

| Column | Type | Description |
|:-------|:-----|:------------|
| id | INT (PK) | Detail ID |
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">discount_slab_id</mark> | INT (FK) | Parent slab |
| min_value | DECIMAL | Minimum threshold |
| max_value | DECIMAL | Maximum threshold |
| value | DECIMAL | Discount value or percentage |

</div>
</details>

---

### Financial Tables

<details>
<summary style="font-weight: 600; color: #001e35; cursor: pointer; padding: 8px 0;">retailer_invoice_summary</summary>

<div style="padding: 12px 0;">

<div style="background-color: #eff6ff; border-left: 4px solid #1e40af; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #1e40af;">Purpose:</strong> <span style="color: #334155;">Current balance summary per retailer per distributor.</span>
</div>

| Column | Type | Description |
|:-------|:-----|:------------|
| id | INT (PK) | Record ID |
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">retailer_id</mark> | INT (FK) | Retailer |
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">distributor_id</mark> | INT (FK) | Distributor |
| op_balance | DECIMAL | Opening balance |
| current_balance | DECIMAL | Current outstanding |
| last_updated | TIMESTAMP | Last update time |

</div>
</details>

<details>
<summary style="font-weight: 600; color: #001e35; cursor: pointer; padding: 8px 0;">distributor_ledger_summary</summary>

<div style="padding: 12px 0;">

<div style="background-color: #eff6ff; border-left: 4px solid #1e40af; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #1e40af;">Purpose:</strong> <span style="color: #334155;">Distributor account balance (for Sub Distributors with parent Sole Distributor).</span>
</div>

| Column | Type | Description |
|:-------|:-----|:------------|
| id | INT (PK) | Record ID |
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">distributor_id</mark> | INT (FK) | Sub Distributor |
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">parent_distributor_id</mark> | INT (FK) | Sole Distributor |
| opening_balance | DECIMAL | Starting balance |
| current_balance | DECIMAL | Current balance |
| balance_type | VARCHAR | debit, credit |

</div>
</details>

---

## Entity Relationship Diagram

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; padding: 16px; margin: 16px 0; border-radius: 8px; overflow-x: auto; font-family: monospace;">

```
                                    ┌──────────────────┐
                                    │ distributor_     │
                                    │ details          │
                                    │──────────────────│
                                    │ PK: id           │
                                    │ distributor_code │
                                    │ distributor_name │
                                    └────────┬─────────┘
                                             │
              ┌──────────────────────────────┼──────────────────────────────┐
              │                              │                              │
              ▼                              ▼                              ▼
     ┌─────────────────┐          ┌─────────────────┐          ┌─────────────────┐
     │ sales_man       │          │ orders          │          │ stock_mangement │
     │─────────────────│          │─────────────────│          │ _summary        │
     │ PK: id          │          │ PK: id          │          │─────────────────│
     │ FK: distributor │◀────────▶│ FK: distributor │          │ FK: distributor │
     │ name            │          │ FK: retailer_id │          │ FK: item_id     │
     │ cnic            │          │ FK: employee_id │          │ sellable_qty    │
     └────────┬────────┘          │ FK: sales_man   │          └─────────────────┘
              │                   │ assignment_id   │
              │                   │ load_id         │
              │                   │ status_code     │
              │                   └────────┬────────┘
              │                            │
              │                            │
              │                   ┌────────┴────────┐
              │                   │                 │
              │                   ▼                 ▼
              │          ┌─────────────────┐ ┌─────────────────┐
              │          │ order_contents  │ │ order_payment   │
              │          │─────────────────│ │─────────────────│
              │          │ FK: order_id    │ │ FK: order_id    │
              │          │ FK: item_id     │ │ FK: retailer_id │
              │          │ FK: pref_id     │ │ amount_received │
              │          │ quantity        │ │ payment_mode    │
              │          │ scheme_id       │ └─────────────────┘
              │          │ slab_id         │
              │          └─────────────────┘
              │
              │          ┌─────────────────┐
              └─────────▶│ load_sheets     │
                         │─────────────────│
                         │ PK: id          │
                         │ assignment_id   │
                         │ FK: salesman_id │
                         │ FK: distributor │
                         │ order_ids       │
                         └────────┬────────┘
                                  │
                                  ▼
                         ┌─────────────────┐
                         │ dsrs            │
                         │─────────────────│
                         │ FK: load_id     │
                         │ FK: salesman_id │
                         │ total_sale      │
                         │ total_recovery  │
                         │ net_cash        │
                         └─────────────────┘


     ┌─────────────────┐          ┌─────────────────┐
     │ schemes         │          │ discount_slabs  │
     │─────────────────│          │─────────────────│
     │ PK: id          │          │ PK: id          │
     │ title           │          │ name            │
     │ min_qty         │          │ discount_type   │
     │ quantity_free   │          └────────┬────────┘
     └────────┬────────┘                   │
              │                            ▼
              ▼                   ┌─────────────────┐
     ┌─────────────────┐          │ discount_slab_  │
     │ scheme_items    │          │ details         │
     │─────────────────│          │─────────────────│
     │ FK: scheme_id   │          │ FK: slab_id     │
     │ FK: item_id     │          │ min_value       │
     │ FK: pref_id     │          │ max_value       │
     │ is_free_product │          │ value           │
     └─────────────────┘          └─────────────────┘
```

</div>

**Key Relationships:**

1. **Distributor → Orders:** One distributor has many orders
2. **Order → Order Contents:** One order has many line items
3. **Order → Order Payment:** One order can have multiple payments
4. **Salesman → Orders:** One salesman delivers many orders (via assignment)
5. **Load Sheet → DSR:** One load sheet generates one DSR
6. **Scheme → Scheme Items:** One scheme applies to many products
7. **Slab → Slab Details:** One slab has multiple tiers

---

## API Reference

### All Endpoints Overview

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin: 16px 0;">

#### Authentication

| Method | Endpoint | Purpose |
|:-------|:---------|:--------|
| <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">POST</span> | `/api/login` | Authenticate distributor |

#### Master Data

| Method | Endpoint | Purpose |
|:-------|:---------|:--------|
| <span style="background-color: #047857; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">GET</span> | `/segments` | Get all customer segments |
| <span style="background-color: #047857; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">GET</span> | `/brands` | Get all product brands |
| <span style="background-color: #047857; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">GET</span> | `/categories` | Get categories with sub-categories |
| <span style="background-color: #047857; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">GET</span> | `/units` | Get measurement units |

#### Products & Inventory

| Method | Endpoint | Purpose |
|:-------|:---------|:--------|
| <span style="background-color: #047857; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">GET</span> | `/products` | Get all products from catalogue |
| <span style="background-color: #047857; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">GET</span> | `/productsWithStock` | Get products with stock levels |
| <span style="background-color: #047857; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">GET</span> | `/product/{id}` | Get single product details |
| <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">POST</span> | `/stockDetailProductWise/{productId}/{type}` | Get product stock history |
| <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">POST</span> | `/addDistributorOpeningStock` | Add opening stock |

#### Salesman Management

| Method | Endpoint | Purpose |
|:-------|:---------|:--------|
| <span style="background-color: #047857; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">GET</span> | `/getAllSalesman` | Get all salesmen |
| <span style="background-color: #047857; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">GET</span> | `/getSalesman` | Get available salesmen for assignment |
| <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">POST</span> | `/storeSalesman` | Create new salesman |
| <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">POST</span> | `/updateSalesman/{id}` | Update salesman |

#### Employee & Route

| Method | Endpoint | Purpose |
|:-------|:---------|:--------|
| <span style="background-color: #047857; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">GET</span> | `/getEmployees/{distributorId}` | Get assigned employees |
| <span style="background-color: #047857; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">GET</span> | `/getEmployeeRoutes/{employeeId}` | Get employee routes |
| <span style="background-color: #047857; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">GET</span> | `/getRetailersByRoute/{routeId}` | Get retailers on route |

#### Order Management

| Method | Endpoint | Purpose |
|:-------|:---------|:--------|
| <span style="background-color: #047857; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">GET</span> | `/getNewOrders` | Get pending orders grouped |
| <span style="background-color: #047857; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">GET</span> | `/viewOrder/new/{empId}/{date}` | Get orders by employee and date |
| <span style="background-color: #047857; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">GET</span> | `/viewOrderDetail/{orderId}` | Get order details |
| <span style="background-color: #047857; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">GET</span> | `/viewCreditOrders` | Get credit sale orders |
| <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">POST</span> | `/saveOrder/{type}` | Create/update order |
| <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">POST</span> | `/assignSalesman` | Assign salesman to orders |
| <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">POST</span> | `/holdOrder` | Put order on hold |
| <span style="background-color: #047857; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">GET</span> | `/orderCancel/{orderId}` | Cancel order |

#### Dispatch Management

| Method | Endpoint | Purpose |
|:-------|:---------|:--------|
| <span style="background-color: #047857; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">GET</span> | `/dispatchOrderListing` | Get orders ready for dispatch |
| <span style="background-color: #047857; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">GET</span> | `/dispatchDetail/{date}/{saleman}/{assignment_id}` | Get dispatch details |
| <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">POST</span> | `/createDispatch` | Create load sheet |
| <span style="background-color: #047857; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">GET</span> | `/completeDispatch/{loadId}` | Complete dispatch |
| <span style="background-color: #047857; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">GET</span> | `/revertDispatch/{loadId}` | Revert dispatch |

#### Stock Allocation

| Method | Endpoint | Purpose |
|:-------|:---------|:--------|
| <span style="background-color: #047857; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">GET</span> | `/getLoadOrdersPrefs/{assignment_id}/{pref_id}` | Get allocation for product |
| <span style="background-color: #047857; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">GET</span> | `/clearLoadItemAllocation/{assignment_id}/{pref_id}` | Clear item allocation |
| <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">POST</span> | `/extraLoadItemAllocation/{assignment_id}/{pref_id}` | Add extra stock |
| <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">POST</span> | `/updateLoadOrderItemAllocation/{assignment_id}/{order_id}/{pref_id}` | Update allocation |
| <span style="background-color: #047857; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">GET</span> | `/saveLoadItemAllocation/{assignment_id}` | Save final allocation |

#### Execution Management

| Method | Endpoint | Purpose |
|:-------|:---------|:--------|
| <span style="background-color: #047857; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">GET</span> | `/executionOrderListing` | Get orders ready for execution |
| <span style="background-color: #047857; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">GET</span> | `/executionDetail/{saleman}/{date}/{load_id}` | Get execution details |
| <span style="background-color: #047857; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">GET</span> | `/executionAvailableQuantity/{load_id}` | Get available quantities |
| <span style="background-color: #047857; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">GET</span> | `/executionCheckRetailerBalance/{retailer_id}` | Check retailer credit |
| <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">POST</span> | `/executionFinalSave/{load_id}` | Save execution data |
| <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">POST</span> | `/executionComplete/{load_id}` | Complete execution and generate DSR |

#### Discounts & Schemes

| Method | Endpoint | Purpose |
|:-------|:---------|:--------|
| <span style="background-color: #047857; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">GET</span> | `/getSchemesDiscount` | Get active schemes |
| <span style="background-color: #047857; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">GET</span> | `/getLoyaltyDiscount/{employee_id}` | Get loyalty discounts |
| <span style="background-color: #047857; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">GET</span> | `/getSlabDiscount` | Get slab discounts |
| <span style="background-color: #047857; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">GET</span> | `/getSlabDiscountByChannel/{segment}/{channel_id}` | Get slabs by channel |
| <span style="background-color: #047857; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">GET</span> | `/getTaxClasses/{province_id}` | Get tax classes |

#### Credit & Balance

| Method | Endpoint | Purpose |
|:-------|:---------|:--------|
| <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">POST</span> | `/addOpeningBalance` | Add retailer opening balance |
| <span style="background-color: #047857; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">GET</span> | `/retailersCreditInvoices/{assignment_id}` | Get credit invoices for recovery |
| <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">POST</span> | `/addRetailersCreditInvoices` | Add/remove recovery |
| <span style="background-color: #047857; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">GET</span> | `/getAllRetailersCredits` | Get all retailer credits |
| <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">POST</span> | `/addRetailersCreditRecovery` | Record credit recovery |

#### Reports

| Method | Endpoint | Purpose |
|:-------|:---------|:--------|
| <span style="background-color: #047857; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">GET</span> | `/reports/{mod}/{span}` | Get reports (home/daily/monthly) |
| <span style="background-color: #047857; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">GET</span> | `/retailers/{mod}/{retailerId?}` | Get retailer reports |
| <span style="background-color: #047857; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">GET</span> | `/daily-sale-report` | Get daily sale report |
| <span style="background-color: #047857; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">GET</span> | `/GetDailySaleReportList/{date}/{saleman_id}` | Get DSR list |
| <span style="background-color: #047857; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">GET</span> | `/GetDSRDetailByID/{dsr_id}` | Get DSR details |

#### PDF Generation

| Method | Endpoint | Purpose |
|:-------|:---------|:--------|
| <span style="background-color: #047857; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">GET</span> | `/retailerBalanceSheetPdf/{retailer_id}/{from}/{to}` | Generate balance sheet PDF |
| <span style="background-color: #047857; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">GET</span> | `/stockPdf/` | Generate stock report PDF |

#### Account Management

| Method | Endpoint | Purpose |
|:-------|:---------|:--------|
| <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">POST</span> | `/change-password` | Change password |
| <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">POST</span> | `/save-distributor-bank-details` | Save bank details |
| <span style="background-color: #047857; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">GET</span> | `/distributor-ledger-details` | Get ledger details |
| <span style="background-color: #047857; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">GET</span> | `/note-types` | Get debit/credit note types |
| <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">POST</span> | `/save-debit-credit-note` | Create debit/credit note |

#### Primary Sales

| Method | Endpoint | Purpose |
|:-------|:---------|:--------|
| <span style="background-color: #047857; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">GET</span> | `/sub-distributors` | Get sub-distributors list |
| <span style="background-color: #047857; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">GET</span> | `/sub-distributor-detail/{id}` | Get sub-distributor details |
| <span style="background-color: #047857; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">GET</span> | `/orders-list/{status}` | Get primary orders by status |
| <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">POST</span> | `/save-order` | Create primary sale order |
| <span style="background-color: #1e40af; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">PUT</span> | `/update-order/{orderID}` | Update primary order |
| <span style="background-color: #1e40af; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">PUT</span> | `/process-order/{orderID}` | Process primary order |
| <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">POST</span> | `/return-order` | Create return order |
| <span style="background-color: #047857; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">GET</span> | `/distributor-opening-balances` | Get distributor balances |
| <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">POST</span> | `/add-distributor-opening-balances` | Add distributor balance |
| <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">POST</span> | `/add-invoice-recovery` | Add invoice recovery |

</div>

---

### Authentication API

<details open>
<summary style="font-weight: 600; color: #001e35; cursor: pointer; padding: 8px 0;">POST /api/login</summary>

<div style="padding: 12px 0;">

<div style="background-color: #eff6ff; border-left: 4px solid #1e40af; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #1e40af;">Purpose:</strong> <span style="color: #334155;">Authenticates a distributor and returns JWT token with permissions.</span>
</div>

<span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">POST</span> `/api/login`

**Middleware:** None (Public endpoint)

**Request Payload:**

```json
{
    "distributor_username": "malik_traders",
    "distributor_password": "securepassword123"
}
```

**Parameters:**

| Parameter | Type | Required | Description |
|:----------|:-----|:---------|:------------|
| distributor_username | string | Yes | Login username |
| distributor_password | string | Yes | Login password |

**Success Response (200):**

```json
{
    "data": {
        "id": 1,
        "distributor_name": "Malik Traders",
        "distributor_username": "malik_traders",
        "distributor_code": "DIST001",
        "distributor_type_id": 1,
        "distributor_type_flag": 1,
        "region_id": 1,
        "distributor_area_id": 1,
        "territory_id": 1,
        "distributor_city": 1,
        "distributor_address": "123 Main Street, Faisalabad",
        "distributor_phone": "+92300XXXXXXX",
        "distributor_email": "malik@example.com",
        "distributor_lats": "31.4504",
        "distributor_longs": "73.1350",
        "filer_status": 1,
        "ntn": "1234567-8",
        "strn": "12-34-5678-901-23",
        "is_approved": 1,
        "status": 1,
        "token": "eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9...",
        "employees": "101,102,103,104,105",
        "permissions": {
            "Order_Management": {
                "view": true,
                "create": true,
                "edit": true,
                "delete": false
            },
            "Dispatch": {
                "view": true,
                "create": true,
                "edit": true,
                "delete": false
            }
        },
        "system_discount_type": 1
    },
    "message": "User Logged In Successfully",
    "code": 200
}
```

**Error Response (202):**

```json
{
    "data": null,
    "message": "Invalid Credentials",
    "code": 202
}
```

**What Happens Behind the Scenes:**

1. System validates username exists in `distributor_details`
2. Password is verified against hashed value
3. JWT token is generated with distributor ID
4. Permissions are fetched from `distributor_rights_assignment`
5. System discount settings are loaded
6. Login attempt is logged to `distributor_login_logs`

</div>
</details>

---

### Order Management APIs

<details open>
<summary style="font-weight: 600; color: #001e35; cursor: pointer; padding: 8px 0;">GET /getNewOrders</summary>

<div style="padding: 12px 0;">

<div style="background-color: #eff6ff; border-left: 4px solid #1e40af; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #1e40af;">Purpose:</strong> <span style="color: #334155;">Returns all pending orders grouped by date and Order Booker. This is the starting point for order processing.</span>
</div>

<span style="background-color: #047857; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">GET</span> `/getNewOrders`

**Success Response (200):**

```json
{
    "data": [
        {
            "id": 5001,
            "order_total": 245000.00,
            "status": null,
            "employee_id": 101,
            "total_orders": 15,
            "hold_orders": 2,
            "date": "2024-01-15",
            "emp_name": "Muhammad Ali"
        },
        {
            "id": 5020,
            "order_total": 180000.00,
            "status": null,
            "employee_id": 102,
            "total_orders": 12,
            "hold_orders": 0,
            "date": "2024-01-15",
            "emp_name": "Ahmed Khan"
        }
    ],
    "message": null,
    "code": 200
}
```

**Response Fields:**

| Field | Description |
|:------|:------------|
| id | First order ID in the group |
| order_total | Sum of all orders in group |
| total_orders | Count of orders |
| hold_orders | Count of orders on hold |
| date | Order date |
| emp_name | Order Booker name |

</div>
</details>

<details>
<summary style="font-weight: 600; color: #001e35; cursor: pointer; padding: 8px 0;">POST /saveOrder/{type}</summary>

<div style="padding: 12px 0;">

<div style="background-color: #eff6ff; border-left: 4px solid #1e40af; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #1e40af;">Purpose:</strong> <span style="color: #334155;">Creates or updates orders. Behavior changes based on order type.</span>
</div>

<span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">POST</span> `/saveOrder/{type}`

**Path Parameters:**

| Parameter | Values | Description |
|:----------|:-------|:------------|
| type | `counter`, `dispatch`, `execution`, `spot` | Determines order workflow |

**Request Payload (Counter/Spot Sale):**

```json
{
    "retailer_id": 1001,
    "employee_id": 101,
    "route_id": 101,
    "segment_id": 1,
    "channel_id": 1,
    "payment_mode": "Cash",
    "loyalty_offer_id": null,
    "items": [
        {
            "item_id": 101,
            "pref_id": 201,
            "unit_id": 1,
            "quantity": 10,
            "original_price": 2400.00,
            "scheme_id": null,
            "scheme_type": null,
            "scheme_quantity_free": 0,
            "slab_id": 1,
            "slab_discount": 5.00,
            "special_discount": 0,
            "tax_amount": 17.00
        }
    ],
    "payment": {
        "amount_received": 24000.00,
        "payment_mode": "Cash",
        "payment_detail": null
    }
}
```

**Request Payload (Dispatch/Execution Update):**

```json
{
    "id": 5001,
    "items": [
        {
            "id": 10001,
            "item_id": 101,
            "pref_id": 201,
            "dispatch_qty": 8,
            "executed_qty": 8,
            "is_deleted": false
        }
    ]
}
```

**Success Response (200):**

```json
{
    "data": {
        "id": 5001,
        "invoice_number": "INV-2024-001234",
        "retailer_id": 1001,
        "distributor_id": 1,
        "employee_id": 101,
        "order_total": 24000.00,
        "total_tax_amount": 4080.00,
        "total_amount_after_tax": 28080.00,
        "status": "Completed",
        "status_code": 3,
        "counter_sale": 1,
        "created_at": "2024-01-15 14:30:00",
        "completed_at": "2024-01-15 14:30:00"
    },
    "message": null,
    "code": 200
}
```

**What Happens Behind the Scenes:**

For Counter Sale:
1. Order created with status = Completed (3)
2. Order contents inserted
3. Payment record created
4. Stock deducted immediately
5. Invoice number generated
6. Retailer balance updated (if credit)

</div>
</details>

<details>
<summary style="font-weight: 600; color: #001e35; cursor: pointer; padding: 8px 0;">POST /assignSalesman</summary>

<div style="padding: 12px 0;">

<div style="background-color: #eff6ff; border-left: 4px solid #1e40af; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #1e40af;">Purpose:</strong> <span style="color: #334155;">Assigns salesmen to pending orders and creates assignments with stock allocation.</span>
</div>

<span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">POST</span> `/assignSalesman`

**Request Payload:**

```json
{
    "salesman": [
        {
            "employee_id": 101,
            "sales_man": 1,
            "date": "2024-01-15"
        },
        {
            "employee_id": 102,
            "sales_man": 2,
            "date": "2024-01-15"
        }
    ]
}
```

**Parameters:**

| Parameter | Type | Required | Description |
|:----------|:-----|:---------|:------------|
| employee_id | int | Yes | Order Booker whose orders to assign |
| sales_man | int | Yes | Salesman ID to assign |
| date | string | Yes | Date of orders (YYYY-MM-DD) |

**Success Response (200):**

```json
{
    "data": "Success",
    "message": null,
    "code": 200
}
```

**What Happens Behind the Scenes:**

1. Assignment ID generated: `AS{distributor_id}{employee_id}{sales_man_id}{YYYYMMDD}{random}`
2. All pending orders for employee+date updated:
   - `assignment_id` set
   - `sales_man_id` set
   - `status` = Processed
   - `status_code` = 2
   - `processed_by` and `processed_at` set
3. Stock allocation records created for all products in assigned orders

</div>
</details>

<details>
<summary style="font-weight: 600; color: #001e35; cursor: pointer; padding: 8px 0;">GET /orderCancel/{orderId}</summary>

<div style="padding: 12px 0;">

<div style="background-color: #eff6ff; border-left: 4px solid #1e40af; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #1e40af;">Purpose:</strong> <span style="color: #334155;">Cancels an order. Only works for Pending or Processed orders.</span>
</div>

<span style="background-color: #047857; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">GET</span> `/orderCancel/{orderId}`

**Path Parameters:**

| Parameter | Type | Description |
|:----------|:-----|:------------|
| orderId | int | Order ID to cancel |

**Validation:**
- Order must exist
- `status_code` must be 1 (Pending) or 2 (Processed)

**Success Response (200):**

```json
{
    "data": {
        "id": 5001,
        "status": "Cancelled",
        "status_code": 4,
        "cancelled_at": "2024-01-15 15:00:00"
    },
    "message": null,
    "code": 200
}
```

**Error Response (400):**

```json
{
    "data": null,
    "message": "You cannot cancel the order",
    "code": 400
}
```

</div>
</details>

---

### Dispatch Management APIs

<details open>
<summary style="font-weight: 600; color: #001e35; cursor: pointer; padding: 8px 0;">GET /dispatchOrderListing</summary>

<div style="padding: 12px 0;">

<div style="background-color: #eff6ff; border-left: 4px solid #1e40af; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #1e40af;">Purpose:</strong> <span style="color: #334155;">Returns processed orders grouped by assignment, ready for dispatch.</span>
</div>

<span style="background-color: #047857; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">GET</span> `/dispatchOrderListing`

**Success Response (200):**

```json
{
    "data": [
        {
            "id": 5001,
            "retailer_name": "ABC Store",
            "pending_retailers": 0,
            "order_total": 150000.00,
            "assignment_id": "AS1101120240115001",
            "status": "Processed",
            "emp_names": "Muhammad Ali, Ahmed Khan",
            "employee_id": 101,
            "total_orders": 15,
            "emp_name": "Muhammad",
            "date": "2024-01-15",
            "sales_man": "Salesman A",
            "sales_man_id": 1
        }
    ],
    "message": null,
    "code": 200
}
```

</div>
</details>

<details>
<summary style="font-weight: 600; color: #001e35; cursor: pointer; padding: 8px 0;">POST /createDispatch</summary>

<div style="padding: 12px 0;">

<div style="background-color: #eff6ff; border-left: 4px solid #1e40af; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #1e40af;">Purpose:</strong> <span style="color: #334155;">Creates a load sheet for an assignment, marking it ready for physical dispatch.</span>
</div>

<span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">POST</span> `/createDispatch`

**Request Payload:**

```json
{
    "assignment_id": "AS1101120240115001",
    "salesman_id": 1,
    "date": "2024-01-15",
    "order_ids": [5001, 5002, 5003]
}
```

**Success Response (200):**

```json
{
    "data": {
        "id": 1001,
        "assignment_id": "AS1101120240115001",
        "load_id": 1001,
        "total_orders": 15,
        "total_net_sale": 150000.00,
        "status": "created"
    },
    "message": null,
    "code": 200
}
```

**What Happens Behind the Scenes:**

1. Load sheet record created in `load_sheets`
2. Orders updated with `load_id`
3. Orders updated with `dispatched_at` and `dispatched_by`

</div>
</details>

---

### Execution Management APIs

<details open>
<summary style="font-weight: 600; color: #001e35; cursor: pointer; padding: 8px 0;">POST /executionFinalSave/{load_id}</summary>

<div style="padding: 12px 0;">

<div style="background-color: #eff6ff; border-left: 4px solid #1e40af; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #1e40af;">Purpose:</strong> <span style="color: #334155;">Saves execution data for all orders in a load. Records actual deliveries, returns, and payments.</span>
</div>

<span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">POST</span> `/executionFinalSave/{load_id}`

**Request Payload:**

```json
{
    "orders": [
        {
            "order_id": 5001,
            "retailer_id": 1001,
            "items": [
                {
                    "item_id": 101,
                    "pref_id": 201,
                    "executed_qty": 8,
                    "return_qty": 2
                }
            ],
            "payment": {
                "amount_received": 19200.00,
                "payment_mode": "Cash"
            }
        }
    ]
}
```

**Success Response (200):**

```json
{
    "data": {
        "load_id": 1001,
        "status": "saved",
        "orders_updated": 15
    },
    "message": null,
    "code": 200
}
```

</div>
</details>

<details>
<summary style="font-weight: 600; color: #001e35; cursor: pointer; padding: 8px 0;">POST /executionComplete/{load_id}</summary>

<div style="padding: 12px 0;">

<div style="background-color: #eff6ff; border-left: 4px solid #1e40af; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #1e40af;">Purpose:</strong> <span style="color: #334155;">Marks execution as complete and generates the Daily Sale Report (DSR).</span>
</div>

<span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">POST</span> `/executionComplete/{load_id}`

**Request Payload:**

```json
{
    "saleman_id": 1,
    "dsr_id": 501,
    "execution_date": "2024-01-15"
}
```

**Success Response (200):**

```json
{
    "data": {
        "load_id": 1001,
        "dsr_id": 501,
        "status": "completed",
        "total_sale": 150000.00,
        "total_recovery": 145000.00,
        "net_cash": 145000.00
    },
    "message": null,
    "code": 200
}
```

**What Happens Behind the Scenes:**

1. All order statuses updated (Completed or Credit Sale)
2. Inventory deducted for executed quantities
3. Returns processed back to stock
4. Retailer balances updated
5. DSR record created
6. Load sheet status updated to completed

</div>
</details>

---

### Discount & Scheme APIs

<details>
<summary style="font-weight: 600; color: #001e35; cursor: pointer; padding: 8px 0;">GET /getSchemesDiscount</summary>

<div style="padding: 12px 0;">

<div style="background-color: #eff6ff; border-left: 4px solid #1e40af; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #1e40af;">Purpose:</strong> <span style="color: #334155;">Returns all active trade schemes with their items and assignments.</span>
</div>

<span style="background-color: #047857; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">GET</span> `/getSchemesDiscount`

**Query Parameters:**

| Parameter | Type | Required | Description |
|:----------|:-----|:---------|:------------|
| assignment_id | string | No | Filter schemes for specific assignment |

**Success Response (200):**

```json
{
    "data": [
        {
            "id": 1,
            "division_id": 1,
            "title": "Buy 12 Get 1 Free",
            "min_qty": 12,
            "quantity_free": 1,
            "discount_on_tp": null,
            "gift_name": null,
            "gift_value": null,
            "start_date": "2024-01-01",
            "end_date": "2024-12-31",
            "scheme_rule": 1,
            "scheme_type": "free_product",
            "discount_type": null,
            "status": 1,
            "assignment": [
                {
                    "id": 1,
                    "retailer_type_id": 1,
                    "territories": "[1,2,3]",
                    "scheme_id": 1,
                    "except_retailers": []
                }
            ],
            "items": [
                {
                    "pref_id": 201,
                    "item_id": 101,
                    "unit_id": 2,
                    "scheme_id": 1,
                    "is_free_product": 0
                }
            ],
            "freeitems": [
                {
                    "pref_id": 201,
                    "item_id": 101,
                    "unit_id": 2,
                    "scheme_id": 1,
                    "is_free_product": 1
                }
            ]
        }
    ],
    "message": null,
    "code": 200
}
```

</div>
</details>

<details>
<summary style="font-weight: 600; color: #001e35; cursor: pointer; padding: 8px 0;">GET /getSlabDiscount</summary>

<div style="padding: 12px 0;">

<div style="background-color: #eff6ff; border-left: 4px solid #1e40af; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #1e40af;">Purpose:</strong> <span style="color: #334155;">Returns volume based slab discounts applicable to the distributor territory.</span>
</div>

<span style="background-color: #047857; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">GET</span> `/getSlabDiscount`

**Success Response (200):**

```json
{
    "data": [
        {
            "id": 1,
            "discount_slab_id": 1,
            "region_id": 1,
            "area_id": 1,
            "territory_id": 1,
            "segment_id": 1,
            "channel_id": 1,
            "name": "GT Volume Discount",
            "discount_filter": "slab",
            "discount_type": "percentage",
            "slab_type": 0,
            "slab_rule": 1,
            "packaging_type": null,
            "status": 1,
            "slab": [
                {
                    "id": 1,
                    "discount_slab_id": 1,
                    "min_value": 10000,
                    "max_value": 25000,
                    "value": 3.00
                },
                {
                    "id": 2,
                    "discount_slab_id": 1,
                    "min_value": 25001,
                    "max_value": 50000,
                    "value": 5.00
                },
                {
                    "id": 3,
                    "discount_slab_id": 1,
                    "min_value": 50001,
                    "max_value": 999999,
                    "value": 7.00
                }
            ],
            "flat": null,
            "slab_items": null
        }
    ],
    "message": null,
    "code": 200
}
```

</div>
</details>

---

### Credit & Balance APIs

<details>
<summary style="font-weight: 600; color: #001e35; cursor: pointer; padding: 8px 0;">GET /getAllRetailersCredits</summary>

<div style="padding: 12px 0;">

<div style="background-color: #eff6ff; border-left: 4px solid #1e40af; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #1e40af;">Purpose:</strong> <span style="color: #334155;">Returns complete credit summary for all retailers with pending balances.</span>
</div>

<span style="background-color: #047857; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">GET</span> `/getAllRetailersCredits`

**Success Response (200):**

```json
{
    "status": "success",
    "message": "retailers credits list.",
    "data": {
        "total": {
            "ttl_credit_retialer": 50,
            "ttl_ob_credit": 100000.00,
            "ttl_invoices": 150,
            "ttl_inv_amount": 750000.00,
            "ttl_ob_invoices": 10
        },
        "retailers": [
            {
                "retailer_id": 1001,
                "shop_code": "SHOP001",
                "retailer_name": "ABC Store",
                "owner_name": "Muhammad Ali",
                "retailer_phone": "+92321XXXXXXX",
                "current_balance": 50000.00,
                "op_balance": 5000.00,
                "total_invoices": 5,
                "orderbookers": "Ahmed Khan",
                "routes": "Route A"
            }
        ]
    }
}
```

</div>
</details>

---

## Business Rules and Validations

### Authentication Validations

| Field | Rule | Error Message |
|:------|:-----|:--------------|
| distributor_username | Required, must exist | Invalid Credentials |
| distributor_password | Required, must match hash | Invalid Credentials |
| distributor.status | Must be 1 (Active) | Account is inactive |
| distributor.is_approved | Must be 1 (Approved) | Account pending approval |

### Salesman Validations

| Field | Rule | Error Message |
|:------|:-----|:--------------|
| name | Required | Name is required |
| phone | Required, valid format | Invalid phone number |
| cnic | Required, format 12345-1234567-1 | Invalid CNIC format |
| segments_id | Array of valid segment IDs | Invalid segment |

### Order Validations

| Field | Rule | Error Message |
|:------|:-----|:--------------|
| retailer_id | Required, must exist | Retailer not found |
| items | Required, non-empty array | At least one item required |
| items[].quantity | Required, > 0 | Invalid quantity |
| items[].pref_id | Must exist in catalogue | Product not in catalogue |

### Order Cancellation Rules

| Condition | Can Cancel? |
|:----------|:------------|
| status_code = 1 (Pending) | Yes |
| status_code = 2 (Processed) | Yes |
| status_code = 3 (Completed) | No |
| status_code = 4 (Cancelled) | No |
| status_code = 5 (Credit Sale) | No |

### Stock Allocation Rules

| Rule | Description |
|:-----|:------------|
| Available Stock Check | Cannot allocate more than available |
| Extra Issue Limit | Extra stock must be reasonable |
| Execution Limit | Executed qty cannot exceed dispatched |

### Primary Sale Validations (Sole Distributor)

| Field | Rule | Error Message |
|:------|:-----|:--------------|
| distributor_id | Required, must be sub-distributor | Invalid sub-distributor |
| new_balance_amount | Required | Amount is required |
| balance_type | Must be credit or debit | Invalid balance type |
| Opening balance | Can only be set once | Opening balance already added |

---

## Workflows

### Order Processing Workflow

<div style="background-color: #ecfdf5; border: 1px solid #6ee7b7; padding: 16px; margin: 16px 0; border-radius: 8px; overflow-x: auto; font-family: monospace;">

```
START: New Orders Arrive
         │
         ▼
┌─────────────────────────────────────┐
│ GET /getNewOrders                   │
│ View pending orders by OB and date  │
└──────────────┬──────────────────────┘
               │
               ▼
┌─────────────────────────────────────┐
│ Review orders and decide salesman   │
│ assignments                         │
└──────────────┬──────────────────────┘
               │
               ▼
┌─────────────────────────────────────┐
│ POST /assignSalesman                │
│ Assign salesmen to order batches    │
│ Creates assignment_id               │
│ Creates stock_allocation            │
│ Status: Pending → Processed         │
└──────────────┬──────────────────────┘
               │
               ▼
         END: Ready for Dispatch
```

</div>

### Dispatch Workflow

<div style="background-color: #ecfdf5; border: 1px solid #6ee7b7; padding: 16px; margin: 16px 0; border-radius: 8px; overflow-x: auto; font-family: monospace;">

```
START: Orders Processed
         │
         ▼
┌─────────────────────────────────────┐
│ GET /dispatchOrderListing           │
│ View assignments ready for dispatch │
└──────────────┬──────────────────────┘
               │
               ▼
┌─────────────────────────────────────┐
│ GET /dispatchDetail/{date}/{sm}/{a} │
│ View products and quantities needed │
└──────────────┬──────────────────────┘
               │
               ▼
┌─────────────────────────────────────┐
│ Adjust allocations if needed:       │
│ - POST /extraLoadItemAllocation     │
│ - POST /updateLoadOrderItemAlloc    │
│ - GET /clearLoadItemAllocation      │
└──────────────┬──────────────────────┘
               │
               ▼
┌─────────────────────────────────────┐
│ GET /saveLoadItemAllocation         │
│ Save final allocation               │
└──────────────┬──────────────────────┘
               │
               ▼
┌─────────────────────────────────────┐
│ POST /createDispatch                │
│ Creates load_sheet record           │
│ Updates orders with load_id         │
│ Sets dispatched_at timestamp        │
└──────────────┬──────────────────────┘
               │
               ▼
┌─────────────────────────────────────┐
│ GET /completeDispatch/{loadId}      │
│ Marks dispatch as complete          │
│ Salesman departs with goods         │
└──────────────┬──────────────────────┘
               │
               ▼
         END: Ready for Execution
```

</div>

### Execution Workflow

<div style="background-color: #ecfdf5; border: 1px solid #6ee7b7; padding: 16px; margin: 16px 0; border-radius: 8px; overflow-x: auto; font-family: monospace;">

```
START: Salesman Returns
         │
         ▼
┌─────────────────────────────────────┐
│ GET /executionOrderListing          │
│ View dispatched loads               │
└──────────────┬──────────────────────┘
               │
               ▼
┌─────────────────────────────────────┐
│ GET /executionDetail/{sm}/{d}/{l}   │
│ View orders and items to execute    │
└──────────────┬──────────────────────┘
               │
               ▼
┌─────────────────────────────────────┐
│ For each order, record:             │
│ - Executed quantities               │
│ - Returns                           │
│ - Payment received                  │
└──────────────┬──────────────────────┘
               │
               ▼
┌─────────────────────────────────────┐
│ GET /retailersCreditInvoices        │
│ Check old invoices for recovery     │
└──────────────┬──────────────────────┘
               │
               ▼
┌─────────────────────────────────────┐
│ POST /addRetailersCreditInvoices    │
│ Add recoveries for old invoices     │
└──────────────┬──────────────────────┘
               │
               ▼
┌─────────────────────────────────────┐
│ POST /executionFinalSave/{load_id}  │
│ Save all execution data             │
└──────────────┬──────────────────────┘
               │
               ▼
┌─────────────────────────────────────┐
│ POST /executionComplete/{load_id}   │
│ - Updates order statuses            │
│ - Deducts inventory                 │
│ - Updates retailer balances         │
│ - Creates DSR record                │
└──────────────┬──────────────────────┘
               │
               ▼
         END: Day Closed
```

</div>

### Order Cancellation Workflow

<div style="background-color: #fef2f2; border: 1px solid #fca5a5; padding: 16px; margin: 16px 0; border-radius: 8px; overflow-x: auto; font-family: monospace;">

```
START: Cancel Request
         │
         ▼
┌─────────────────────────────────────┐
│ Check order status_code             │
└──────────────┬──────────────────────┘
               │
       ┌───────┴───────┐
       │               │
       ▼               ▼
   [1 or 2]        [3, 4, 5]
       │               │
       ▼               ▼
┌─────────────┐  ┌─────────────┐
│ Cancellation│  │ Return error│
│ allowed     │  │ code 400    │
└──────┬──────┘  └─────────────┘
       │
       ▼
┌─────────────────────────────────────┐
│ GET /orderCancel/{orderId}          │
│ - status = Cancelled                │
│ - status_code = 4                   │
│ - cancelled_at = NOW()              │
│ - cancelled_by = distributor_id     │
└──────────────┬──────────────────────┘
       │
       ▼
 END: Order Cancelled
```

</div>

---

## Cascading Updates

| Action | Affected Tables | What Changes |
|:-------|:----------------|:-------------|
| Assign Salesman | `orders`, `stock_allocation` | Orders get assignment_id, sales_man_id, status=Processed; Stock allocation records created |
| Create Dispatch | `orders`, `load_sheets` | Orders get load_id, dispatched_at; Load sheet created |
| Revert Dispatch | `orders`, `load_sheets` | Orders lose load_id, dispatched_at cleared; Load sheet deleted |
| Complete Execution | `orders`, `order_contents`, `stock_mangement_summary`, `retailer_invoice_summary`, `dsrs` | Orders completed, inventory deducted, balances updated, DSR created |
| Cancel Order | `orders` | Status changed, cancelled_at set |

---

## Code Structure [Senior Developer Only]

<div style="background-color: #001e35; color: #94a3b8; padding: 16px; margin: 16px 0; border-radius: 8px; font-family: 'JetBrains Mono', Monaco, monospace; font-size: 13px; overflow-x: auto;">

```
app/
├── Http/
│   └── Controllers/
│       └── Distributor/
│           ├── GeneralController.php
│           ├── OrderController.php
│           ├── ProductController.php
│           ├── StockController.php
│           ├── SalemanController.php
│           ├── DsrController.php
│           ├── SchemeDiscountController.php
│           ├── LoyaltyDiscountController.php
│           ├── OpeningBalanceController.php
│           ├── OpeningStockController.php
│           ├── DistributorPurchaseController.php
│           ├── DistributorReports.php
│           ├── DistributorReportController.php
│           ├── PrimarySaleOrderController.php
│           └── PdfController.php
├── Models/
│   ├── DistributorDetail.php
│   ├── Order.php
│   ├── OrderContent.php
│   ├── OrderPayment.php
│   ├── LoadSheet.php
│   ├── StockAllocation.php
│   ├── Dsr.php
│   ├── Salesman.php
│   ├── Scheme.php
│   ├── DiscountSlab.php
│   └── RetailerInvoiceSummary.php
└── routes/
    └── api.php (distributor routes)
```

</div>

---

## Dependencies

<div style="display: flex; flex-wrap: wrap; gap: 8px; margin: 16px 0;">
<span style="background-color: #eff6ff; color: #1e40af; padding: 4px 12px; border-radius: 16px; font-size: 12px; font-weight: 500;">Laravel Framework</span>
<span style="background-color: #ecfdf5; color: #047857; padding: 4px 12px; border-radius: 16px; font-size: 12px; font-weight: 500;">JWT Auth</span>
<span style="background-color: #fffbeb; color: #b45309; padding: 4px 12px; border-radius: 16px; font-size: 12px; font-weight: 500;">Eloquent ORM</span>
<span style="background-color: #fdf2f8; color: #be185d; padding: 4px 12px; border-radius: 16px; font-size: 12px; font-weight: 500;">DomPDF (PDF Generation)</span>
</div>

### Internal Module Dependencies

| Depends On | For |
|:-----------|:----|
| Employee Management | Order Booker data, assignments |
| Retailer Management | Retailer data, segments, channels |
| Product Management | Product catalogue, prices |
| Route Management | Routes, route-retailer mapping |
| Trade Schemes | Scheme definitions, assignments |
| Geographic Management | Regions, areas, territories |

### What Depends on This Module

| Module | Dependency |
|:-------|:-----------|
| Mobile App | Order status, scheme data |
| Company Reports | Sales data aggregation |
| BI Dashboard | Real-time metrics |

---

## Error Codes Reference

| Code | Meaning | Common Cause |
|:-----|:--------|:-------------|
| 200 | Success | Request completed successfully |
| 202 | Auth Failed | Invalid username/password |
| 400 | Bad Request | Validation error, invalid operation |
| 404 | Not Found | Resource does not exist |
| 422 | Validation Error | Missing required fields, constraint violation |
| 500 | Server Error | Unexpected error, check logs |
| 501 | Database Error | Query failure, constraint violation |

---

<div style="text-align: center; color: #64748b; font-size: 11px; margin-top: 40px; padding-top: 20px; border-top: 1px solid #e2e8f0;">
<strong style="color: #001e35;">Allomate Solutions</strong> | Distributor Portal | Technical Reference<br>
<span style="color: #94a3b8;">Last Updated: January 2025</span>
</div>
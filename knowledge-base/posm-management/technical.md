# Technical Reference: POSM (Point of Sale Material)

<div style="background-color: #ecfdf5; border-left: 4px solid #047857; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #001e35;">Document Type:</strong> Technical Documentation | <strong style="color: #001e35;">Module:</strong> POSM Management | <strong style="color: #001e35;">Audience:</strong> Developers, QA Engineers
</div>

<div style="background-color: #fffbeb; border-left: 4px solid #b45309; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #b45309;">Prerequisites:</strong> <span style="color: #334155;">Read the Business Overview first to understand the business context before diving into technical details.</span>
</div>

---

## How to Use This Document

This is a reference document, not a tutorial. You do not need to read it cover to cover or memorize it.

**Use it when you need to:**
- Understand database table structures → Jump to Database Schema
- Build or test an API endpoint → Jump to API Reference
- Understand validation rules → Jump to Business Rules and Validations
- Trace a workflow end to end → Jump to Workflows
- Find code file locations → Jump to Code Structure

<div style="background-color: #eff6ff; border-left: 4px solid #1e40af; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #1e40af;">Tip:</strong> <span style="color: #334155;">Use your browser's Find function (Ctrl+F) to search for specific table names, field names, or API routes.</span>
</div>

---

## Quick Reference Cards

<div style="background-color: #eff6ff; border: 2px solid #1e40af; border-radius: 8px; padding: 20px; margin: 24px 0;">

### POSM Status Codes

| Code | Status | Description |
|:----:|:-------|:------------|
| 0 | Pending | Assigned but not deployed |
| 1 | Deployed/Active | Physically at retailer |
| 2 | Removed | Taken back from retailer |
| 3 | Transferred | Moved to different retailer |
| 4 | Damaged | Marked as unusable |
| 5 | Deleted | Soft deleted from system |

</div>

<div style="background-color: #eff6ff; border: 2px solid #1e40af; border-radius: 8px; padding: 20px; margin: 24px 0;">

### Deployment Rules (deploy_rule)

| Value | Rule Type | Eligibility |
|:-----:|:----------|:------------|
| 1 | Open | All retailers in geography |
| 2 | Segment Based | Only matching segments |
| 3 | Channel Based | Only matching channels |
| 4 | Specific Retailer | Named retailers only |

</div>

<div style="background-color: #eff6ff; border: 2px solid #1e40af; border-radius: 8px; padding: 20px; margin: 24px 0;">

### Tag Types (tag)

| Value | Type | Links To |
|:-----:|:-----|:---------|
| 0 | None | No product association |
| 1 | Product | inventory_items table |
| 2 | Brand | brands table |
| 3 | Category | main_categories table |

</div>

<div style="background-color: #eff6ff; border: 2px solid #1e40af; border-radius: 8px; padding: 20px; margin: 24px 0;">

### Geographic Tag (geo_tag)

| Value | Level | Assignment Granularity |
|:-----:|:------|:-----------------------|
| 1 | Region | Broadest assignment |
| 2 | Area | Mid level assignment |
| 3 | Territory | Most granular assignment |

</div>

<div style="background-color: #eff6ff; border: 2px solid #1e40af; border-radius: 8px; padding: 20px; margin: 24px 0;">

### Adjustment Type Flags

| Flag | Action | Status Result |
|:----:|:-------|:--------------|
| 1 | Transfer | status = 3 |
| 2 | Remove | status = 2 |
| 3 | Damage | status = 4 |

</div>

<div style="background-color: #eff6ff; border: 2px solid #1e40af; border-radius: 8px; padding: 20px; margin: 24px 0;">

### Planogram Assignment Types

| Value | Type | Criteria Used |
|:-----:|:-----|:--------------|
| 1 | Channel Based | Territory + Segment + Channel |
| 2 | Classification Based | Territory + Classification + Range |

</div>

---

## Database Schema

### Overview

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin: 16px 0;">

| Table | Purpose | Key Columns |
|:------|:--------|:------------|
| pos_material | Master POSM definitions | id, title, quantity, deploy_rule, tag |
| pos_material_items | Product/Brand/Category links | pos_id, product_id, brand_id, category_id |
| pos_material_assignment | Geographic quantity assignments | pos_id, region_id/area_id/territory_id, qty |
| pos_deployment_criteria | Segment/Channel eligibility | pos_id, segment_id, channel_id |
| posm_retailers | Individual asset deployments | pos_id, asset_id, retailer_id, status |
| posm_adjustment_types | Adjustment reason definitions | type_name, reason_name, flag |
| posm_reasons | Reason codes with photo requirements | reason, require_picture |
| posm_planograms | Planogram definitions | posm_id, title, assignment_type |
| posm_planograms_media | Planogram images | planogram_id, image_path |
| posm_planogram_assignment | Planogram targeting | planogram_id, territory_id, channel_id |
| merchandiser_posm_visits | Visit records with images | pos_id, asset_id, retailer_id, pre_image, post_image |
| merchandiser_posm_audits | Product availability audits | item_id, audit_type, is_available, qty |

</div>

---

### Core POSM Tables

<details open>
<summary style="font-weight: 600; color: #001e35; cursor: pointer; padding: 8px 0;">pos_material - Master POSM Assets</summary>

<div style="padding: 12px 0;">

<div style="background-color: #eff6ff; border-left: 4px solid #1e40af; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #1e40af;">Purpose:</strong> <span style="color: #334155;">Stores the master definition of each POSM material including name, total quantity, deployment rules, and product associations.</span>
</div>

**Identity Fields**

| Column | Type | Nullable | Description |
|:-------|:-----|:--------:|:------------|
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">id</mark> | int | No | Primary Key, auto increment |
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">title</mark> | varchar(255) | No | Material name (e.g., "Summer Standee 2026") |

**Business Fields**

| Column | Type | Nullable | Description |
|:-------|:-----|:--------:|:------------|
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">quantity</mark> | int | No | Total units available for deployment |
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">deploy_rule</mark> | int | No | 1=Open, 2=Segment, 3=Channel, 4=Specific Retailer |
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">tag</mark> | int | No | 0=None, 1=Product, 2=Brand, 3=Category |
| picture | varchar(500) | Yes | Image URL path |
| geo_tag | int | Yes | 1=Region, 2=Area, 3=Territory (set during assignment) |

**Audit Fields**

| Column | Type | Nullable | Description |
|:-------|:-----|:--------:|:------------|
| created_at | datetime | Yes | Record creation timestamp |
| created_by | int | Yes | User ID who created |
| updated_at | datetime | Yes | Last modification timestamp |
| updated_by | int | Yes | User ID who last modified |

</div>
</details>

<details>
<summary style="font-weight: 600; color: #001e35; cursor: pointer; padding: 8px 0;">pos_material_items - Product/Brand/Category Links</summary>

<div style="padding: 12px 0;">

<div style="background-color: #eff6ff; border-left: 4px solid #1e40af; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #1e40af;">Purpose:</strong> <span style="color: #334155;">Links POSM materials to products, brands, or categories for sales impact tracking. Multiple items can be linked to one POSM.</span>
</div>

**Identity Fields**

| Column | Type | Nullable | Description |
|:-------|:-----|:--------:|:------------|
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">id</mark> | int | No | Primary Key |
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">pos_id</mark> | int FK | No | References pos_material.id |

**Relationship Fields**

| Column | Type | Nullable | Description |
|:-------|:-----|:--------:|:------------|
| product_id | int FK | Yes | References inventory_items.id (when tag=1) |
| brand_id | int FK | Yes | References brands.id (when tag=2) |
| category_id | int FK | Yes | References main_categories.id (when tag=3) |

**Audit Fields**

| Column | Type | Nullable | Description |
|:-------|:-----|:--------:|:------------|
| created_at | datetime | Yes | Record creation timestamp |
| created_by | int | Yes | User ID who created |

</div>
</details>

<details>
<summary style="font-weight: 600; color: #001e35; cursor: pointer; padding: 8px 0;">pos_material_assignment - Geographic Assignments</summary>

<div style="padding: 12px 0;">

<div style="background-color: #eff6ff; border-left: 4px solid #1e40af; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #1e40af;">Purpose:</strong> <span style="color: #334155;">Stores quantity allocations to geographic units (regions, areas, or territories) along with deployment and visit tracking date ranges.</span>
</div>

**Identity Fields**

| Column | Type | Nullable | Description |
|:-------|:-----|:--------:|:------------|
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">id</mark> | int | No | Primary Key |
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">pos_id</mark> | int FK | No | References pos_material.id |

**Geographic Fields** (Only one will be populated based on geo_tag)

| Column | Type | Nullable | Description |
|:-------|:-----|:--------:|:------------|
| region_id | int FK | Yes | References regions.id (when geo_tag=1) |
| area_id | int FK | Yes | References areas.id (when geo_tag=2) |
| territory_id | int FK | Yes | References territories.id (when geo_tag=3) |

**Business Fields**

| Column | Type | Nullable | Description |
|:-------|:-----|:--------:|:------------|
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">qty</mark> | int | No | Quantity allocated to this geographic unit |
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">active_from</mark> | date | No | Deployment start date |
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">active_till</mark> | date | No | Deployment end date |
| visit_tracking_from | date | Yes | Visit tracking start date |
| visit_tracking_till | date | Yes | Visit tracking end date |

**Audit Fields**

| Column | Type | Nullable | Description |
|:-------|:-----|:--------:|:------------|
| created_at | datetime | Yes | Record creation timestamp |
| created_by | int | Yes | User ID who created |
| updated_at | datetime | Yes | Last modification timestamp |
| updated_by | int | Yes | User ID who last modified |

</div>
</details>

<details>
<summary style="font-weight: 600; color: #001e35; cursor: pointer; padding: 8px 0;">pos_deployment_criteria - Segment/Channel Eligibility</summary>

<div style="padding: 12px 0;">

<div style="background-color: #eff6ff; border-left: 4px solid #1e40af; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #1e40af;">Purpose:</strong> <span style="color: #334155;">Stores eligibility criteria for deploy_rule 2 (Segment Based) and 3 (Channel Based). Multiple criteria records can exist per POSM.</span>
</div>

**Identity Fields**

| Column | Type | Nullable | Description |
|:-------|:-----|:--------:|:------------|
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">id</mark> | int | No | Primary Key |
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">pos_id</mark> | int FK | No | References pos_material.id |

**Criteria Fields**

| Column | Type | Nullable | Description |
|:-------|:-----|:--------:|:------------|
| segment_id | int FK | Yes | For deploy_rule=2, references segments.id |
| channel_id | int FK | Yes | For deploy_rule=3, references channels.id |

**Audit Fields**

| Column | Type | Nullable | Description |
|:-------|:-----|:--------:|:------------|
| created_at | datetime | Yes | Record creation timestamp |
| created_by | int | Yes | User ID who created |
| updated_at | datetime | Yes | Last modification timestamp |
| updated_by | int | Yes | User ID who last modified |

</div>
</details>

---

### Retailer Deployment Tables

<details open>
<summary style="font-weight: 600; color: #001e35; cursor: pointer; padding: 8px 0;">posm_retailers - Individual Asset Deployments</summary>

<div style="padding: 12px 0;">

<div style="background-color: #eff6ff; border-left: 4px solid #1e40af; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #1e40af;">Purpose:</strong> <span style="color: #334155;">Tracks individual POSM assets with unique IDs, their assigned retailers, deployment status, and lifecycle events (transfers, removals, damages).</span>
</div>

**Identity Fields**

| Column | Type | Nullable | Description |
|:-------|:-----|:--------:|:------------|
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">id</mark> | int | No | Primary Key |
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">pos_id</mark> | int FK | No | References pos_material.id |
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">asset_id</mark> | varchar(255) | No | Unique asset identifier (e.g., "SS_000001") |
| unique_key | varchar(255) | Yes | Alternative unique identifier |

**Assignment Fields**

| Column | Type | Nullable | Description |
|:-------|:-----|:--------:|:------------|
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">retailer_id</mark> | int FK | No | References retailers_details.id |
| route_id | int FK | Yes | References routes.id |
| order_booker_id | int FK | Yes | References employees.id |
| distributor_id | int FK | Yes | References distributor_details.id |

**Geographic Fields**

| Column | Type | Nullable | Description |
|:-------|:-----|:--------:|:------------|
| region_id | int FK | Yes | References regions.id |
| area_id | int FK | Yes | References areas.id |
| territory_id | int FK | Yes | References territories.id |
| locality_id | int FK | Yes | References localities.id |
| neighbourhood_id | int FK | Yes | References neighbourhoods.id |

**Classification Fields**

| Column | Type | Nullable | Description |
|:-------|:-----|:--------:|:------------|
| segment_id | int FK | Yes | References segments.id |
| channel_id | int FK | Yes | References channels.id |

**Status and Lifecycle Fields**

| Column | Type | Nullable | Description |
|:-------|:-----|:--------:|:------------|
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">status</mark> | int | No | 0=Pending, 1=Active, 2=Removed, 3=Transferred, 4=Damaged, 5=Deleted |
| deploy_date | date | Yes | Physical deployment date |
| transfer_date | date | Yes | Transfer date (when status=3) |
| removal_date | date | Yes | Removal date (when status=2) |
| transfer_to | int FK | Yes | Target retailer ID for transfer |
| transfer_from | int FK | Yes | Source retailer ID for transfer |
| remove_by | int FK | Yes | Employee ID who removed |
| reason_id | int FK | Yes | References posm_adjustment_types.id |
| comments | text | Yes | Notes about adjustment |

**Media and Metadata Fields**

| Column | Type | Nullable | Description |
|:-------|:-----|:--------:|:------------|
| picture | varchar(500) | Yes | Deployment photo path |
| added_by | int | Yes | 1=Upload (Excel), 2=App/Web |
| child_retailers | json | Yes | For merged retailers |

**Audit Fields**

| Column | Type | Nullable | Description |
|:-------|:-----|:--------:|:------------|
| created_at | datetime | Yes | Record creation timestamp |
| created_by | int | Yes | User ID who created |
| updated_at | datetime | Yes | Last modification timestamp |
| updated_by | int | Yes | User ID who last modified |
| deleted_at | datetime | Yes | Soft delete timestamp |
| deleted_by | int | Yes | User ID who deleted |

</div>
</details>

<details>
<summary style="font-weight: 600; color: #001e35; cursor: pointer; padding: 8px 0;">posm_adjustment_types - Adjustment Reason Definitions</summary>

<div style="padding: 12px 0;">

<div style="background-color: #eff6ff; border-left: 4px solid #1e40af; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #1e40af;">Purpose:</strong> <span style="color: #334155;">Defines the available adjustment actions (Transfer, Remove, Damage) with specific reasons for each.</span>
</div>

| Column | Type | Nullable | Description |
|:-------|:-----|:--------:|:------------|
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">id</mark> | int | No | Primary Key |
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">type_name</mark> | varchar(100) | No | Type category (Transfer/Remove/Damage) |
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">reason_name</mark> | varchar(255) | No | Specific reason text |
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">flag</mark> | int | No | 1=Transfer, 2=Remove, 3=Damage |
| created_at | datetime | Yes | Record creation timestamp |
| created_by | int | Yes | User ID who created |
| updated_at | datetime | Yes | Last modification timestamp |
| updated_by | int | Yes | User ID who last modified |

**Example Data:**

| id | type_name | reason_name | flag |
|:--:|:----------|:------------|:----:|
| 1 | Transfer | Moving to new location | 1 |
| 2 | Remove | No longer needed | 2 |
| 3 | Remove | Retailer closed | 2 |
| 4 | Damage | Physical damage | 3 |
| 5 | Damage | Weather damage | 3 |

</div>
</details>

<details>
<summary style="font-weight: 600; color: #001e35; cursor: pointer; padding: 8px 0;">posm_reasons - Reason Codes</summary>

<div style="padding: 12px 0;">

<div style="background-color: #eff6ff; border-left: 4px solid #1e40af; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #1e40af;">Purpose:</strong> <span style="color: #334155;">Stores reason codes that can be used during merchandiser visits when POSM is not found or has issues. Includes photo requirement flag.</span>
</div>

| Column | Type | Nullable | Description |
|:-------|:-----|:--------:|:------------|
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">id</mark> | int | No | Primary Key |
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">reason</mark> | varchar(255) | No | Reason text |
| require_picture | tinyint | Yes | 0=No photo required, 1=Photo required |
| created_at | datetime | Yes | Record creation timestamp |
| created_by | int | Yes | User ID who created |

</div>
</details>

---

### Planogram Tables

<details>
<summary style="font-weight: 600; color: #001e35; cursor: pointer; padding: 8px 0;">posm_planograms - Planogram Definitions</summary>

<div style="padding: 12px 0;">

<div style="background-color: #eff6ff; border-left: 4px solid #1e40af; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #1e40af;">Purpose:</strong> <span style="color: #334155;">Defines planogram visual guides for POSM materials. Each POSM can have multiple planograms for different scenarios.</span>
</div>

| Column | Type | Nullable | Description |
|:-------|:-----|:--------:|:------------|
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">id</mark> | int | No | Primary Key |
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">posm_id</mark> | int FK | No | References pos_material.id |
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">title</mark> | varchar(255) | No | Planogram name |
| description | text | Yes | Detailed description |
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">assignment_type</mark> | int | No | 1=Channel Based, 2=Classification Based |
| status | int | Yes | 0=Inactive, 1=Active |
| created_at | datetime | Yes | Record creation timestamp |
| created_by | int | Yes | User ID who created |
| updated_at | datetime | Yes | Last modification timestamp |
| updated_by | int | Yes | User ID who last modified |

</div>
</details>

<details>
<summary style="font-weight: 600; color: #001e35; cursor: pointer; padding: 8px 0;">posm_planograms_media - Planogram Images</summary>

<div style="padding: 12px 0;">

<div style="background-color: #eff6ff; border-left: 4px solid #1e40af; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #1e40af;">Purpose:</strong> <span style="color: #334155;">Stores image files associated with planograms. Each planogram can have multiple images.</span>
</div>

| Column | Type | Nullable | Description |
|:-------|:-----|:--------:|:------------|
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">id</mark> | int | No | Primary Key |
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">planogram_id</mark> | int FK | No | References posm_planograms.id |
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">image_path</mark> | varchar(500) | No | Image URL path |
| status | int | Yes | 0=Inactive, 1=Active |
| created_at | datetime | Yes | Record creation timestamp |
| created_by | int | Yes | User ID who created |
| updated_at | datetime | Yes | Last modification timestamp |
| updated_by | int | Yes | User ID who last modified |

</div>
</details>

<details>
<summary style="font-weight: 600; color: #001e35; cursor: pointer; padding: 8px 0;">posm_planogram_assignment - Planogram Targeting</summary>

<div style="padding: 12px 0;">

<div style="background-color: #eff6ff; border-left: 4px solid #1e40af; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #1e40af;">Purpose:</strong> <span style="color: #334155;">Defines which retailers see which planograms based on territory, segment, channel, or classification criteria.</span>
</div>

**Identity Fields**

| Column | Type | Nullable | Description |
|:-------|:-----|:--------:|:------------|
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">id</mark> | int | No | Primary Key |
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">planogram_id</mark> | int FK | No | References posm_planograms.id |

**Geographic Fields**

| Column | Type | Nullable | Description |
|:-------|:-----|:--------:|:------------|
| region_id | int FK | Yes | References regions.id |
| area_id | int FK | Yes | References areas.id |
| territory_id | int FK | Yes | References territories.id |

**Assignment Criteria Fields**

| Column | Type | Nullable | Description |
|:-------|:-----|:--------:|:------------|
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">assignment_type</mark> | int | No | 1=Channel, 2=Classification |
| segment_id | int FK | Yes | For type 1, references segments.id |
| channel_id | int FK | Yes | For type 1, references channels.id |
| classification_id | int FK | Yes | For type 2, references classifications.id |
| classification_range_id | int FK | Yes | For type 2, references classification_ranges.id |

**Status Fields**

| Column | Type | Nullable | Description |
|:-------|:-----|:--------:|:------------|
| status | int | Yes | 0=Inactive, 1=Active |
| created_at | datetime | Yes | Record creation timestamp |
| created_by | int | Yes | User ID who created |
| updated_at | datetime | Yes | Last modification timestamp |
| updated_by | int | Yes | User ID who last modified |

</div>
</details>

---

### Visit and Audit Tables

<details>
<summary style="font-weight: 600; color: #001e35; cursor: pointer; padding: 8px 0;">merchandiser_posm_visits - Visit Records</summary>

<div style="padding: 12px 0;">

<div style="background-color: #eff6ff; border-left: 4px solid #1e40af; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #1e40af;">Purpose:</strong> <span style="color: #334155;">Records merchandiser visits to retailers for POSM verification, including pre/post images and manager corrections.</span>
</div>

**Identity Fields**

| Column | Type | Nullable | Description |
|:-------|:-----|:--------:|:------------|
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">id</mark> | int | No | Primary Key |
| merchandiser_visit_summary_id | int FK | Yes | References parent visit summary |
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">pos_id</mark> | int FK | No | References pos_material.id |
| asset_id | varchar(255) | Yes | Unique asset identifier |

**Assignment Fields**

| Column | Type | Nullable | Description |
|:-------|:-----|:--------:|:------------|
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">employee_id</mark> | int FK | No | Merchandiser who visited |
| route_id | int FK | Yes | Route assignment |
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">retailer_id</mark> | int FK | No | Retailer visited |

**Image Fields**

| Column | Type | Nullable | Description |
|:-------|:-----|:--------:|:------------|
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">pre_image</mark> | varchar(500) | Yes | Before image path |
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">post_image</mark> | varchar(500) | Yes | After image path |
| updated_pre_image | varchar(500) | Yes | Manager corrected before image |
| updated_post_image | varchar(500) | Yes | Manager corrected after image |

**Issue Fields**

| Column | Type | Nullable | Description |
|:-------|:-----|:--------:|:------------|
| reason_id | int FK | Yes | If POSM not found, reason code |
| reason_picture | varchar(500) | Yes | Evidence photo for issue |

**Geographic Fields**

| Column | Type | Nullable | Description |
|:-------|:-----|:--------:|:------------|
| region_id | int FK | Yes | References regions.id |
| area_id | int FK | Yes | References areas.id |
| territory_id | int FK | Yes | References territories.id |
| locality_id | int FK | Yes | References localities.id |
| neighbourhood_id | int FK | Yes | References neighbourhoods.id |
| segment_id | int FK | Yes | References segments.id |
| channel_id | int FK | Yes | References channels.id |

**Audit Fields**

| Column | Type | Nullable | Description |
|:-------|:-----|:--------:|:------------|
| created_at | datetime | Yes | Visit timestamp |
| updated_by | int | Yes | Manager who corrected images |
| updated_at | datetime | Yes | Correction timestamp |

</div>
</details>

<details>
<summary style="font-weight: 600; color: #001e35; cursor: pointer; padding: 8px 0;">merchandiser_posm_audits - Product Availability Audits</summary>

<div style="padding: 12px 0;">

<div style="background-color: #eff6ff; border-left: 4px solid #1e40af; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #1e40af;">Purpose:</strong> <span style="color: #334155;">Records product availability and quantity audits performed during POSM visits. Used for measuring POSM impact on stock levels.</span>
</div>

**Identity Fields**

| Column | Type | Nullable | Description |
|:-------|:-----|:--------:|:------------|
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">id</mark> | int | No | Primary Key |
| merchandiser_visit_summary_id | int FK | Yes | References parent visit summary |
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">employee_id</mark> | int FK | No | Merchandiser who audited |

**Product Fields**

| Column | Type | Nullable | Description |
|:-------|:-----|:--------:|:------------|
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">item_id</mark> | int FK | No | References inventory_items.id |
| pref_id | int FK | Yes | Product preference ID |

**Audit Data Fields**

| Column | Type | Nullable | Description |
|:-------|:-----|:--------:|:------------|
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">audit_type</mark> | enum | No | 'availability' or 'quantity' |
| <mark style="background-color: #fef3c7; padding: 1px 4px; border-radius: 2px;">is_available</mark> | varchar(10) | No | 'yes' or 'no' |
| qty | int | Yes | Stock count (units) |
| parent_qty | int | Yes | Stock count (cartons) |
| gross_value | double | Yes | Calculated stock value |

**Issue Fields**

| Column | Type | Nullable | Description |
|:-------|:-----|:--------:|:------------|
| reason_id | int FK | Yes | If unavailable, reason code |
| reason_picture | varchar(500) | Yes | Evidence photo |

**Geographic Fields** (Same as merchandiser_posm_visits)

</div>
</details>

---

### Entity Relationship Diagram

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; padding: 16px; margin: 16px 0; border-radius: 8px; overflow-x: auto; font-family: monospace;">

```
┌─────────────────────────────────────────────────────────────────────────────────────┐
│                           POSM DATABASE RELATIONSHIPS                                │
└─────────────────────────────────────────────────────────────────────────────────────┘

                                    ┌──────────────────┐
                                    │   pos_material   │
                                    │                  │
                                    │  id (PK)         │
                                    │  title           │
                                    │  quantity        │
                                    │  deploy_rule     │
                                    │  tag             │
                                    │  geo_tag         │
                                    └────────┬─────────┘
                                             │
            ┌────────────────────────────────┼────────────────────────────────┐
            │                                │                                │
            ▼                                ▼                                ▼
┌───────────────────────┐      ┌─────────────────────────┐      ┌─────────────────────────┐
│  pos_material_items   │      │ pos_material_assignment │      │ pos_deployment_criteria │
│                       │      │                         │      │                         │
│  id (PK)              │      │  id (PK)                │      │  id (PK)                │
│  pos_id (FK)──────────┤      │  pos_id (FK)────────────┤      │  pos_id (FK)────────────┤
│  product_id (FK)      │      │  region_id (FK)         │      │  segment_id (FK)        │
│  brand_id (FK)        │      │  area_id (FK)           │      │  channel_id (FK)        │
│  category_id (FK)     │      │  territory_id (FK)      │      │                         │
└───────────────────────┘      │  qty                    │      └─────────────────────────┘
                               │  active_from/till      │
                               └─────────────────────────┘

                                    ┌──────────────────┐
                                    │  posm_retailers  │
                                    │                  │
                                    │  id (PK)         │
                                    │  pos_id (FK)─────┼──────► pos_material
                                    │  asset_id        │
                                    │  retailer_id(FK) │──────► retailers_details
                                    │  route_id (FK)   │──────► routes
                                    │  order_booker_id │──────► employees
                                    │  distributor_id  │──────► distributor_details
                                    │  status          │
                                    │  reason_id (FK)──┼──────► posm_adjustment_types
                                    └────────┬─────────┘
                                             │
                                             ▼
                              ┌─────────────────────────────┐
                              │  merchandiser_posm_visits   │
                              │                             │
                              │  id (PK)                    │
                              │  pos_id (FK)────────────────┼──► pos_material
                              │  asset_id                   │
                              │  retailer_id (FK)           │──► retailers_details
                              │  employee_id (FK)           │──► employees
                              │  pre_image, post_image      │
                              └──────────────┬──────────────┘
                                             │
                                             ▼
                              ┌─────────────────────────────┐
                              │  merchandiser_posm_audits   │
                              │                             │
                              │  id (PK)                    │
                              │  employee_id (FK)           │──► employees
                              │  item_id (FK)               │──► inventory_items
                              │  audit_type, is_available   │
                              │  qty, gross_value           │
                              └─────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────────────────┐
│                              PLANOGRAM RELATIONSHIPS                                 │
└─────────────────────────────────────────────────────────────────────────────────────┘

┌──────────────────┐         ┌─────────────────────────┐         ┌─────────────────────────────┐
│  posm_planograms │         │  posm_planograms_media  │         │ posm_planogram_assignment   │
│                  │         │                         │         │                             │
│  id (PK)         │◄────────│  planogram_id (FK)      │         │  id (PK)                    │
│  posm_id (FK)────┼──► pos_material                   │         │  planogram_id (FK)──────────┼──► posm_planograms
│  title           │         │  image_path             │         │  territory_id (FK)          │
│  assignment_type │         │  status                 │         │  segment_id (FK)            │
│  status          │         │                         │         │  channel_id (FK)            │
│                  │         │                         │         │  classification_id (FK)     │
└──────────────────┘         └─────────────────────────┘         └─────────────────────────────┘
```

</div>

---

## API Reference

### All Endpoints Overview

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin: 16px 0;">

#### POSM Material Endpoints

| Method | Route | Purpose |
|:-------|:------|:--------|
| <span style="background-color: #047857; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">GET</span> | `/pos-materials` | List all POSM materials |
| <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">POST</span> | `/SaveNewPosMaterial` | Create or update POSM material |
| <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">POST</span> | `/delete_pos_material/{id}` | Delete POSM material |

#### Assignment Endpoints

| Method | Route | Purpose |
|:-------|:------|:--------|
| <span style="background-color: #047857; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">GET</span> | `/pos-material-assignment/{id?}/{type?}` | View assignment form |
| <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">POST</span> | `/SavePosMaterialAssignment` | Save geographic assignment |
| <span style="background-color: #047857; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">GET</span> | `/getDistributorOrderbookerRetailer/{pageType?}` | Get hierarchy for manual assignment |
| <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">POST</span> | `/save-posm-retailer` | Save manual retailer assignment |
| <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">POST</span> | `/posm-specific-retailer-sheet` | Upload bulk assignment Excel |
| <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">POST</span> | `/save-posm-retailer-sheet` | Save bulk assignment data |
| <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">POST</span> | `/remove-posm-retailer` | Adjust asset (transfer/remove/damage) |

#### Planogram Endpoints

| Method | Route | Purpose |
|:-------|:------|:--------|
| <span style="background-color: #047857; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">GET</span> | `/posm-planogram/{id}` | View planograms for POSM |
| <span style="background-color: #047857; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">GET</span> | `/get-posm-planogram-records` | Get planogram list (AJAX) |
| <span style="background-color: #047857; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">GET</span> | `/planogram-assignment/{posm_id}/{id?}` | Create/edit planogram form |
| <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">POST</span> | `/save-posm-planogram` | Save planogram details |
| <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">POST</span> | `/save-posm-planogram-assignment` | Save planogram assignment |
| <span style="background-color: #047857; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">GET</span> | `/posm-planogram-status-change` | Toggle planogram status |

#### Reporting Endpoints

| Method | Route | Purpose |
|:-------|:------|:--------|
| <span style="background-color: #047857; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">GET</span> | `/set-posm-tag-date` | View POSM assets |
| <span style="background-color: #047857; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">GET</span> | `/get-posm-report` | Get report data |
| <span style="background-color: #047857; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">GET</span> | `/posm-sales-report` | Sales report form |
| <span style="background-color: #047857; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">GET</span> | `/posm-sales-report/export` | Export report to Excel |

#### Bulk Operations Endpoints

| Method | Route | Purpose |
|:-------|:------|:--------|
| <span style="background-color: #047857; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">GET</span> | `/bulk-delete-posm` | View bulk delete page |
| <span style="background-color: #047857; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">GET</span> | `/import-posm-record-bulk` | Export assignments to Excel |
| <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">POST</span> | `/upload-delete-posm-sheet` | Process bulk deletions |

#### Visit Management Endpoints

| Method | Route | Purpose |
|:-------|:------|:--------|
| <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">POST</span> | `/update-pre-post-image` | Manager updates visit images |

</div>

---

### Primary CRUD Endpoints

<details open>
<summary style="font-weight: 600; color: #001e35; cursor: pointer; padding: 8px 0;">POST /SaveNewPosMaterial - Create or Update POSM</summary>

<div style="padding: 12px 0;">

<div style="background-color: #eff6ff; border-left: 4px solid #1e40af; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #1e40af;">Purpose:</strong> <span style="color: #334155;">Creates a new POSM material or updates an existing one. Handles image upload and product/brand/category linking.</span>
</div>

**Controller:** `RetailerController@saveNewPosMaterial` (lines 521-577)

<span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">POST</span> `/SaveNewPosMaterial`

**Parameters**

| Parameter | Type | Required | Description |
|:----------|:-----|:--------:|:------------|
| id | int | No | POSM ID (for update), null for create |
| title | string | Yes | Material name |
| quantity | int | Yes | Total units available |
| deploy_rule | int | Yes | 1=Open, 2=Segment, 3=Channel, 4=Specific |
| picture | file | Yes* | Image file (*required for create) |
| tag | int | Yes | 0=None, 1=Product, 2=Brand, 3=Category |
| items | array | No | Product/Brand/Category IDs to link |

**Request Example**

```
POST /SaveNewPosMaterial
Content-Type: multipart/form-data

title: Summer Standee 2026
quantity: 500
deploy_rule: 4
picture: [file upload]
tag: 1
items[]: 101
items[]: 102
items[]: 103
```

**Success Response**

```json
{
    "status": true,
    "message": "POSM Material saved successfully",
    "data": {
        "id": 1,
        "title": "Summer Standee 2026",
        "quantity": 500,
        "deploy_rule": 4,
        "tag": 1,
        "picture": "/storage/retailers/summer_standee_123.jpg",
        "geo_tag": null
    }
}
```

**Error Response (Quantity Validation)**

```json
{
    "status": false,
    "message": "Quantity cannot be less than already deployed assets (350)"
}
```

**What Happens Behind the Scenes**

1. If `id` is provided, fetch existing record for update
2. Validate quantity (if editing, new qty >= deployed count)
3. Upload image to `/storage/retailers/` with unique filename
4. Insert/update `pos_material` record
5. Delete existing `pos_material_items` for this POSM
6. Insert new `pos_material_items` records for each item in `items` array
7. Return success response with POSM data

</div>
</details>

<details>
<summary style="font-weight: 600; color: #001e35; cursor: pointer; padding: 8px 0;">POST /SavePosMaterialAssignment - Save Geographic Assignment</summary>

<div style="padding: 12px 0;">

<div style="background-color: #eff6ff; border-left: 4px solid #1e40af; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #1e40af;">Purpose:</strong> <span style="color: #334155;">Assigns POSM quantities to geographic units (regions, areas, or territories) with deployment and tracking date ranges.</span>
</div>

**Controller:** `RetailerController@SavePosMaterialAssignment` (line 1243)

<span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">POST</span> `/SavePosMaterialAssignment`

**Parameters**

| Parameter | Type | Required | Description |
|:----------|:-----|:--------:|:------------|
| pos_material_id | int | Yes | POSM being assigned |
| deployment_from | date | Yes | Start date (YYYY-MM-DD) |
| deployment_till | date | Yes | End date (YYYY-MM-DD) |
| visit_tracking_from | date | Yes | Visit tracking start |
| visit_tracking_till | date | Yes | Visit tracking end |
| geo_level | string | Yes | "region", "area", or "territory" |
| qty_records | array | Yes | Array of {geo_id, qty} objects |

**Request Example**

```json
{
    "pos_material_id": 1,
    "deployment_from": "2026-02-01",
    "deployment_till": "2026-03-31",
    "visit_tracking_from": "2026-02-01",
    "visit_tracking_till": "2026-03-31",
    "geo_level": "area",
    "qty_records": [
        {"geo_id": 10, "qty": 150},
        {"geo_id": 11, "qty": 200},
        {"geo_id": 12, "qty": 150}
    ]
}
```

**Success Response**

```json
{
    "status": true,
    "message": "Assignment saved successfully"
}
```

**Error Response (Quantity Mismatch)**

```json
{
    "status": false,
    "message": "assignment qty not matched with total asset quantity"
}
```

**What Happens Behind the Scenes**

1. Validate sum of all qty_records equals pos_material.quantity
2. Delete existing `pos_material_assignment` records for this POSM
3. Update `pos_material.geo_tag` based on geo_level (1=region, 2=area, 3=territory)
4. Insert new `pos_material_assignment` records for each qty_record
5. If deploy_rule is 2 or 3, also save/update `pos_deployment_criteria` records

</div>
</details>

<details>
<summary style="font-weight: 600; color: #001e35; cursor: pointer; padding: 8px 0;">POST /posm-specific-retailer-sheet - Bulk Upload Retailer Assignment</summary>

<div style="padding: 12px 0;">

<div style="background-color: #eff6ff; border-left: 4px solid #1e40af; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #1e40af;">Purpose:</strong> <span style="color: #334155;">Uploads an Excel file to assign POSM assets to multiple retailers at once. Validates all data and returns preview before final save.</span>
</div>

**Controller:** `RetailerController@uploadSpecificRetailer` (line 1401)

<span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">POST</span> `/posm-specific-retailer-sheet`

**Parameters**

| Parameter | Type | Required | Description |
|:----------|:-----|:--------:|:------------|
| pos_id | int | Yes | POSM material ID |
| file | file | Yes | Excel file (.xlsx) |

**Excel Template Columns**

| Column | Required | Description |
|:-------|:--------:|:------------|
| shop_id | Yes | Retailer ID from retailers_details.id |
| shop_name | No | Retailer name (reference only) |
| distributor_name | Yes | Must match distributor_details.distributor_name |
| order_booker | Yes | Must match employee first + last name |
| route_name | Yes | Must match route.name |
| asset_qty | Yes | Number of POSM units for this retailer |

**Success Response (Preview)**

```json
{
    "status": true,
    "message": "Preview generated",
    "data": {
        "total_assets": 150,
        "deploy_limit": 500,
        "remaining_after": 350,
        "records": [
            {
                "shop_id": 12345,
                "shop_name": "Ahmed General Store",
                "distributor_name": "Karachi Dist Co",
                "order_booker": "Hamza Ahmed",
                "route_name": "Route A1",
                "asset_qty": 2,
                "valid": true
            }
        ]
    }
}
```

**Error Response (Exceeds Limit)**

```json
{
    "status": false,
    "message": "Asset QTY can't be greater than Deploy Limit (500)"
}
```

**Asset ID Generation Logic**

```
1. Get last asset_id for this POSM from posm_retailers
2. Extract numeric portion: "SS_000123" → 123
3. For each new unit, increment and format:
   - 123 + 1 = 124 → "SS_000124"
   - 123 + 2 = 125 → "SS_000125"
4. Asset ID format: {TITLE_INITIALS}_{6_DIGIT_SEQUENTIAL}
```

</div>
</details>

<details>
<summary style="font-weight: 600; color: #001e35; cursor: pointer; padding: 8px 0;">POST /remove-posm-retailer - Adjust Asset (Transfer/Remove/Damage)</summary>

<div style="padding: 12px 0;">

<div style="background-color: #eff6ff; border-left: 4px solid #1e40af; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #1e40af;">Purpose:</strong> <span style="color: #334155;">Adjusts a deployed POSM asset by transferring to another retailer, removing it, or marking it as damaged.</span>
</div>

**Controller:** `RetailerController@adjustPosmRetailers`

<span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">POST</span> `/remove-posm-retailer`

**Parameters**

| Parameter | Type | Required | Description |
|:----------|:-----|:--------:|:------------|
| posm_retailer_id | int | Yes | posm_retailers.id to adjust |
| adjustment_type_id | int | Yes | posm_adjustment_types.id |
| comments | string | No | Notes about adjustment |
| target_retailer_id | int | Conditional | Required for transfers (flag=1) |
| picture | file | No | Damage evidence photo |

**Request Example (Transfer)**

```json
{
    "posm_retailer_id": 1001,
    "adjustment_type_id": 1,
    "comments": "Shop relocated, moving to new location",
    "target_retailer_id": 12346
}
```

**Request Example (Remove)**

```json
{
    "posm_retailer_id": 1001,
    "adjustment_type_id": 2,
    "comments": "Campaign ended"
}
```

**Request Example (Damage)**

```json
{
    "posm_retailer_id": 1001,
    "adjustment_type_id": 4,
    "comments": "Torn during monsoon",
    "picture": [file upload]
}
```

**Success Response**

```json
{
    "status": true,
    "message": "Asset adjusted successfully"
}
```

**What Happens Behind the Scenes**

**For Transfer (flag=1):**
1. Update original posm_retailers record:
   - status = 3 (Transferred)
   - transfer_date = now
   - transfer_to = target_retailer_id
   - reason_id = adjustment_type_id
   - comments = user notes
2. Create new posm_retailers record at target retailer:
   - Same asset_id (preserved)
   - retailer_id = target_retailer_id
   - transfer_from = original_retailer_id
   - status = 0 (Pending)

**For Remove (flag=2):**
1. Update posm_retailers record:
   - status = 2 (Removed)
   - removal_date = now
   - remove_by = current_user
   - reason_id = adjustment_type_id
   - comments = user notes

**For Damage (flag=3):**
1. Update posm_retailers record:
   - status = 4 (Damaged)
   - reason_id = adjustment_type_id
   - comments = user notes
   - picture = uploaded damage photo path

</div>
</details>

---

### Planogram Endpoints [Senior]

<details>
<summary style="font-weight: 600; color: #001e35; cursor: pointer; padding: 8px 0;">POST /save-posm-planogram-assignment - Save Planogram Assignment</summary>

<div style="padding: 12px 0;">

<div style="background-color: #eff6ff; border-left: 4px solid #1e40af; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #1e40af;">Purpose:</strong> <span style="color: #334155;">Assigns a planogram to specific territories with segment/channel or classification criteria.</span>
</div>

**Controller:** `POSMs@savePOSMPlanogramAssignment` (line 247)

<span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">POST</span> `/save-posm-planogram-assignment`

**Parameters for Channel Based (assignment_type=1)**

| Parameter | Type | Required | Description |
|:----------|:-----|:--------:|:------------|
| planogram_id | int | Yes | posm_planograms.id |
| assignment_type | int | Yes | 1 for channel based |
| territories | array | Yes | Array of territory IDs |
| segments | array | Yes | Array of segment IDs |
| channels | array | Yes | Array of channel IDs |

**Parameters for Classification Based (assignment_type=2)**

| Parameter | Type | Required | Description |
|:----------|:-----|:--------:|:------------|
| planogram_id | int | Yes | posm_planograms.id |
| assignment_type | int | Yes | 2 for classification based |
| territories | array | Yes | Array of territory IDs |
| classification_id | int | Yes | Classification criteria ID |
| classification_range_ids | array | Yes | Array of classification range IDs |

**Request Example (Channel Based)**

```json
{
    "planogram_id": 5,
    "assignment_type": 1,
    "territories": [100, 101, 102],
    "segments": [1, 2],
    "channels": [5, 6]
}
```

**What Happens Behind the Scenes**

1. Delete existing posm_planogram_assignment records for this planogram
2. For each combination of territory + segment + channel (or classification):
   - Insert new posm_planogram_assignment record
3. Total records created = territories × segments × channels (for type 1)

</div>
</details>

---

### Visit Management Endpoints

<details>
<summary style="font-weight: 600; color: #001e35; cursor: pointer; padding: 8px 0;">POST /update-pre-post-image - Manager Image Correction</summary>

<div style="padding: 12px 0;">

<div style="background-color: #eff6ff; border-left: 4px solid #1e40af; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #1e40af;">Purpose:</strong> <span style="color: #334155;">Allows managers (designation flags 4, 9) to update/correct merchandiser visit images after submission.</span>
</div>

**Controller:** `POSMs@updatePrePostImage` (line 397)

<span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">POST</span> `/update-pre-post-image`

**Parameters**

| Parameter | Type | Required | Description |
|:----------|:-----|:--------:|:------------|
| visit_id | int | Yes | merchandiser_posm_visits.id |
| pre_image | file | No | Corrected before image |
| post_image | file | No | Corrected after image |

**Success Response**

```json
{
    "status": true,
    "message": "Images updated successfully"
}
```

**What Happens Behind the Scenes**

1. Verify current user has manager designation (flag 4 or 9)
2. Find merchandiser_posm_visits record by ID
3. If pre_image provided:
   - Upload to storage
   - Set updated_pre_image = new path
4. If post_image provided:
   - Upload to storage
   - Set updated_post_image = new path
5. Set updated_by = current user ID
6. Set updated_at = now

</div>
</details>

---

## Business Rules and Validations

### Quantity Validations

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin: 16px 0;">

| Rule | Validation | Error Message |
|:-----|:-----------|:--------------|
| Edit quantity | New qty >= deployed count | "Quantity cannot be less than already deployed assets (X)" |
| Geographic assignment | Sum of all assignments = material quantity | "assignment qty not matched with total asset quantity" |
| Bulk upload | Total upload qty <= remaining undeployed | "Asset QTY can't be greater than Deploy Limit (X)" |
| Manual assignment | Qty per retailer <= remaining for that geography | "Insufficient quantity available" |

</div>

### Deployment Rule Validations

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin: 16px 0;">

| deploy_rule | Required Data | Eligible Retailers |
|:------------|:--------------|:-------------------|
| 1 (Open) | None | All in assigned geography |
| 2 (Segment) | pos_deployment_criteria with segment_id | retailers_details.segment_id IN criteria |
| 3 (Channel) | pos_deployment_criteria with channel_id | retailers_details.retailer_type_id IN criteria |
| 4 (Specific) | posm_retailers records | Only explicitly assigned retailers |

</div>

### Status Transition Validations

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin: 16px 0;">

| From Status | Allowed Transitions | Not Allowed |
|:------------|:--------------------|:------------|
| 0 (Pending) | 1 (Deploy), 5 (Delete) | 2, 3, 4 |
| 1 (Deployed) | 2 (Remove), 3 (Transfer), 4 (Damage), 5 (Delete) | 0 |
| 2 (Removed) | 5 (Delete) | 0, 1, 3, 4 |
| 3 (Transferred) | 5 (Delete) | 0, 1, 2, 4 |
| 4 (Damaged) | 5 (Delete) | 0, 1, 2, 3 |
| 5 (Deleted) | None | All |

</div>

### Field Requirements by Entity

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin: 16px 0;">

**pos_material Required Fields**

| Field | Create | Update |
|:------|:------:|:------:|
| title | ✓ | ✓ |
| quantity | ✓ | ✓ |
| deploy_rule | ✓ | ✓ |
| tag | ✓ | ✓ |
| picture | ✓ | Optional |

**posm_retailers Required Fields**

| Field | Manual Assignment | Bulk Upload |
|:------|:-----------------:|:-----------:|
| pos_id | ✓ | ✓ |
| asset_id | Auto-generated | Auto-generated |
| retailer_id | ✓ | ✓ (shop_id) |
| distributor_id | ✓ | ✓ (distributor_name) |
| order_booker_id | ✓ | ✓ (order_booker) |
| route_id | ✓ | ✓ (route_name) |

</div>

---

## Workflows

### POSM Creation Workflow

<div style="background-color: #ecfdf5; border: 1px solid #6ee7b7; padding: 16px; margin: 16px 0; border-radius: 8px; overflow-x: auto; font-family: monospace;">

```
┌─────────────────────────────────────────────────────────────────────────────────┐
│                           POSM CREATION WORKFLOW                                 │
└─────────────────────────────────────────────────────────────────────────────────┘

    ┌─────────────┐
    │   START     │
    └──────┬──────┘
           │
           ▼
    ┌─────────────────────┐
    │  Enter Material     │
    │  Details            │
    │  - Title            │
    │  - Quantity         │
    │  - Deploy Rule      │
    │  - Upload Image     │
    └──────────┬──────────┘
               │
               ▼
    ┌─────────────────────┐      ┌─────────────────────┐
    │  Select Tag Type    │──────│  tag = 0 (None)     │──────┐
    │                     │      └─────────────────────┘      │
    └──────────┬──────────┘                                   │
               │                                              │
    ┌──────────┴──────────┐                                   │
    │                     │                                   │
    ▼                     ▼                                   │
┌─────────┐         ┌─────────┐                               │
│ tag = 1 │         │ tag = 2 │                               │
│ Product │         │  Brand  │                               │
└────┬────┘         └────┬────┘                               │
     │                   │                                    │
     ▼                   ▼                                    │
┌─────────────┐   ┌─────────────┐   ┌─────────────┐          │
│ Select SKUs │   │Select Brands│   │ tag = 3     │          │
│             │   │             │   │ Category    │          │
└──────┬──────┘   └──────┬──────┘   └──────┬──────┘          │
       │                 │                 │                  │
       │                 │                 ▼                  │
       │                 │          ┌─────────────┐           │
       │                 │          │Select Cats  │           │
       │                 │          └──────┬──────┘           │
       │                 │                 │                  │
       └────────────────┬┴─────────────────┘                  │
                        │                                     │
                        ▼                                     │
               ┌─────────────────┐                            │
               │     SAVE        │◄───────────────────────────┘
               └────────┬────────┘
                        │
           ┌────────────┴────────────┐
           │                         │
           ▼                         ▼
    ┌─────────────┐          ┌─────────────────┐
    │ pos_material│          │pos_material_items│
    │   created   │          │    created      │
    └─────────────┘          └─────────────────┘
```

</div>

**Trigger:** Admin clicks "Add New POSM Material"

**Preconditions:** User has admin permissions

**Effects:**
- One `pos_material` record created
- Zero or more `pos_material_items` records created (based on tag selection)

---

### Geographic Assignment Workflow

<div style="background-color: #ecfdf5; border: 1px solid #6ee7b7; padding: 16px; margin: 16px 0; border-radius: 8px; overflow-x: auto; font-family: monospace;">

```
┌─────────────────────────────────────────────────────────────────────────────────┐
│                        GEOGRAPHIC ASSIGNMENT WORKFLOW                            │
└─────────────────────────────────────────────────────────────────────────────────┘

    ┌─────────────┐
    │   START     │
    │ (POSM exists│
    │  qty = 500) │
    └──────┬──────┘
           │
           ▼
    ┌─────────────────────┐
    │  Set Date Ranges    │
    │  - Active From/Till │
    │  - Visit Track From │
    │  - Visit Track Till │
    └──────────┬──────────┘
               │
               ▼
    ┌─────────────────────┐
    │  Choose Geo Level   │
    │  ○ Region (geo_tag=1)
    │  ● Area (geo_tag=2) │
    │  ○ Territory (geo_tag=3)
    └──────────┬──────────┘
               │
               ▼
    ┌─────────────────────┐
    │  Assign Quantities  │
    │  per Geo Unit       │
    │                     │
    │  North: 150         │
    │  South: 200         │
    │  Central: 150       │
    │  ─────────────      │
    │  TOTAL: 500         │
    └──────────┬──────────┘
               │
               ▼
    ┌─────────────────────┐     ┌─────────────────────┐
    │  Validate Sum       │─NO─►│  ERROR: qty not     │
    │  Sum == 500?        │     │  matched with total │
    └──────────┬──────────┘     └─────────────────────┘
               │ YES
               ▼
    ┌─────────────────────┐
    │  If deploy_rule     │
    │  = 2 or 3           │
    │  Select Segments/   │
    │  Channels           │
    └──────────┬──────────┘
               │
               ▼
    ┌─────────────────────┐
    │       SAVE          │
    └──────────┬──────────┘
               │
    ┌──────────┴──────────┐
    │                     │
    ▼                     ▼
┌────────────────┐  ┌─────────────────────┐
│ pos_material   │  │ pos_material_       │
│ geo_tag = 2    │  │ assignment records  │
│ updated        │  │ created (3 records) │
└────────────────┘  └─────────────────────┘
```

</div>

---

### Asset Adjustment Workflow

<div style="background-color: #fef2f2; border: 1px solid #fca5a5; padding: 16px; margin: 16px 0; border-radius: 8px; overflow-x: auto; font-family: monospace;">

```
┌─────────────────────────────────────────────────────────────────────────────────┐
│                          ASSET ADJUSTMENT WORKFLOW                               │
└─────────────────────────────────────────────────────────────────────────────────┘

    ┌─────────────────┐
    │  Select Asset   │
    │  (status = 1)   │
    │  Deployed       │
    └────────┬────────┘
             │
             ▼
    ┌─────────────────────┐
    │  Choose Adjustment  │
    │  Type               │
    └────────┬────────────┘
             │
    ┌────────┼────────┬────────────────┐
    │        │        │                │
    ▼        ▼        ▼                ▼
┌────────┐ ┌────────┐ ┌────────┐
│Transfer│ │ Remove │ │ Damage │
│ flag=1 │ │ flag=2 │ │ flag=3 │
└───┬────┘ └───┬────┘ └───┬────┘
    │          │          │
    ▼          │          │
┌────────────┐ │          │
│Select      │ │          │
│Target      │ │          │
│Retailer    │ │          │
└───┬────────┘ │          │
    │          │          │
    ▼          ▼          ▼
┌────────────────────────────────────┐
│  Add Comments (Optional)           │
│  Upload Photo (for damage)         │
└─────────────────┬──────────────────┘
                  │
                  ▼
           ┌──────────┐
           │   SAVE   │
           └────┬─────┘
                │
    ┌───────────┼───────────┬───────────────┐
    │           │           │               │
    ▼           ▼           ▼               │
┌─────────┐ ┌─────────┐ ┌─────────┐         │
│Original │ │Original │ │Original │         │
│status=3 │ │status=2 │ │status=4 │         │
│transfer │ │removed  │ │damaged  │         │
│date set │ │date set │ │         │         │
└────┬────┘ └─────────┘ └─────────┘         │
     │                                      │
     ▼                                      │
┌───────────────────┐                       │
│ New posm_retailers│                       │
│ record created at │                       │
│ target retailer   │                       │
│ status = 0        │                       │
│ (Pending)         │                       │
└───────────────────┘                       │
```

</div>

---

## Cascading Updates

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin: 16px 0;">

| Action | Affected Tables | What Changes |
|:-------|:----------------|:-------------|
| Delete POSM Material | pos_material_items | All linked items deleted |
| Delete POSM Material | pos_material_assignment | All assignments deleted |
| Delete POSM Material | pos_deployment_criteria | All criteria deleted |
| Delete POSM Material | posm_retailers | All retailer records soft deleted |
| Delete POSM Material | posm_planograms | All planograms deleted |
| Update geo_level | pos_material_assignment | Existing assignments deleted, new ones created |
| Save Assignment | pos_deployment_criteria | Existing criteria replaced |
| Transfer Asset | posm_retailers | Original updated, new record created |
| Delete Planogram | posm_planogram_assignment | All assignments deleted |
| Delete Planogram | posm_planograms_media | All media deleted |

</div>

---

## Code Structure [Senior Developer Only]

<div style="background-color: #001e35; color: #94a3b8; padding: 16px; margin: 16px 0; border-radius: 8px; font-family: 'JetBrains Mono', Monaco, monospace; font-size: 13px; overflow-x: auto;">

```
app/
├── Http/
│   ├── Controllers/
│   │   ├── RetailerController.php        # POSM CRUD, assignment, adjustment
│   │   ├── POSMs.php                     # Viewing, planograms, visits
│   │   ├── BulkDeletePosmController.php  # Bulk operations
│   │   └── Reports/
│   │       └── POSMReportController.php  # Reporting
│   │
│   └── Traits/
│       └── POSMReportTrait.php           # Report generation logic
│
├── Models/
│   ├── PosMaterial.php                   # pos_material
│   ├── PosMaterialItems.php              # pos_material_items
│   ├── PosMaterialAssignment.php         # pos_material_assignment
│   ├── PosDeploymentRetailers.php        # posm_retailers
│   ├── PosMaterialRetailer.php           # pos_material_retailers
│   ├── PosmPlanogram.php                 # posm_planograms
│   ├── PosmPlanogramMedia.php            # posm_planograms_media
│   ├── PosmPlanogramAssignment.php       # posm_planogram_assignment
│   └── MerchandiserPosmVisits.php        # merchandiser_posm_visits
│
├── Imports/
│   └── SpecificRetailerImport.php        # Excel import for bulk upload
│
└── Console/
    └── Commands/
        ├── POSMPreSaleReportManagementCommand.php   # posm:pre-sale-report
        └── POSMPostSaleReportManagementCommand.php  # posm:post-sale-report

public/
└── js/
    └── custom/
        └── pos-material-assignment.js    # Frontend assignment logic
```

</div>

### Key Methods by Controller

**RetailerController.php**

| Method | Line | Purpose |
|:-------|:-----|:--------|
| saveNewPosMaterial() | 521-577 | Create/update POSM |
| posMaterialAssignment() | 1170 | Display assignment form |
| SavePosMaterialAssignment() | 1243 | Save assignment |
| uploadSpecificRetailer() | 1401 | Bulk upload |
| savePosmRetailerSheet() | - | Save bulk data |
| adjustPosmRetailers() | - | Transfer/remove/damage |
| getDistributorOrderbookerRetailer() | - | Get hierarchy for manual assignment |
| saveNewPosmRetailer() | - | Save manual assignment |

**POSMs.php**

| Method | Line | Purpose |
|:-------|:-----|:--------|
| posmPlanogram() | 106 | View planograms |
| getPosmPlanogramRecords() | 110 | Get planogram list |
| createPOSMPlanogram() | 151 | Create/edit form |
| savePOSMPlanogram() | 198 | Save planogram |
| savePOSMPlanogramAssignment() | 247 | Save assignment |
| posmPlanogramStatusChange() | 118 | Toggle status |
| updatePrePostImage() | 397 | Manager image correction |

---

## Dependencies

### External Packages

<div style="display: flex; flex-wrap: wrap; gap: 8px; margin: 16px 0;">
<span style="background-color: #eff6ff; color: #1e40af; padding: 4px 12px; border-radius: 16px; font-size: 12px; font-weight: 500;">Laravel Excel</span>
<span style="background-color: #ecfdf5; color: #047857; padding: 4px 12px; border-radius: 16px; font-size: 12px; font-weight: 500;">Intervention Image</span>
<span style="background-color: #fffbeb; color: #b45309; padding: 4px 12px; border-radius: 16px; font-size: 12px; font-weight: 500;">Laravel Storage</span>
</div>

### Internal Module Dependencies

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin: 16px 0;">

| POSM Depends On | For |
|:----------------|:----|
| Retailer Module | Retailer data (retailers_details) |
| Employee Module | Employee data (employees), designation flags |
| Geographic Module | Regions, areas, territories |
| Product Module | Products, brands, categories |
| Route Module | Route assignments |
| Distributor Module | Distributor data |

</div>

### What Depends on POSM

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin: 16px 0;">

| Module | Dependency |
|:-------|:-----------|
| Mobile App | POSM data for merchandiser visits |
| Reports Module | POSM data for sales impact reports |
| Dashboard | POSM deployment statistics |

</div>

---

<div style="text-align: center; color: #64748b; font-size: 11px; margin-top: 40px; padding-top: 20px; border-top: 1px solid #e2e8f0;">
<strong style="color: #001e35;">Allomate Solutions</strong> | POSM Management | Technical Reference<br>
<span style="color: #94a3b8;">Last Updated: January 2026</span>
</div>
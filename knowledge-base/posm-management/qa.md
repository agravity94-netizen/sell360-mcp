# QA Guide: POSM (Point of Sale Material)

<div style="background-color: #fffbeb; border-left: 4px solid #b45309; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #001e35;">Document Type:</strong> QA Test Intelligence | <strong style="color: #001e35;">Module:</strong> POSM Management | <strong style="color: #001e35;">Audience:</strong> QA Engineers
</div>

<div style="background-color: #fffbeb; border-left: 4px solid #b45309; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #b45309;">Prerequisites:</strong> <span style="color: #334155;">Read the Technical Reference first to understand the database schema, APIs, and business rules before designing test cases.</span>
</div>

---

## Quick Reference for QA

### Priority Matrix

<div style="background-color: #fef2f2; border: 2px solid #F12300; border-radius: 8px; padding: 20px; margin: 24px 0;">

| Priority | What to Test | Why |
|:--------:|:-------------|:----|
| <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> | Quantity validations (assignment sum = total) | Core business logic, data integrity |
| <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> | Asset ID uniqueness | Tracking integrity |
| <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> | Status transitions | Lifecycle correctness |
| <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> | Deployment rule filtering | Retailer eligibility |
| <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> | Bulk upload validation | Data import integrity |
| <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> | Transfer creates new record correctly | Asset continuity |
| <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P2</span> | Planogram assignment matching | Visual guide accuracy |
| <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P2</span> | Image upload and storage | Media handling |
| <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P2</span> | Date range validations | Campaign timing |
| <span style="background-color: #047857; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P3</span> | Soft delete behavior | Data recovery |
| <span style="background-color: #047857; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P3</span> | Audit field population | Traceability |
| <span style="background-color: #047857; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P3</span> | Report data accuracy | Analytics |

</div>

### Status Code Reference

<div style="background-color: #eff6ff; border: 2px solid #1e40af; border-radius: 8px; padding: 20px; margin: 24px 0;">

| Code | Status | Can Transition To | Cannot Transition To |
|:----:|:-------|:------------------|:---------------------|
| 0 | Pending | 1, 5 | 2, 3, 4 |
| 1 | Deployed | 2, 3, 4, 5 | 0 |
| 2 | Removed | 5 | 0, 1, 3, 4 |
| 3 | Transferred | 5 | 0, 1, 2, 4 |
| 4 | Damaged | 5 | 0, 1, 2, 3 |
| 5 | Deleted | None | All |

</div>

### Flag Reference

<div style="background-color: #eff6ff; border: 2px solid #1e40af; border-radius: 8px; padding: 20px; margin: 24px 0;">

| Field | Value | Meaning |
|:------|:-----:|:--------|
| deploy_rule | 1 | Open (all retailers eligible) |
| deploy_rule | 2 | Segment Based |
| deploy_rule | 3 | Channel Based |
| deploy_rule | 4 | Specific Retailer |
| tag | 0 | No product association |
| tag | 1 | Product linked |
| tag | 2 | Brand linked |
| tag | 3 | Category linked |
| geo_tag | 1 | Region level assignment |
| geo_tag | 2 | Area level assignment |
| geo_tag | 3 | Territory level assignment |
| adjustment flag | 1 | Transfer |
| adjustment flag | 2 | Remove |
| adjustment flag | 3 | Damage |
| added_by | 1 | Excel upload |
| added_by | 2 | App/Web manual |

</div>

### Risk Areas Summary

<div style="background-color: #fef2f2; border: 2px solid #b91c1c; border-radius: 8px; padding: 20px; margin: 24px 0;">

| Risk Area | Impact | Test Focus |
|:----------|:-------|:-----------|
| Quantity mismatch | Data corruption, over/under deployment | Boundary testing on sums |
| Duplicate asset IDs | Tracking failures, audit issues | Uniqueness constraints |
| Invalid status transitions | Broken lifecycle | State machine testing |
| Bulk upload errors | Mass data corruption | File validation, rollback |
| Concurrent edits | Race conditions | Multi user scenarios |
| Orphaned records | Data integrity | Cascade delete testing |

</div>

---

## Scope for QA

<div style="background-color: #ecfdf5; border-left: 4px solid #047857; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #047857;">In Scope:</strong>
</div>

- POSM material CRUD operations (create, read, update, delete)
- Geographic assignment (region/area/territory quantity allocation)
- Deployment rule enforcement (open, segment, channel, specific)
- Retailer assignment (manual and bulk upload)
- Asset lifecycle management (deploy, transfer, remove, damage)
- Planogram creation and assignment
- Merchandiser visit recording (pre/post images)
- Manager image correction functionality
- Bulk delete operations
- Report generation and data accuracy
- API endpoint validation
- Database integrity checks

<div style="background-color: #fef2f2; border-left: 4px solid #b91c1c; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #b91c1c;">Out of Scope:</strong>
</div>

- Retailer master data management (Retailer Module)
- Employee master data management (Employee Module)
- Geographic hierarchy setup (Geographic Module)
- Product/Brand/Category management (Product Module)
- Route scheduling (Route Module)
- Mobile app visit flow (Mobile App Team)
- Report UI/UX (Reports Module)
- User authentication and permissions (Auth Module)

---

## Validation Rules Matrix

### POSM Material Validations

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin: 16px 0;">

| Field/Rule | Validation | Test Approach | Priority |
|:-----------|:-----------|:--------------|:--------:|
| title | Required, max 255 chars | Empty, null, 256+ chars | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| quantity | Required, positive integer | 0, negative, decimal, null | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| quantity (edit) | New qty >= deployed count | Reduce below deployed | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| deploy_rule | Required, value 1-4 | 0, 5, null, string | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| tag | Required, value 0-3 | -1, 4, null, string | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| picture | Required on create | Missing file, invalid format | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| picture | Valid image format | PDF, exe, oversized | <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P2</span> |
| items | Required when tag > 0 | Empty array with tag=1 | <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P2</span> |
| items | Valid IDs for tag type | Non existent product ID | <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P2</span> |

</div>

### Geographic Assignment Validations

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin: 16px 0;">

| Field/Rule | Validation | Test Approach | Priority |
|:-----------|:-----------|:--------------|:--------:|
| Sum of qty | Must equal material quantity | Sum < total, Sum > total | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| geo_level | Single level only | Mixed region + area | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| deployment_from | Required, valid date | Null, invalid format | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| deployment_till | Required, >= deployment_from | Before start date | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| visit_tracking_from | Valid date | Invalid format | <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P2</span> |
| visit_tracking_till | >= visit_tracking_from | Before start date | <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P2</span> |
| geo_id | Must exist in system | Non existent region ID | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| qty per geo | Positive integer | 0, negative | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |

</div>

### Retailer Assignment Validations

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin: 16px 0;">

| Field/Rule | Validation | Test Approach | Priority |
|:-----------|:-----------|:--------------|:--------:|
| retailer_id | Must exist | Non existent ID | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| deploy limit | Total <= remaining undeployed | Exceed available qty | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| asset_id | Unique per POSM | Duplicate generation | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| distributor match | Retailer belongs to distributor | Mismatched distributor | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| order_booker match | OB serves this retailer | Wrong order booker | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| route match | Route includes retailer | Wrong route | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| segment eligibility | Retailer segment in criteria | Rule 2 with wrong segment | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| channel eligibility | Retailer channel in criteria | Rule 3 with wrong channel | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |

</div>

### Bulk Upload Validations

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin: 16px 0;">

| Field/Rule | Validation | Test Approach | Priority |
|:-----------|:-----------|:--------------|:--------:|
| File format | .xlsx only | .xls, .csv, .pdf | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| shop_id | Exists in retailers_details | Non existent shop | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| distributor_name | Exact match | Typo, partial match | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| order_booker | Exact match (first + last) | Wrong name format | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| route_name | Exact match | Typo, partial match | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| asset_qty | Positive integer | 0, negative, decimal | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| Total qty | <= deploy limit | Exceed remaining | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| Empty rows | Should be skipped | File with blank rows | <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P2</span> |
| Duplicate shop_id | Should be handled | Same shop twice | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |

</div>

### Asset Adjustment Validations

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin: 16px 0;">

| Field/Rule | Validation | Test Approach | Priority |
|:-----------|:-----------|:--------------|:--------:|
| Source status | Must be 1 (Deployed) | Adjust pending/removed | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| adjustment_type_id | Valid ID exists | Non existent type | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| target_retailer_id | Required for transfers | Transfer without target | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| target_retailer_id | Different from source | Transfer to same shop | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| picture | Required if reason requires | Damage without photo | <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P2</span> |

</div>

### Planogram Validations

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin: 16px 0;">

| Field/Rule | Validation | Test Approach | Priority |
|:-----------|:-----------|:--------------|:--------:|
| title | Required | Empty, null | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| posm_id | Must exist | Non existent POSM | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| assignment_type | Value 1 or 2 | 0, 3, null | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| At least one image | Required | Planogram without images | <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P2</span> |
| territories | Required for assignment | Empty territories array | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| segments/channels | Required for type 1 | Type 1 without channels | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| classification | Required for type 2 | Type 2 without class | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |

</div>

---

## Test Scenarios

### POSM Material Creation Scenarios

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin: 16px 0;">

| ID | Scenario | Preconditions | Expected Result | Priority |
|:---|:---------|:--------------|:----------------|:--------:|
| PM-01 | Create POSM with all valid data | Valid title, qty, rule, tag, image | POSM created, ID returned | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| PM-02 | Create POSM without title | All fields except title | Error: title required | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| PM-03 | Create POSM with zero quantity | qty = 0 | Error: invalid quantity | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| PM-04 | Create POSM with negative quantity | qty = -100 | Error: invalid quantity | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| PM-05 | Create POSM without image | All fields except picture | Error: image required | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| PM-06 | Create POSM with invalid image format | Upload PDF as picture | Error: invalid format | <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P2</span> |
| PM-07 | Create POSM with tag=1, no products | tag=1, items=[] | Error: products required | <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P2</span> |
| PM-08 | Create POSM with tag=0, products provided | tag=0, items=[1,2,3] | POSM created, items ignored | <span style="background-color: #047857; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P3</span> |
| PM-09 | Create POSM with very long title | title = 500 chars | Error or truncation | <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P2</span> |
| PM-10 | Create POSM with special chars in title | title = "Test <script>" | Sanitized/escaped | <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P2</span> |

</div>

### POSM Material Edit Scenarios

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin: 16px 0;">

| ID | Scenario | Preconditions | Expected Result | Priority |
|:---|:---------|:--------------|:----------------|:--------:|
| PE-01 | Edit title only | Existing POSM | Title updated, others unchanged | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| PE-02 | Increase quantity | qty 500 -> 600 | Quantity updated | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| PE-03 | Decrease qty above deployed | qty 500, deployed 200, new 300 | Quantity updated | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| PE-04 | Decrease qty below deployed | qty 500, deployed 350, new 300 | Error: cannot reduce below deployed | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| PE-05 | Change deploy_rule after assignment | Existing assignments | [Inferred] May require reassignment | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| PE-06 | Update without providing image | Existing POSM with image | Original image retained | <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P2</span> |
| PE-07 | Change tag type | tag 1 (Product) -> tag 2 (Brand) | Old items deleted, new items saved | <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P2</span> |

</div>

### Geographic Assignment Scenarios

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin: 16px 0;">

| ID | Scenario | Preconditions | Expected Result | Priority |
|:---|:---------|:--------------|:----------------|:--------:|
| GA-01 | Assign at region level, sum matches | qty=500, 3 regions total 500 | Assignment saved, geo_tag=1 | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| GA-02 | Assign at area level, sum matches | qty=500, 5 areas total 500 | Assignment saved, geo_tag=2 | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| GA-03 | Assign at territory level, sum matches | qty=500, 10 territories total 500 | Assignment saved, geo_tag=3 | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| GA-04 | Sum less than total | qty=500, assigned 450 | Error: qty not matched | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| GA-05 | Sum greater than total | qty=500, assigned 550 | Error: qty not matched | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| GA-06 | deployment_till before deployment_from | from=2026-03-01, till=2026-02-01 | Error: invalid date range | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| GA-07 | Reassign with different geo level | Existing region, change to area | Old assignments deleted, new created | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| GA-08 | Assign with Rule 2, add segments | deploy_rule=2 | pos_deployment_criteria created | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| GA-09 | Assign with Rule 3, add channels | deploy_rule=3 | pos_deployment_criteria created | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| GA-10 | Assign to non existent geography | Invalid region_id | Error: geography not found | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |

</div>

### Retailer Assignment Scenarios (Manual)

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin: 16px 0;">

| ID | Scenario | Preconditions | Expected Result | Priority |
|:---|:---------|:--------------|:----------------|:--------:|
| RA-01 | Assign to eligible retailer (Rule 1) | Open deployment | posm_retailers created, status=0 | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| RA-02 | Assign to eligible retailer (Rule 2) | Retailer segment in criteria | posm_retailers created | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| RA-03 | Assign to ineligible retailer (Rule 2) | Retailer segment NOT in criteria | Error: retailer not eligible | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| RA-04 | Assign to eligible retailer (Rule 3) | Retailer channel in criteria | posm_retailers created | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| RA-05 | Assign to ineligible retailer (Rule 3) | Retailer channel NOT in criteria | Error: retailer not eligible | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| RA-06 | Assign exceeding deploy limit | 500 total, 400 deployed, assign 150 | Error: exceeds limit | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| RA-07 | Verify asset_id generation | First assignment for POSM | asset_id = XX_000001 | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| RA-08 | Verify asset_id sequence | Existing assets up to XX_000050 | Next = XX_000051 | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| RA-09 | Assign multiple units to one retailer | qty=5 for one shop | 5 records with unique asset_ids | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| RA-10 | Verify added_by = 2 for manual | Manual assignment | added_by = 2 in record | <span style="background-color: #047857; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P3</span> |

</div>

### Bulk Upload Scenarios

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin: 16px 0;">

| ID | Scenario | Preconditions | Expected Result | Priority |
|:---|:---------|:--------------|:----------------|:--------:|
| BU-01 | Upload valid Excel with 10 rows | All data correct | Preview shown, 10 records ready | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| BU-02 | Upload with non existent shop_id | shop_id = 99999 | Row marked invalid | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| BU-03 | Upload with wrong distributor name | Typo in distributor_name | Row marked invalid | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| BU-04 | Upload with wrong order_booker | Non existent employee | Row marked invalid | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| BU-05 | Upload with wrong route_name | Typo in route | Row marked invalid | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| BU-06 | Upload total exceeds deploy limit | 500 limit, upload 600 | Error: exceeds limit | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| BU-07 | Upload .xls instead of .xlsx | Old Excel format | Error: invalid format | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| BU-08 | Upload with empty rows in middle | Rows 5-7 blank | Blank rows skipped | <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P2</span> |
| BU-09 | Upload with duplicate shop_id | Same shop twice | [Inferred] Both processed or merged | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| BU-10 | Verify added_by = 1 for upload | Bulk upload | added_by = 1 in all records | <span style="background-color: #047857; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P3</span> |
| BU-11 | Upload with asset_qty = 0 | One row has qty 0 | Row marked invalid or skipped | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| BU-12 | Large file upload (1000 rows) | Valid data, 1000 rows | All processed, performance acceptable | <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P2</span> |

</div>

### Asset Lifecycle Scenarios

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin: 16px 0;">

| ID | Scenario | Preconditions | Expected Result | Priority |
|:---|:---------|:--------------|:----------------|:--------:|
| AL-01 | Deploy pending asset | status=0 | status=1, deploy_date set | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| AL-02 | Transfer deployed asset | status=1, target selected | Original=3, new record=0 at target | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| AL-03 | Verify transfer preserves asset_id | Transfer asset SS_000050 | New record has asset_id SS_000050 | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| AL-04 | Remove deployed asset | status=1 | status=2, removal_date set | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| AL-05 | Mark deployed asset damaged | status=1 | status=4, reason_id set | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| AL-06 | Try transfer on pending asset | status=0 | Error: invalid status | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| AL-07 | Try transfer on removed asset | status=2 | Error: invalid status | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| AL-08 | Transfer to same retailer | target = source | Error: same retailer | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| AL-09 | Soft delete asset | Any status | status=5, deleted_at set | <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P2</span> |
| AL-10 | Verify transfer_from/transfer_to | Transfer A to B | Original: transfer_to=B, New: transfer_from=A | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |

</div>

### Planogram Scenarios

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin: 16px 0;">

| ID | Scenario | Preconditions | Expected Result | Priority |
|:---|:---------|:--------------|:----------------|:--------:|
| PL-01 | Create planogram with images | Valid POSM, title, images | Planogram created, status=1 | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| PL-02 | Assign type 1 (channel based) | Territories, segments, channels | Assignment records created | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| PL-03 | Assign type 2 (classification) | Territories, classification | Assignment records created | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| PL-04 | Toggle planogram status | status=1 | status=0 | <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P2</span> |
| PL-05 | Multiple planograms for one POSM | POSM with existing planogram | Second planogram created | <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P2</span> |
| PL-06 | Verify assignment combinations | 3 territories × 2 segments × 2 channels | 12 assignment records | <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P2</span> |
| PL-07 | Reassign planogram | Existing assignments | Old deleted, new created | <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P2</span> |

</div>

### Merchandiser Visit Scenarios

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin: 16px 0;">

| ID | Scenario | Preconditions | Expected Result | Priority |
|:---|:---------|:--------------|:----------------|:--------:|
| MV-01 | Record visit with pre/post images | Deployed asset at retailer | Visit record created with images | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| MV-02 | Manager updates pre_image | Visit exists, manager logged in | updated_pre_image set, updated_by set | <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P2</span> |
| MV-03 | Manager updates post_image | Visit exists, manager logged in | updated_post_image set | <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P2</span> |
| MV-04 | Non manager tries to update images | Regular employee | Error: unauthorized | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| MV-05 | Record product audit | Visit in progress | Audit record created with qty | <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P2</span> |
| MV-06 | Visit outside tracking dates | visit_tracking_from/till outside | [Inferred] Visit counted or not | <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P2</span> |

</div>

### Bulk Delete Scenarios

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin: 16px 0;">

| ID | Scenario | Preconditions | Expected Result | Priority |
|:---|:---------|:--------------|:----------------|:--------:|
| BD-01 | Export current assignments | POSM with 100 assignments | Excel with 100 rows | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| BD-02 | Upload with Delete action | 10 rows marked "Delete" | 10 records soft deleted | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| BD-03 | Upload mixed actions | 5 Delete, 5 unchanged | Only 5 deleted | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| BD-04 | Verify soft delete fields | Delete via bulk | status=5, deleted_at, deleted_by set | <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P2</span> |
| BD-05 | Delete non existent ID | ID not in system | Row skipped or error | <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P2</span> |

</div>

---

## Edge Cases and Risks

### Boundary Conditions

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin: 16px 0;">

| Condition | Test Approach | Risk Level |
|:----------|:--------------|:----------:|
| Quantity = 1 (minimum) | Create POSM with qty=1, assign all | <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">Medium</span> |
| Quantity = MAX_INT | Create with very large number | <span style="background-color: #047857; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">Low</span> |
| Asset ID at 999999 | Approach 6 digit limit | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">High</span> |
| 100% deployed then reduce qty | All assigned, try to edit qty down | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">High</span> |
| Assignment sum exactly matches | 500 assigned as 500 (edge) | <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">Medium</span> |
| Assignment sum off by 1 | 500 total, assign 499 or 501 | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">High</span> |
| Deployment dates same day | from = till = today | <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">Medium</span> |
| Visit tracking outside deployment | Track dates outside active dates | <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">Medium</span> |
| Title with only spaces | title = "   " | <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">Medium</span> |
| Image exactly at size limit | Upload max allowed size | <span style="background-color: #047857; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">Low</span> |

</div>

### Data Conflicts

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin: 16px 0;">

| Conflict Scenario | Risk | Test Approach |
|:------------------|:-----|:--------------|
| Same asset_id generated twice | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">High</span> | Concurrent bulk uploads |
| Retailer deleted after POSM assigned | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">High</span> | Delete retailer, check POSM |
| Territory deleted after assignment | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">High</span> | Delete territory, check POSM assignment |
| Product deleted after POSM linked | <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">Medium</span> | Delete product, check pos_material_items |
| Employee (OB) deactivated with assignments | <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">Medium</span> | Deactivate OB, check posm_retailers |
| Distributor changed for retailer | <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">Medium</span> | Change distributor, existing POSM data |
| Segment/Channel criteria changed | <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">Medium</span> | Edit criteria, existing assignments |

</div>

### Role Based Anomalies

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin: 16px 0;">

| Anomaly | Expected Behavior | Test Approach |
|:--------|:------------------|:--------------|
| Non admin creates POSM | Access denied | Test with OB, Merchandiser accounts |
| Merchandiser adjusts asset | [Inferred] May or may not be allowed | Test with merchandiser account |
| Manager updates own visit images | Should be allowed | Manager updates their own visit |
| Manager updates other area's visits | [Inferred] May be restricted by geography | Cross area image update |
| Deleted user's audit trail | created_by/updated_by references | Check audit fields after user delete |

</div>

### Sync and Timing Risks [Inferred]

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin: 16px 0;">

| Risk | Impact | Test Approach |
|:-----|:-------|:--------------|
| Concurrent assignment to same retailer | Duplicate assignments possible | Two users assigning simultaneously |
| Concurrent bulk uploads | Asset ID collision | Two uploads at same time |
| Mobile app offline then sync | Stale data conflicts | Simulate offline visit submission |
| Report generation during active deployment | Incomplete data | Run report while bulk upload in progress |
| Transfer during merchandiser visit | Visit to wrong retailer | Transfer while visit in progress |

</div>

---

## Common Mistakes to Test For

<div style="background-color: #fef2f2; border: 2px solid #F12300; border-radius: 8px; padding: 20px; margin: 24px 0;">

### Data Entry Mistakes

1. **Quantity typos** - User enters 5000 instead of 500, deploys 500, cannot reduce
2. **Wrong deployment rule** - Select Rule 4 (Specific) when meaning Rule 1 (Open)
3. **Wrong tag selection** - Link to Brand when meant Product
4. **Geographic level confusion** - Assign at Region thinking it is Territory
5. **Date format errors** - Different locales causing date parsing issues

### Bulk Upload Mistakes

1. **Column order changed** - User rearranges template columns
2. **Extra columns added** - User adds notes column
3. **Partial names** - "Ahmed" instead of "Ahmed Khan" for order_booker
4. **Case sensitivity** - "Karachi dist" vs "Karachi Dist"
5. **Leading/trailing spaces** - " Ahmed General Store " with spaces
6. **Numeric shop_id as text** - Excel formatting issues

### Workflow Mistakes

1. **Transfer to self** - Select same retailer as target
2. **Adjust pending asset** - Try to remove before deploying
3. **Double transfer** - Transfer already transferred asset
4. **Planogram without images** - Create planogram, forget to upload images
5. **Assignment without criteria** - Rule 2/3 without selecting segments/channels

### Integration Mistakes

1. **POSM assigned to merged retailer** - Retailer gets merged, POSM orphaned
2. **Route changed** - Route reassigned, POSM data stale
3. **Territory boundary change** - Geographic restructure affects assignments

</div>

---

## Open Questions and Assumptions

<div style="background-color: #eff6ff; border-left: 4px solid #1e40af; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #1e40af;">Questions and Assumptions:</strong> <span style="color: #334155;">These items need clarification from Product or Engineering before test case finalization.</span>
</div>

### Questions to Clarify

| # | Question | Impact on Testing |
|:--|:---------|:------------------|
| Q1 | What happens to POSM assignments when a retailer is merged with another? | Data integrity test cases |
| Q2 | Can the same POSM be assigned at multiple geographic levels simultaneously? | Assignment validation tests |
| Q3 | What is the maximum allowed image file size? | File upload boundary tests |
| Q4 | Is there a limit on number of planograms per POSM? | Planogram creation tests |
| Q5 | Should merchandiser visits outside tracking dates be recorded but not counted, or blocked entirely? | Visit recording tests |
| Q6 | What happens when asset_id reaches 999999 (6 digit limit)? | Asset ID generation tests |
| Q7 | Can a transferred asset be transferred again from the new location? | Multi hop transfer tests |
| Q8 | Are there role based restrictions on who can perform bulk uploads? | Permission tests |
| Q9 | Should bulk upload validate retailer eligibility (Rule 2/3) or bypass it? | Eligibility validation tests |
| Q10 | What is expected behavior for concurrent edits to same POSM? | Concurrency tests |

### Assumptions Made

| # | Assumption | Basis |
|:--|:-----------|:------|
| [Assumption] A1 | Title does not need to be unique - duplicates allowed | No unique constraint in schema |
| [Assumption] A2 | Soft deleted assets are excluded from quantity calculations | Standard soft delete behavior |
| [Assumption] A3 | Managers with designation flag 4 or 9 can update any visit images | Code reference line 397 |
| [Assumption] A4 | Bulk upload must be .xlsx format only, not .xls or .csv | SpecificRetailerImport class |
| [Assumption] A5 | Transfer creates new record with status=0 (Pending) at target | Workflow diagram interpretation |
| [Assumption] A6 | Planogram assignment is replaced (not appended) on save | Standard replacement pattern |
| [Assumption] A7 | Visit tracking dates are inclusive (from <= visit_date <= till) | Standard date range handling |
| [Assumption] A8 | Asset ID format always uses title initials (first letters of each word) | Code example shows this pattern |

---

<div style="text-align: center; color: #64748b; font-size: 11px; margin-top: 40px; padding-top: 20px; border-top: 1px solid #e2e8f0;">
<strong style="color: #001e35;">Allomate Solutions</strong> | POSM Management | QA Guide<br>
<span style="color: #94a3b8;">Last Updated: January 2026</span>
</div>
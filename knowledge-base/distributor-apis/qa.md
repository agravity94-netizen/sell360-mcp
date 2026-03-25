# Distributor Portal: QA Guide

<div style="background-color: #fffbeb; border-left: 4px solid #b45309; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #001e35;">Document Type:</strong> QA Test Intelligence | <strong style="color: #001e35;">Module:</strong> Distributor Portal | <strong style="color: #001e35;">Audience:</strong> QA Engineers
</div>

<div style="background-color: #fffbeb; border-left: 4px solid #b45309; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #b45309;">Prerequisites:</strong> <span style="color: #334155;">Read the Technical Reference first to understand database schema, API structure, and business rules.</span>
</div>

---

## Quick Reference for QA

### Priority Matrix

<div style="background-color: #fef2f2; border: 2px solid #F12300; border-radius: 8px; padding: 20px; margin: 24px 0;">

| Priority | Definition | Test First |
|:--------:|:-----------|:-----------|
| <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> | Critical path, system unusable if broken | Authentication, Order Creation, Execution Complete |
| <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> | Core functionality, major user impact | Order Processing, Dispatch, Stock Allocation |
| <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P2</span> | Important features, workaround exists | Reports, Credit Management, Schemes |
| <span style="background-color: #047857; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P3</span> | Nice to have, minimal impact | PDF Generation, Account Settings |

</div>

### Order Status Reference

| Code | Status | Valid Transitions | Invalid Transitions |
|:----:|:-------|:------------------|:--------------------|
| 1 | Pending | → 2 (Process), → 4 (Cancel) | → 3, → 5 |
| 2 | Processed | → Dispatched, → 4 (Cancel) | → 1, → 3, → 5 |
| 3 | Completed | None (Final) | Any |
| 4 | Cancelled | None (Final) | Any |
| 5 | Credit Sale | → 3 (via Recovery) | → 1, → 2, → 4 |

### Order Type Behavior

| Type | Creates New Order | Updates Existing | Final Status |
|:-----|:------------------|:-----------------|:-------------|
| `counter` | Yes | No | Completed (3) |
| `spot` | Yes | No | Completed (3) |
| `dispatch` | No | Yes | Processed (2) |
| `execution` | No | Yes | Completed/Credit (3/5) |

### Critical Flags Quick Reference

| Flag | Values | Impact |
|:-----|:-------|:-------|
| `distributor_type_flag` | 1 = Sole, 2 = Sub | Determines if Primary Sales enabled |
| `filer_status` | 0/1 | Affects tax calculations |
| `status` (distributor) | 0/1 | 0 = Cannot login |
| `is_approved` | 0/1 | 0 = Cannot login |
| `status_code` (order) | 1-5 | Determines allowed operations |
| `counter_sale` | 0/1 | Skips processing workflow |

---

## Scope for QA

<div style="background-color: #ecfdf5; border-left: 4px solid #047857; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #047857;">In Scope - Test These:</strong>
</div>

- Distributor authentication and session management
- Salesman CRUD operations
- Order viewing, filtering, and detail retrieval
- Order processing (assigning salesman)
- Counter sale and spot sale creation
- Dispatch workflow (allocation, load sheet, complete/revert)
- Execution workflow (save, complete, DSR generation)
- Stock allocation and adjustment
- Scheme and slab discount retrieval and application
- Retailer credit viewing and recovery
- Report generation (home, retailer, DSR)
- PDF generation endpoints
- Account management (password, bank details, notes)
- Primary sales (for Sole Distributors only)

<div style="background-color: #fef2f2; border-left: 4px solid #b91c1c; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #b91c1c;">Out of Scope - Tested Elsewhere:</strong>
</div>

- Retailer creation/editing (Retailer Management module)
- Employee creation/editing (Employee Management module)
- Route creation/assignment (Route Management module)
- Product/Catalogue management (Product Management module)
- Scheme creation/editing (Trade Schemes module)
- Mobile app order booking (Mobile App testing)
- Company level inventory (Company Inventory module)

---

## Validation Rules Matrix

### Authentication Validations

| Field/Rule | Validation | Test Approach | Priority |
|:-----------|:-----------|:--------------|:--------:|
| Username empty | Required field | Submit empty username | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| Password empty | Required field | Submit empty password | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| Invalid username | Must exist in DB | Use non-existent username | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| Wrong password | Must match hash | Use incorrect password | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| Inactive distributor | status must be 1 | Login with status=0 | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| Unapproved distributor | is_approved must be 1 | Login with is_approved=0 | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| Token expiry | JWT must be valid | Use expired token | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| Missing auth header | Bearer token required | Call API without header | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |

### Salesman Validations

| Field/Rule | Validation | Test Approach | Priority |
|:-----------|:-----------|:--------------|:--------:|
| Name empty | Required | Submit without name | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| Phone format | Valid Pakistani format | Invalid phone numbers | <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P2</span> |
| CNIC format | 12345-1234567-1 | Invalid CNIC formats | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| CNIC uniqueness | Should be unique per distributor | Duplicate CNIC | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| Segments array | Valid segment IDs | Invalid segment IDs | <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P2</span> |
| Update non-existent | ID must exist | Update with invalid ID | <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P2</span> |

### Order Validations

| Field/Rule | Validation | Test Approach | Priority |
|:-----------|:-----------|:--------------|:--------:|
| Retailer required | Must exist | Order without retailer_id | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| Items required | Non-empty array | Order with empty items | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| Quantity > 0 | Positive integer | Zero or negative quantity | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| Product in catalogue | pref_id must be assigned | Product not in catalogue | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| Payment amount | Must match order total (counter) | Mismatched payment | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| Order type valid | counter/dispatch/execution/spot | Invalid type | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |

### Assignment Validations

| Field/Rule | Validation | Test Approach | Priority |
|:-----------|:-----------|:--------------|:--------:|
| Employee exists | Must be assigned to distributor | Invalid employee_id | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| Salesman exists | Must belong to distributor | Invalid sales_man | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| Date format | YYYY-MM-DD | Invalid date formats | <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P2</span> |
| Pending orders exist | Orders must exist for date+employee | No orders for criteria | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |

### Dispatch Validations

| Field/Rule | Validation | Test Approach | Priority |
|:-----------|:-----------|:--------------|:--------:|
| Assignment exists | Valid assignment_id | Invalid assignment_id | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| Stock available | Cannot exceed available | Allocate more than stock | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| Orders processed | status_code must be 2 | Dispatch pending orders | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| Load sheet unique | One per assignment | Create duplicate load | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |

### Execution Validations

| Field/Rule | Validation | Test Approach | Priority |
|:-----------|:-----------|:--------------|:--------:|
| Load exists | Valid load_id | Invalid load_id | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| Executed <= Dispatched | Cannot exceed dispatched qty | Execute more than dispatched | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| Payment validation | Amount >= 0 | Negative payment | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| Return qty valid | Return + Executed <= Dispatched | Invalid return qty | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |

### Credit & Balance Validations

| Field/Rule | Validation | Test Approach | Priority |
|:-----------|:-----------|:--------------|:--------:|
| Retailer exists | Valid retailer_id | Invalid retailer | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| Balance type | credit or debit | Invalid type | <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P2</span> |
| Opening balance once | Cannot set twice | Set OB for existing | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| Recovery amount | Cannot exceed pending | Recover more than owed | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |

### Primary Sales Validations (Sole Distributor Only)

| Field/Rule | Validation | Test Approach | Priority |
|:-----------|:-----------|:--------------|:--------:|
| Is Sole Distributor | distributor_type_flag = 1 | Access as Sub Distributor | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| Sub-distributor valid | Must be linked | Invalid sub-distributor | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| Opening balance once | Cannot duplicate | Set twice | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |

---

## Test Scenarios

### Authentication Scenarios

| ID | Scenario | Preconditions | Expected Result | Priority |
|:---|:---------|:--------------|:----------------|:--------:|
| AUTH-001 | Valid login | Active, approved distributor | 200, token returned, permissions loaded | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| AUTH-002 | Invalid username | - | 202, "Invalid Credentials" | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| AUTH-003 | Invalid password | Valid username | 202, "Invalid Credentials" | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| AUTH-004 | Inactive distributor | status = 0 | 202 or appropriate error | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| AUTH-005 | Unapproved distributor | is_approved = 0 | 202 or appropriate error | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| AUTH-006 | Empty credentials | - | 400/422, validation error | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| AUTH-007 | SQL injection attempt | Malicious input | Sanitized, no injection | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| AUTH-008 | Login audit logged | Any login attempt | Record in distributor_login_logs | <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P2</span> |
| AUTH-009 | Expired token access | Expired JWT | 401/403, unauthorized | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| AUTH-010 | Missing auth header | No Bearer token | 401/403, unauthorized | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |

### Salesman Management Scenarios

| ID | Scenario | Preconditions | Expected Result | Priority |
|:---|:---------|:--------------|:----------------|:--------:|
| SM-001 | Create salesman valid | All required fields | 200, salesman created | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| SM-002 | Create without name | Missing name | 400/422, validation error | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| SM-003 | Invalid CNIC format | Wrong format | 400/422, validation error | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| SM-004 | Duplicate CNIC | Existing CNIC | 400/422, duplicate error | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| SM-005 | Update salesman | Valid ID | 200, updated | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| SM-006 | Update non-existent | Invalid ID | 404, not found | <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P2</span> |
| SM-007 | Get all salesmen | Salesmen exist | 200, list returned | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| SM-008 | Get salesmen empty | No salesmen | 200, empty array | <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P2</span> |
| SM-009 | Invalid segments | Non-existent segment IDs | 400/422 or ignore invalid | <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P2</span> |
| SM-010 | Deactivate salesman | Active salesman | status = 0 | <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P2</span> |

### Order Viewing Scenarios

| ID | Scenario | Preconditions | Expected Result | Priority |
|:---|:---------|:--------------|:----------------|:--------:|
| OV-001 | Get new orders | Pending orders exist | 200, grouped by date/employee | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| OV-002 | Get new orders empty | No pending orders | 200, empty array | <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P2</span> |
| OV-003 | View orders by emp/date | Orders exist | 200, list returned | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| OV-004 | View order detail | Valid order_id | 200, header + line items | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| OV-005 | View non-existent order | Invalid order_id | 404, not found | <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P2</span> |
| OV-006 | View credit orders | Credit sales exist | 200, filtered list | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| OV-007 | Order from other distributor | Order belongs to another | 403/404, access denied | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| OV-008 | Hold orders counted | Some orders on hold | hold_orders count accurate | <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P2</span> |

### Order Processing Scenarios

| ID | Scenario | Preconditions | Expected Result | Priority |
|:---|:---------|:--------------|:----------------|:--------:|
| OP-001 | Assign salesman valid | Pending orders, valid salesman | 200, orders processed | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| OP-002 | Assignment ID generated | - | Unique AS{dist}{emp}{sm}{date}{rand} | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| OP-003 | Status updated | Orders assigned | status_code = 2 | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| OP-004 | Stock allocation created | Orders assigned | stock_allocation records | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| OP-005 | Invalid salesman | Non-existent ID | 400/404, error | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| OP-006 | Invalid employee | Non-existent ID | 400/404, error | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| OP-007 | No pending orders | No orders for criteria | 200 or appropriate message | <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P2</span> |
| OP-008 | Hold order | Valid pending order | order_type = hold | <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P2</span> |
| OP-009 | Hold order excluded | Order on hold | Not included in assignment | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| OP-010 | Multiple employees same salesman | Assign multiple batches | All assigned correctly | <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P2</span> |

### Order Cancellation Scenarios

| ID | Scenario | Preconditions | Expected Result | Priority |
|:---|:---------|:--------------|:----------------|:--------:|
| OC-001 | Cancel pending order | status_code = 1 | 200, status_code = 4 | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| OC-002 | Cancel processed order | status_code = 2 | 200, status_code = 4 | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| OC-003 | Cancel completed order | status_code = 3 | 400, cannot cancel | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| OC-004 | Cancel cancelled order | status_code = 4 | 400, already cancelled | <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P2</span> |
| OC-005 | Cancel credit sale | status_code = 5 | 400, cannot cancel | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| OC-006 | Cancel non-existent | Invalid order_id | 404, not found | <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P2</span> |
| OC-007 | Cancelled audit fields | Order cancelled | cancelled_at, cancelled_by set | <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P2</span> |

### Counter Sale Scenarios

| ID | Scenario | Preconditions | Expected Result | Priority |
|:---|:---------|:--------------|:----------------|:--------:|
| CS-001 | Create counter sale | Valid payload, type=counter | 200, status_code = 3 | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| CS-002 | Counter sale stock deduct | Sale created | Stock reduced immediately | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| CS-003 | Counter sale flag | type = counter | counter_sale = 1 | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| CS-004 | Invoice generated | Sale created | invoice_number populated | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| CS-005 | Payment recorded | Payment in payload | order_payment record created | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| CS-006 | Missing retailer | No retailer_id | 400/422, validation error | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| CS-007 | Empty items | items = [] | 400/422, validation error | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| CS-008 | Insufficient stock | Order qty > available | 400, insufficient stock | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| CS-009 | Scheme applied | Eligible product + qty | Free items/discount added | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| CS-010 | Tax calculated | Taxable product | Tax amount correct | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |

### Dispatch Scenarios

| ID | Scenario | Preconditions | Expected Result | Priority |
|:---|:---------|:--------------|:----------------|:--------:|
| DP-001 | Get dispatch listing | Processed orders exist | 200, grouped by assignment | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| DP-002 | Get dispatch detail | Valid assignment | 200, orders + products | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| DP-003 | Create dispatch | Valid assignment | 200, load_sheet created | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| DP-004 | Load ID assigned | Dispatch created | Orders have load_id | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| DP-005 | Dispatched timestamp | Dispatch created | dispatched_at set | <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P2</span> |
| DP-006 | Complete dispatch | Load created | Status = dispatched | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| DP-007 | Revert dispatch | Not yet executed | Orders reverted to processed | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| DP-008 | Invalid assignment | Non-existent | 404, not found | <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P2</span> |
| DP-009 | Duplicate dispatch | Already dispatched | 400, already dispatched | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |

### Stock Allocation Scenarios

| ID | Scenario | Preconditions | Expected Result | Priority |
|:---|:---------|:--------------|:----------------|:--------:|
| SA-001 | View allocation | Valid assignment + pref | 200, allocation details | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| SA-002 | Add extra stock | Valid request | Extra added to allocation | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| SA-003 | Extra exceeds available | Extra > stock | 400, insufficient stock | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| SA-004 | Update order allocation | Valid params | Allocation updated | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| SA-005 | Clear item allocation | Valid params | Allocation cleared | <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P2</span> |
| SA-006 | Save allocation | Valid assignment | 200, saved | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| SA-007 | Negative allocation | Qty < 0 | 400, invalid quantity | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |

### Execution Scenarios

| ID | Scenario | Preconditions | Expected Result | Priority |
|:---|:---------|:--------------|:----------------|:--------:|
| EX-001 | Get execution listing | Dispatched loads exist | 200, list of loads | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| EX-002 | Get execution detail | Valid load_id | 200, orders + available qty | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| EX-003 | Save execution full delivery | All items delivered | 200, data saved | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| EX-004 | Save execution partial | Some items returned | 200, returns recorded | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| EX-005 | Execute > dispatched | Qty exceeds dispatched | 400, validation error | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| EX-006 | Complete execution | All orders processed | 200, DSR created | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| EX-007 | Order status completed | Full payment | status_code = 3 | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| EX-008 | Order status credit | No/partial payment | status_code = 5 | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| EX-009 | Stock deducted | Execution complete | sellable_qty reduced | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| EX-010 | Returns to stock | Items returned | sellable_qty increased | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| EX-011 | Retailer balance updated | Credit sale | current_balance increased | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| EX-012 | DSR totals correct | Execution complete | Totals match calculations | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| EX-013 | Check retailer balance | Valid retailer | 200, balance info | <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P2</span> |

### Discount & Scheme Scenarios

| ID | Scenario | Preconditions | Expected Result | Priority |
|:---|:---------|:--------------|:----------------|:--------:|
| DS-001 | Get active schemes | Schemes exist, today in range | 200, active schemes only | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| DS-002 | Scheme expired | end_date < today | Not in response | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| DS-003 | Scheme not started | start_date > today | Not in response | <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P2</span> |
| DS-004 | Scheme items included | Scheme has items | items array populated | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| DS-005 | Free items included | Scheme has FOC | freeitems array populated | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| DS-006 | Get slab discounts | Slabs exist for territory | 200, slabs with tiers | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| DS-007 | Slab tiers ordered | Multiple tiers | Ordered by min_value | <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P2</span> |
| DS-008 | Slabs by channel | Segment + channel | Filtered correctly | <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P2</span> |
| DS-009 | Get tax classes | Valid province | 200, tax classes | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| DS-010 | Filer vs non-filer tax | Different retailers | Different rates applied | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |

### Credit & Balance Scenarios

| ID | Scenario | Preconditions | Expected Result | Priority |
|:---|:---------|:--------------|:----------------|:--------:|
| CB-001 | Get all credits | Credits exist | 200, summary + retailers | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| CB-002 | Credit totals correct | Multiple retailers | Totals match sum | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| CB-003 | Get credit invoices | Assignment with credits | 200, invoice list | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| CB-004 | Add opening balance | New retailer | 200, balance set | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| CB-005 | Duplicate opening balance | Already set | 422, already exists | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| CB-006 | Add recovery | Valid invoice | 200, recovery recorded | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| CB-007 | Recovery > pending | Amount exceeds balance | 400, validation error | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| CB-008 | Remove recovery | Valid recovery ID | 200, removed | <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P2</span> |
| CB-009 | Aging calculation | Old invoices | Aging days correct | <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P2</span> |

### Report Scenarios

| ID | Scenario | Preconditions | Expected Result | Priority |
|:---|:---------|:--------------|:----------------|:--------:|
| RP-001 | Daily home report | Data exists | 200, sales summary | <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P2</span> |
| RP-002 | Monthly home report | Data exists | 200, monthly summary | <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P2</span> |
| RP-003 | Retailer listing | Retailers exist | 200, retailer list | <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P2</span> |
| RP-004 | Retailer visits | Visit data exists | 200, visit history | <span style="background-color: #047857; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P3</span> |
| RP-005 | Retailer orders | Orders exist | 200, order history | <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P2</span> |
| RP-006 | DSR list | DSRs exist | 200, DSR list | <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P2</span> |
| RP-007 | DSR detail | Valid DSR ID | 200, full details | <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P2</span> |
| RP-008 | Report no data | No matching data | 200, empty/zero values | <span style="background-color: #047857; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P3</span> |

### Primary Sales Scenarios (Sole Distributor)

| ID | Scenario | Preconditions | Expected Result | Priority |
|:---|:---------|:--------------|:----------------|:--------:|
| PS-001 | Access as Sole | distributor_type_flag = 1 | Access granted | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| PS-002 | Access as Sub | distributor_type_flag = 2 | Access denied / hidden | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| PS-003 | Get sub-distributors | Linked subs exist | 200, list returned | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| PS-004 | Create primary order | Valid payload | 200, order created | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| PS-005 | Process primary order | Pending order | 200, processed | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| PS-006 | Add sub opening balance | New sub | 200, balance set | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| PS-007 | Duplicate sub balance | Already set | 422, already exists | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| PS-008 | Primary order return | Completed order | 200, return created | <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P2</span> |

---

## Edge Cases and Risks

### Boundary Conditions

| Condition | Test Approach | Risk Level |
|:----------|:--------------|:----------:|
| Order with 1 item | Minimum valid order | <span style="background-color: #047857; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">Low</span> |
| Order with 100+ items | Large order performance | <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">Medium</span> |
| Quantity = 1 | Minimum quantity | <span style="background-color: #047857; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">Low</span> |
| Quantity = 99999 | Maximum quantity | <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">Medium</span> |
| Price = 0.01 | Minimum price | <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">Medium</span> |
| Price = 9999999.99 | Maximum price | <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">Medium</span> |
| Discount = 100% | Full discount | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">High</span> |
| Stock = 0 | Zero stock order | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">High</span> |
| Stock exactly = order qty | Exact match | <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">Medium</span> |
| Date = today | Current date operations | <span style="background-color: #047857; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">Low</span> |
| Date = past (old) | Historical data | <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">Medium</span> |
| Retailer balance = 0 | Zero balance credit | <span style="background-color: #047857; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">Low</span> |
| Recovery = exact pending | Full recovery | <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">Medium</span> |

### Data Conflicts

| Conflict Scenario | Risk | Test Approach |
|:------------------|:-----|:--------------|
| Same order assigned twice | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">High</span> | Rapid duplicate requests |
| Concurrent stock allocation | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">High</span> | Two users allocating same stock |
| Dispatch while reverted | <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">Medium</span> | Revert then immediate dispatch |
| Execute cancelled order | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">High</span> | Cancel during execution |
| Recovery on paid invoice | <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">Medium</span> | Invoice paid between load and execute |
| Scheme expires mid-order | <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">Medium</span> | Order spans scheme end date |
| Price change during dispatch | <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">Medium</span> | Catalogue price updated |
| Retailer deactivated mid-order | <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">Medium</span> | Retailer status changed |

### Role Based Anomalies

| Anomaly | Expected Behavior | Test Approach |
|:--------|:------------------|:--------------|
| Salesman assigned to other distributor orders | Should fail | Cross-distributor assignment |
| Access other distributor orders | Should fail / not visible | Query with different distributor ID |
| Employee not assigned to distributor | Should fail | Unassigned employee ID |
| Route not in distributor territory | Should fail or filter | Out-of-territory route |
| Inactive salesman assignment | Should fail or warn | Assign to inactive salesman |
| Sub accessing Sole-only features | Should fail / hidden | Primary sales as Sub |

### Sync and Timing Risks [Inferred]

| Risk | Impact | Test Approach |
|:-----|:-------|:--------------|
| Mobile order sync delay | Orders may appear late | Monitor order appearance delay |
| Stock sync between modules | Mismatch possible | Compare stock across systems |
| Multi-tab operations | Stale data conflicts | Same user, multiple browsers |
| Session timeout during operation | Partial save possible | Timeout during long operation |
| Network failure mid-save | Data inconsistency | Kill connection during save |
| Batch operation timeout | Large batch may fail | Very large salesman assignment |

---

## Common Mistakes to Test For

<div style="background-color: #fffbeb; border-left: 4px solid #b45309; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #b45309;">Things That Typically Break:</strong>
</div>

1. **Off-by-one errors in stock calculations**
   - Allocated qty vs available qty mismatch
   - Execution qty exceeds dispatched by small amounts

2. **Date handling issues**
   - Timezone differences causing wrong date grouping
   - Date format inconsistencies (YYYY-MM-DD vs DD-MM-YYYY)
   - Orders appearing on wrong date in reports

3. **Decimal precision in financial calculations**
   - Rounding errors in tax calculations
   - Discount percentages not applying correctly
   - Total mismatch due to floating point

4. **Status transition failures**
   - Order stuck between statuses
   - Cancelled orders still appearing in active lists
   - Completed orders editable

5. **Foreign key violations**
   - Deleting referenced data
   - Invalid IDs passed to APIs
   - Orphaned records after failed transactions

6. **Permission leaks**
   - Accessing data from other distributors
   - Disabled features still accessible via direct API
   - Unapproved distributor access

7. **Empty/null handling**
   - Null values in required fields
   - Empty arrays causing errors
   - Missing optional fields breaking logic

8. **Concurrent operation failures**
   - Race conditions in stock allocation
   - Double submission of same operation
   - Stale data overwriting fresh data

9. **Cascade update failures**
   - Child records not updated when parent changes
   - Totals not recalculated after item changes
   - Balance not updated after transaction

10. **Scheme application errors**
    - Scheme applied to wrong products
    - Free quantity calculation errors
    - Multiple schemes conflicting

---

## Open Questions and Assumptions

<div style="background-color: #eff6ff; border-left: 4px solid #1e40af; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #1e40af;">Clarify with Product/Engineering:</strong>
</div>

### Questions

1. **[Question]** What happens if a salesman is deactivated while they have active assignments?

2. **[Question]** Can a dispatched load sheet be reverted after partial execution has started?

3. **[Question]** What is the maximum number of items allowed in a single order?

4. **[Question]** How should the system behave when stock goes negative due to sync issues?

5. **[Question]** Is there a limit on extra issue quantity for spot sales?

6. **[Question]** What happens to scheme benefits if scheme expires between dispatch and execution?

7. **[Question]** Can a Sub Distributor access any Primary Sales features or is it completely hidden?

8. **[Question]** What is the session/token timeout period?

9. **[Question]** Are there any rate limits on API endpoints?

10. **[Question]** How should duplicate CNIC be handled if same person works for multiple distributors?

### Assumptions

1. **[Assumption]** Counter sales immediately deduct stock without waiting for any approval.

2. **[Assumption]** Cancelled orders do not release previously allocated stock (needs verification).

3. **[Assumption]** Assignment ID is globally unique, not just per distributor.

4. **[Assumption]** All financial calculations use 2 decimal places.

5. **[Assumption]** Tax is always calculated on net price after discounts.

6. **[Assumption]** Retailer balance updates are real-time, not batched.

7. **[Assumption]** Login audit logs all attempts regardless of success/failure.

8. **[Assumption]** PDF generation is synchronous (may timeout for large data).

9. **[Assumption]** Scheme territory assignment uses exact match, not hierarchy.

10. **[Assumption]** Opening balance can be either debit or credit for different business scenarios.

---

## Test Data Requirements

### Minimum Test Setup

| Entity | Minimum Count | Purpose |
|:-------|:--------------|:--------|
| Active Distributor | 2 | Cross-distributor tests |
| Inactive Distributor | 1 | Blocked login tests |
| Sole Distributor | 1 | Primary sales tests |
| Sub Distributor | 1 | Primary sales tests |
| Salesmen per distributor | 3 | Assignment variety |
| Employees per distributor | 5 | Order grouping tests |
| Products in catalogue | 20 | Various scenarios |
| Retailers on routes | 50 | Credit and order tests |
| Active schemes | 3 | Scheme application tests |
| Slab discounts | 2 | Discount tests |

### Test Data Scenarios

| Scenario | Required Data |
|:---------|:--------------|
| Full workflow | Pending orders, stock, salesman |
| Credit flow | Retailers with existing credit |
| Scheme testing | Products in active schemes |
| Slab testing | Orders in different value ranges |
| Recovery testing | Old completed credit invoices |
| Primary sales | Sole + Sub distributor pair |

---

<div style="text-align: center; color: #64748b; font-size: 11px; margin-top: 40px; padding-top: 20px; border-top: 1px solid #e2e8f0;">
<strong style="color: #001e35;">Allomate Solutions</strong> | Distributor Portal | QA Guide<br>
<span style="color: #94a3b8;">Last Updated: January 2025</span>
</div>
# QA Guide: Primary Sales Order Cycle

<div style="background-color: #fffbeb; border-left: 4px solid #b45309; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #001e35;">Document Type:</strong> QA Test Intelligence | <strong style="color: #001e35;">Module:</strong> Primary Sales Order Cycle | <strong style="color: #001e35;">Audience:</strong> QA Engineers
</div>

<div style="background-color: #fffbeb; border-left: 4px solid #b45309; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #b45309;">Prerequisites:</strong> <span style="color: #334155;">Read the Technical Reference first to understand schema, APIs, and business rules.</span>
</div>

---

## Quick Reference for QA

### Priority Matrix: What to Test First

<div style="background-color: #fef2f2; border: 2px solid #b91c1c; border-radius: 8px; padding: 20px; margin: 24px 0;">

| Priority | Area | Why Critical | Test First |
|:--------:|:-----|:-------------|:-----------|
| <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> | Order Completion | Triggers stock, invoice, ledger, auto-order | Stock accuracy, data integrity |
| <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> | Sole Handler Auto-Order | Complex logic, easy to break | Trigger conditions, data copy |
| <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> | Stock In/Out Calculations | Financial impact | Balance accuracy, edge cases |
| <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> | Return Order Flow | Reversed logic | Stock direction, ledger credit |
| <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P2</span> | Status Transitions | Workflow integrity | Valid/invalid transitions |
| <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P2</span> | Order Creation Validations | Data quality | Required fields, relationships |
| <span style="background-color: #047857; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P3</span> | List/Search Endpoints | User experience | Pagination, filters |
| <span style="background-color: #047857; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P3</span> | API Response Format | Client integration | Consistent structure |

</div>

### Distributor Flag Reference Card

<div style="background-color: #eff6ff; border: 2px solid #1e40af; border-radius: 8px; padding: 20px; margin: 24px 0;">

| Flag | Type | Has Parent | Auto-Order Trigger? | Stock Flow |
|:----:|:-----|:----------:|:-------------------:|:-----------|
| 1 | Sole Distributor | No | Never | Company → Distributor |
| 2 | Other | No | Never | Company → Distributor |
| 3 | Sole Handler | Optional | Never (they receive auto-orders) | Company → Sole Handler |
| 4 | Sub Distributor | Yes (required) | **Yes, if parent is flag=3** | Depends on fulfillment setting |

</div>

### Order Status Reference Card

<div style="background-color: #eff6ff; border: 2px solid #1e40af; border-radius: 8px; padding: 20px; margin: 24px 0;">

| Code | Status | Can Edit? | Can Cancel? | Stock Impact? |
|:----:|:-------|:---------:|:-----------:|:-------------:|
| 0 | pending-approval | Yes | Yes | No |
| 1 | pending | Yes | Yes | No |
| 2 | processed | Limited | Yes | No |
| 3 | executed | No | Yes (rare) | No |
| 4 | completed | No | No | **Yes** |
| 5 | cancelled | No | N/A | No |

</div>

### Risk Areas Summary

<div style="background-color: #fef2f2; border-left: 4px solid #b91c1c; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #b91c1c;">High Risk Areas:</strong>
<ul style="color: #334155; margin: 8px 0;">
<li>Sole Handler auto-order creation (complex conditions)</li>
<li>Stock balance calculations (especially for returns)</li>
<li>Parent-child order linking</li>
<li>Concurrent order completions for same distributor</li>
<li>Stock going negative (should be prevented)</li>
</ul>
</div>

---

## Scope for QA

<div style="background-color: #ecfdf5; border-left: 4px solid #047857; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #047857;">In Scope:</strong>
<ul style="color: #334155; margin: 8px 0;">
<li>Order creation via web admin and distributor API</li>
<li>Order status transitions (pending → completed)</li>
<li>Order completion and all cascading effects</li>
<li>Stock management (in/out transactions)</li>
<li>Automatic Sole Handler order creation</li>
<li>Return order processing</li>
<li>Order cancellation</li>
<li>API validation and error responses</li>
<li>Data integrity across related tables</li>
</ul>
</div>

<div style="background-color: #fef2f2; border-left: 4px solid #b91c1c; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #b91c1c;">Out of Scope:</strong>
<ul style="color: #334155; margin: 8px 0;">
<li>Distributor creation/setup (Distributor Management module)</li>
<li>Product catalog and pricing (Product Management module)</li>
<li>Payment processing (Finance module)</li>
<li>Secondary sales to retailers (Secondary Sales module)</li>
<li>User authentication (Employee Management module)</li>
<li>Report generation (Reports module)</li>
</ul>
</div>

---

## Validation Rules Matrix

### Order Creation Validations

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin: 16px 0;">

| Field/Rule | Validation | Test Approach | Priority |
|:-----------|:-----------|:--------------|:--------:|
| distributor_id required | Cannot be null or empty | Submit without distributor_id | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| distributor_id exists | Must exist in distributor_details | Submit with non-existent ID (999999) | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| distributor_id active | Must not be soft-deleted | Submit with inactive distributor | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| order_type valid | Must be 1, 2, 3, or 4 | Submit with order_type = 5, 0, -1 | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| items required | Must have at least one item | Submit with empty items array | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| item_id exists | Must exist in items table | Submit with non-existent item_id | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| pref_id belongs to item | pref_id must be valid for item_id | Submit pref_id from different item | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| quantity positive | Must be > 0 | Submit with 0, -1, -100 | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| quantity numeric | Must be a number | Submit with "abc", null | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |

</div>

### Status Transition Validations

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin: 16px 0;">

| Current Status | Target Status | Valid? | Test Approach | Priority |
|:---------------|:--------------|:------:|:--------------|:--------:|
| pending-approval | pending | Yes | Approve order, verify status change | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| pending-approval | processed | No | Try to skip pending, expect error | <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P2</span> |
| pending | processed | Yes | Process order, verify status change | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| pending | completed | No | Try to skip to completed, expect error | <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P2</span> |
| processed | executed | Yes | Execute order, verify status change | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| executed | completed | Yes | Complete order, verify all cascades | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| completed | any | No | Try to change completed order, expect error | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| cancelled | any | No | Try to resurrect cancelled order, expect error | <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P2</span> |

</div>

### Stock Management Validations

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin: 16px 0;">

| Rule | Validation | Test Approach | Priority |
|:-----|:-----------|:--------------|:--------:|
| Stock IN on completion | Receiving distributor balance increases | Complete order, check stock_mangement.status = 'in' | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| Stock OUT for parent | Parent distributor balance decreases | Complete Sub Dist order, check parent stock_mangement.status = 'out' | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| Balance calculation | New balance = previous + quantity (in) or - quantity (out) | Verify balance field matches calculation | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| Summary sync | stock_mangement_summary.sellable_qty matches latest balance | Compare transaction balance with summary | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| Current stock sync | distributor_current_stock.quantity matches summary | Compare all three stock tables | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| Return reversal | Returns: parent gets IN, child gets OUT | Complete return order, verify reversed flow | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| Negative stock prevention | Stock should not go below 0 | **[Inferred]** Try return > current stock | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |

</div>

### Sole Handler Auto-Order Validations

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin: 16px 0;">

| Condition | Expected Behavior | Test Approach | Priority |
|:----------|:------------------|:--------------|:--------:|
| Sub Dist + Sole Handler parent | Auto-order created | Complete order for Sub Dist with Sole Handler parent | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| Sub Dist + non-Sole Handler parent | No auto-order | Complete order where parent has flag != 3 | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| Sole Distributor (no parent) | No auto-order | Complete order for Sole Distributor | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| child_order_id already set | No duplicate auto-order | Complete same order twice (if possible) | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| Auto-order content matches | Same items, quantities, prices | Compare order_contents_dist of both orders | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| Order linking correct | parent_order_id and child_order_id match | Verify bidirectional links | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |

</div>

---

## Test Scenarios

### Order Creation Scenarios

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin: 16px 0;">

| ID | Scenario | Preconditions | Expected Result | Priority |
|:---|:---------|:--------------|:----------------|:--------:|
| OC-001 | Create order for Sole Distributor | Active Sole Distributor exists | Order created, parent_distributor_id = 0 | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| OC-002 | Create order for Sub Distributor | Sub Dist with Sole Handler parent | Order created, parent_distributor_id = parent ID | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| OC-003 | Create order with multiple items | Valid products exist | All items in order_contents_dist | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| OC-004 | Create order with invalid distributor | Non-existent distributor_id | 422 error with validation message | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| OC-005 | Create order with inactive distributor | Soft-deleted distributor | 422 error: "Distributor is inactive" | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| OC-006 | Create order with zero quantity | quantity = 0 | 422 error: "Quantity must be greater than 0" | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| OC-007 | Create order with negative quantity | quantity = -10 | 422 error on quantity validation | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| OC-008 | Create return order | order_type = 3 | Order created with return type | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| OC-009 | Create order with empty items array | items = [] | 422 error: "Items required" | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| OC-010 | Create order with invalid product | Non-existent item_id | 422 error: "Invalid product" | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |

</div>

### Order Completion Scenarios

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin: 16px 0;">

| ID | Scenario | Preconditions | Expected Result | Priority |
|:---|:---------|:--------------|:----------------|:--------:|
| CP-001 | Complete order for Sole Distributor | Order in executed status, Sole Dist | Stock IN for distributor only, no auto-order | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| CP-002 | Complete order for Sub Dist (Sole Handler parent) | Sub Dist with flag=3 parent | Stock IN for Sub, OUT for parent, auto-order created | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| CP-003 | Complete order for Sub Dist (non-Sole Handler parent) | Sub Dist with flag!=3 parent | Stock IN for Sub, OUT for parent, NO auto-order | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| CP-004 | Complete order creates invoice | Order in executed status | Invoice record created with correct amount | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| CP-005 | Complete order creates ledger entry | Order in executed status | Ledger debit entry created | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| CP-006 | Complete order not in executed status | Order in pending status | 400 error: "Order must be in executed status" | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| CP-007 | Complete already completed order | Order status = completed | 400 error: "Order already completed" | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| CP-008 | Complete order with multiple items | Order has 5 line items | All 5 items have stock transactions | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| CP-009 | Verify completed_at timestamp | Complete order | completed_at matches current time | <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P2</span> |
| CP-010 | Verify completed_by user | Complete order as User A | completed_by = User A employee_id | <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P2</span> |

</div>

### Sole Handler Auto-Order Scenarios

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin: 16px 0;">

| ID | Scenario | Preconditions | Expected Result | Priority |
|:---|:---------|:--------------|:----------------|:--------:|
| SH-001 | Auto-order created for Sole Handler | Sub Dist order completed, parent flag=3 | New order with distributor_id = Sole Handler | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| SH-002 | Auto-order has correct parent_order_id | SH-001 conditions | Auto-order.parent_order_id = original order ID | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| SH-003 | Original order has child_order_id | SH-001 conditions | Original.child_order_id = auto-order ID | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| SH-004 | Auto-order items match original | SH-001 conditions | Same item_id, pref_id, quantity for each line | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| SH-005 | No auto-order for Sole Distributor | Complete order for Sole Dist (flag=1) | child_order_id remains 0 | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| SH-006 | No auto-order for Other Distributor | Complete order for Other (flag=2) | child_order_id remains 0 | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| SH-007 | No auto-order when parent not Sole Handler | Sub Dist parent has flag=1 | child_order_id remains 0 | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| SH-008 | No duplicate auto-order | Order already has child_order_id > 0 | No new order created | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| SH-009 | Auto-order distributor references correct | SH-001 conditions | Auto-order.distributor_id = Sole Handlers ID | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| SH-010 | Auto-order inherits Sole Handlers parent | Sole Handler has parent_id > 0 | Auto-order.parent_distributor_id = Sole Handlers parent | <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P2</span> |

</div>

### Stock Management Scenarios

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin: 16px 0;">

| ID | Scenario | Preconditions | Expected Result | Priority |
|:---|:---------|:--------------|:----------------|:--------:|
| ST-001 | Stock IN for receiving distributor | Complete regular order | stock_mangement record with status='in' | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| ST-002 | Stock OUT for parent distributor | Complete Sub Dist order with parent | Parent gets status='out' record | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| ST-003 | Balance increases on IN | Starting balance 100, order qty 50 | New balance = 150 | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| ST-004 | Balance decreases on OUT | Starting balance 100, order qty 30 | New balance = 70 | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| ST-005 | Summary table updated | Complete order | stock_mangement_summary.sellable_qty matches | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| ST-006 | Current stock table updated | Complete order | distributor_current_stock.quantity matches | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| ST-007 | Module field correct (purchase) | Complete regular order | module = 'Distributor Purchase' | <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P2</span> |
| ST-008 | Module field correct (return) | Complete return order | module = 'Distributor Purchase Return' | <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P2</span> |
| ST-009 | Table reference correct | Complete order | table = 'order_contents_dist', table_id = line item ID | <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P2</span> |
| ST-010 | No stock update before completion | Order in processed status | No stock_mangement records for this order | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |

</div>

### Return Order Scenarios

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin: 16px 0;">

| ID | Scenario | Preconditions | Expected Result | Priority |
|:---|:---------|:--------------|:----------------|:--------:|
| RT-001 | Return order stock flow reversed | order_type = 3, has parent | Parent: IN, Returning dist: OUT | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| RT-002 | Parent stock increases on return | Parent balance = 100, return qty = 20 | Parent new balance = 120 | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| RT-003 | Returning dist stock decreases | Dist balance = 50, return qty = 20 | Dist new balance = 30 | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| RT-004 | Ledger shows credit for return | Complete return order | Ledger entry is credit (not debit) | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| RT-005 | Return without parent | Sole Dist returns to Company | Only returning dist stock decreases | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| RT-006 | Return more than current stock | Return qty > current stock | **[Inferred]** Should fail or warn | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |

</div>

### Order Cancellation Scenarios

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin: 16px 0;">

| ID | Scenario | Preconditions | Expected Result | Priority |
|:---|:---------|:--------------|:----------------|:--------:|
| CN-001 | Cancel pending order | Order status = pending | Status changes to cancelled, no stock impact | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| CN-002 | Cancel processed order | Order status = processed | Status changes to cancelled, no stock impact | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| CN-003 | Cancel executed order | Order status = executed | Should warn or require approval | <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P2</span> |
| CN-004 | Cannot cancel completed order | Order status = completed | 400 error: "Cannot cancel completed order" | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| CN-005 | Cancelled order immutable | Order status = cancelled | Cannot change to any other status | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |

</div>

---

## Edge Cases and Risks

### Boundary Conditions

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin: 16px 0;">

| Condition | Test Approach | Risk Level |
|:----------|:--------------|:----------:|
| Order with single item (qty = 1) | Create and complete single-item order | <span style="background-color: #047857; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">Low</span> |
| Order with maximum items (100+) | Create order with many line items | <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">Medium</span> |
| Very large quantity (999999) | Create order with extreme quantity | <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">Medium</span> |
| Decimal quantity (if allowed) | Create order with qty = 10.5 | <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">Medium</span> |
| Zero starting stock | Complete order when dist has no prior stock | <span style="background-color: #047857; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">Low</span> |
| Stock going to exactly zero | Return all available stock | <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">Medium</span> |
| Stock attempting negative | Return more than available | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">High</span> |
| Same product, different variants | Order same item with multiple pref_ids | <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">Medium</span> |
| Distributor with no parent_id set | Sub Dist with parent_id = NULL vs 0 | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">High</span> |

</div>

### Data Conflicts

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin: 16px 0;">

| Conflict Scenario | Risk | Test Approach |
|:------------------|:-----|:--------------|
| Distributor type changed after order created | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">High</span> | Create order, change dist type, complete order |
| Parent distributor deactivated mid-order | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">High</span> | Create order, deactivate parent, complete order |
| Product discontinued after order created | <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">Medium</span> | Create order, deactivate product, complete order |
| Price changed between order and completion | <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">Medium</span> | Create order, change price, complete order |
| Duplicate order submission | <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">Medium</span> | Submit same order payload twice rapidly |
| Order content modified after processing | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">High</span> | Try to add/remove items after status = processed |

</div>

### Role-Based Anomalies

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin: 16px 0;">

| Anomaly | Expected Behavior | Test Approach |
|:--------|:------------------|:--------------|
| Sole Handler orders for themselves | Should work as normal order | Create order where dist = Sole Handler |
| Sub Dist with Sole Handler parent ordering for another Sub Dist | Should not be allowed | **[Inferred]** Test via Distributor API |
| Nested hierarchy: Sub Dist → Sole Handler → Another Sole Handler | Auto-order goes to immediate parent only | Setup 3-level hierarchy, complete order |
| Circular parent reference | Should not exist, but test if system handles | **[Inferred]** Database constraint should prevent |

</div>

### Sync and Timing Risks

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin: 16px 0;">

| Risk | Impact | Test Approach |
|:-----|:-------|:--------------|
| Concurrent completions for same distributor | Stock balance race condition | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">High</span> Complete 2 orders simultaneously |
| Auto-order creation fails mid-transaction | Orphaned stock entries | **[Inferred]** Simulate DB failure during completion |
| Invoice creation fails after stock update | Inconsistent state | **[Inferred]** Simulate invoice service failure |
| Network timeout during completion | Partial completion | **[Inferred]** Long-running order with timeout |
| Stock summary out of sync with transaction log | Incorrect stock display | Compare stock_mangement running balance vs summary |

</div>

---

## Common Mistakes to Test For

<div style="background-color: #fef2f2; border: 2px solid #b91c1c; border-radius: 8px; padding: 20px; margin: 24px 0;">

### Things That Typically Break

1. **Auto-order not created when it should be**
   - Sub Distributor with Sole Handler parent, but auto-order missing
   - Check: parent flag = 3 AND child_order_id should be > 0

2. **Auto-order created when it should NOT be**
   - Sole Distributor order creating unexpected child orders
   - Check: Only Sub Dist + Sole Handler parent should trigger

3. **Stock direction wrong on returns**
   - Return order increasing returning distributors stock instead of decreasing
   - Check: order_type = 3 should reverse normal flow

4. **Balance calculation errors**
   - Off-by-one errors, especially with multiple line items
   - Check: Sum of all transaction quantities = final balance change

5. **Missing parent stock update**
   - Sub Distributor order completed but parents stock unchanged
   - Check: Both distributor AND parent have stock transactions

6. **Duplicate auto-orders**
   - Same original order creating multiple child orders
   - Check: child_order_id should prevent duplicates

7. **Order linking broken**
   - parent_order_id and child_order_id dont match bidirectionally
   - Check: Original.child_order_id = Child.id AND Child.parent_order_id = Original.id

8. **Stock tables out of sync**
   - stock_mangement balance != stock_mangement_summary.sellable_qty
   - Check: All three stock tables should agree

9. **Wrong module name in stock transaction**
   - Regular order with "Return" module or vice versa
   - Check: module field matches order_type

10. **Completed order editable**
    - Ability to modify quantities or cancel after completion
    - Check: All modification endpoints should reject completed orders

</div>

---

## Open Questions and Assumptions

<div style="background-color: #eff6ff; border-left: 4px solid #1e40af; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #1e40af;">Questions to Clarify with Product/Engineering:</strong>
</div>

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin: 16px 0;">

| ID | Question/Assumption | Type | Impact |
|:---|:--------------------|:-----|:-------|
| Q-001 | Can stock go negative? If not, is there validation at order creation or completion? | **[Question]** | Affects RT-006 test design |
| Q-002 | What happens if parent distributor is deactivated while Sub Dist order is in progress? | **[Question]** | Affects data conflict scenarios |
| Q-003 | Is there a maximum number of items per order? | **[Question]** | Affects boundary testing |
| Q-004 | Can decimal quantities be ordered (e.g., 10.5 cartons)? | **[Question]** | Affects quantity validation tests |
| A-001 | **[Assumption]** Completed orders cannot be cancelled, only reversed via return orders | **[Assumption]** | Verify with product team |
| A-002 | **[Assumption]** Auto-order inherits status = completed from original | **[Assumption]** | Verify auto-order status |
| A-003 | **[Assumption]** Price at order creation is locked, not affected by later price changes | **[Assumption]** | Verify pricing behavior |
| Q-005 | Is executed_qty always equal to parent_qty_sold, or can partial delivery occur? | **[Question]** | Affects CP test scenarios |
| Q-006 | What is the behavior if Sole Handlers distributor_flag changes after Sub Dist order created? | **[Question]** | Affects data conflict scenarios |
| A-004 | **[Assumption]** Stock transaction and auto-order creation are in same database transaction | **[Assumption]** | Verify atomicity |
| Q-007 | Are there any rate limits on order creation API? | **[Question]** | Affects performance testing |
| A-005 | **[Assumption]** parent_id = 0 and parent_id = NULL are treated the same (no parent) | **[Assumption]** | Verify edge case handling |

</div>

---

## Test Data Requirements

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin: 16px 0;">

### Required Distributor Setup

| Distributor | Type | Flag | Parent | Fulfillment | Purpose |
|:------------|:-----|:----:|:-------|:------------|:--------|
| Test Sole Dist A | Sole Distributor | 1 | None | Company | Basic order testing |
| Test Sole Handler B | Sole Handler | 3 | None | Company | Auto-order parent |
| Test Sub Dist C | Sub Distributor | 4 | Sole Handler B | Company | Auto-order trigger testing |
| Test Sub Dist D | Sub Distributor | 4 | Sole Handler B | Sole Handler | Non-auto-order testing |
| Test Other E | Other | 2 | None | Company | Edge case testing |
| Test Sub Dist F | Sub Distributor | 4 | Sole Dist A (flag=1) | Company | Non-Sole Handler parent testing |

### Required Product Setup

| Product | Variants | Purpose |
|:--------|:---------|:--------|
| Test Product 1 | 2 variants (pref_id 1, 2) | Basic ordering |
| Test Product 2 | 1 variant | Single variant testing |
| Test Inactive Product | 1 variant (inactive) | Invalid product testing |

### Required Stock Setup

| Distributor | Product | Starting Stock | Purpose |
|:------------|:--------|:---------------|:--------|
| Sole Handler B | Test Product 1 | 1000 | Parent stock for OUT testing |
| Sub Dist C | Test Product 1 | 100 | Return testing |
| Sub Dist C | Test Product 1 | 0 | Zero stock testing |

</div>

---

<div style="text-align: center; color: #64748b; font-size: 11px; margin-top: 40px; padding-top: 20px; border-top: 1px solid #e2e8f0;">
<strong style="color: #001e35;">Allomate Solutions</strong> | Primary Sales Order Cycle | QA Guide<br>
<span style="color: #94a3b8;">Last Updated: January 2025</span>
</div>
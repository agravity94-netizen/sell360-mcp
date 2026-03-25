# Support Guide: Primary Sales Order Cycle

<div style="background-color: #eff6ff; border-left: 4px solid #1e40af; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #001e35;">Document Type:</strong> Support Guide | <strong style="color: #001e35;">Module:</strong> Primary Sales Order Cycle | <strong style="color: #001e35;">Audience:</strong> Support Staff
</div>

<div style="background-color: #fffbeb; border-left: 4px solid #b45309; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #b45309;">Prerequisites:</strong> <span style="color: #334155;">Read the Business Overview first to understand how primary sales work.</span>
</div>

---

## Understanding User Roles

### Quick Identification

When a user contacts support about primary sales issues, first identify who they are:

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin: 16px 0;">

| If User Says... | They Are... | Their Type |
|:----------------|:------------|:-----------|
| "I placed an order from my distributor app" | Distributor | Could be any type |
| "My stock is not showing correctly" | Distributor | Could be any type |
| "I am waiting for delivery from the company" | Sole Distributor or Sole Handler | Company fulfills to them |
| "I am waiting for delivery from my parent distributor" | Sub Distributor | Sole Handler fulfills to them |
| "My sub distributor did not receive stock" | Sole Handler | Has sub distributors under them |
| "I need to return damaged goods" | Any Distributor | Processing a return |
| "I created an order from the admin panel" | Company Staff | Internal user (sales/warehouse) |
| "The order is stuck in processing" | Company Staff | Internal user (warehouse) |

</div>

### What Each Role Does

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin: 16px 0;">

| Role | What They Do | Common Issues They Face |
|:-----|:-------------|:------------------------|
| **Sole Distributor** | Buys directly from Company, sells to retailers | Order delays, stock mismatches, invoice queries |
| **Sole Handler** | Manages sub distributors, receives from Company | Sub distributor complaints, stock not matching forward sales |
| **Sub Distributor** | Operates under Sole Handler, may receive from Company or parent | Confusion about who delivers, stock not credited |
| **Company Sales Staff** | Creates orders for distributors | Order creation errors, approval issues |
| **Company Warehouse** | Processes and dispatches orders | Status update issues, completion problems |

</div>

---

## Identifying Issues

### Step 1: What Role is the User?

Ask: "Are you a distributor or company staff member?"

If distributor, ask: "Do you have sub distributors under you, or do you report to a parent distributor?"

- Has sub distributors = **Sole Handler**
- Reports to parent = **Sub Distributor**
- Neither = **Sole Distributor** or **Other**

### Step 2: What Are They Trying to Do?

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin: 16px 0;">

| User Goal | Related Actions |
|:----------|:----------------|
| Place a new order | Creating order from app or web |
| Check order status | Viewing existing orders |
| Receive delivery | Waiting for order completion |
| Check stock levels | Viewing current inventory |
| Return goods | Creating return order |
| Get invoice copy | Accessing completed order documents |
| Fix stock mismatch | Reconciling system vs physical stock |

</div>

### Step 3: What Error Do They See?

Common error categories:
- **Cannot create order** (validation errors)
- **Order stuck** (status not moving)
- **Stock wrong** (numbers do not match)
- **Invoice missing** (document not generated)
- **Access denied** (permission issues)

---

## Common Problems and Solutions

### Order Creation Issues

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin: 16px 0;">

| Problem | Possible Cause | Solution |
|:--------|:---------------|:---------|
| "Cannot place order" | Distributor account inactive | Check if distributor is active in the system. Escalate to admin if deactivated incorrectly. |
| "Product not available" | Product not assigned to distributor | Check product assignment. Sales team needs to assign products. |
| "Invalid quantity error" | Quantity is zero or negative | Ask user to enter a positive quantity. |
| "Order not saving" | Network timeout on mobile app | Ask user to check internet connection and retry. If persists, check server status. |
| "Cannot select my distributor" | User logged into wrong account | Verify user is logged into correct distributor account. |

</div>

### Order Status Issues

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin: 16px 0;">

| Problem | Possible Cause | Solution |
|:--------|:---------------|:---------|
| "Order stuck in pending approval" | Approval not done by company | Contact sales team to approve the order. |
| "Order stuck in pending" | Warehouse has not started processing | Contact warehouse team to process the order. |
| "Order stuck in processed" | Dispatch not initiated | Contact logistics to dispatch the order. |
| "Order stuck in executed" | Delivery not confirmed | Ask warehouse/logistics to confirm delivery and complete order. |
| "Order shows completed but no stock" | Stock update failed | Escalate to tech team. Note the order ID. |
| "Order cancelled but I did not cancel" | Someone else cancelled | Check audit log for who cancelled. May need manager review. |

</div>

### Stock Issues

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin: 16px 0;">

| Problem | Possible Cause | Solution |
|:--------|:---------------|:---------|
| "Stock not updated after delivery" | Order not marked completed | Check order status. If still "executed", complete it. |
| "Stock showing less than actual" | Return order processed incorrectly | Check for recent return orders. Verify quantities. |
| "Stock showing more than actual" | Duplicate order completed | Check for duplicate orders on same date. Escalate if found. |
| "Stock went negative" | Order completed without sufficient stock | This should not happen. Escalate to tech team immediately. |
| "Sole Handler stock decreased but did not sell" | Company fulfilled directly to sub distributor | This is expected. Explain the automatic forward sale matching. |

</div>

### Invoice Issues

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin: 16px 0;">

| Problem | Possible Cause | Solution |
|:--------|:---------------|:---------|
| "No invoice generated" | Order not completed | Check order status. Invoice creates only on completion. |
| "Invoice amount wrong" | Price changed after order creation | Check order details vs invoice. Prices lock at order time. |
| "Cannot download invoice" | PDF generation failed | Try again. If persists, escalate to tech team. |
| "Invoice shows wrong distributor" | Order created for wrong distributor | Cannot change after completion. May need credit note. |

</div>

### Access Issues

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin: 16px 0;">

| Problem | Possible Cause | Solution |
|:--------|:---------------|:---------|
| "Cannot login to distributor app" | Wrong credentials or account locked | Reset password. Check if account is active. |
| "Cannot see orders" | Permission not assigned | Check user permissions. Escalate to admin. |
| "App shows blank screen" | App needs update or cache issue | Clear app cache. Update to latest version. |
| "Cannot access admin panel" | Employee account issue | Verify employee is active and has correct role. |

</div>

---

## Troubleshooting Flowcharts

### Order Not Completing

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; padding: 16px; margin: 16px 0; border-radius: 8px; overflow-x: auto; font-family: monospace;">

```
START: User says "My order is not completing"
│
▼
┌─────────────────────────────────┐
│ Ask: What is the current status?│
└───────────────┬─────────────────┘
                │
    ┌───────────┼───────────┬───────────┬───────────┐
    │           │           │           │           │
    ▼           ▼           ▼           ▼           ▼
┌─────────┐ ┌─────────┐ ┌─────────┐ ┌─────────┐ ┌─────────┐
│ Pending │ │ Pending │ │Processed│ │Executed │ │Cancelled│
│ Approval│ │         │ │         │ │         │ │         │
└────┬────┘ └────┬────┘ └────┬────┘ └────┬────┘ └────┬────┘
     │           │           │           │           │
     ▼           ▼           ▼           ▼           ▼
┌─────────┐ ┌─────────┐ ┌─────────┐ ┌─────────┐ ┌─────────┐
│ Contact │ │ Contact │ │ Contact │ │ Contact │ │ Order is│
│ Sales   │ │Warehouse│ │Logistics│ │Warehouse│ │ closed. │
│ team to │ │ to start│ │ to      │ │ to mark │ │ Create  │
│ approve │ │processing│ │ dispatch│ │ complete│ │ new one │
└─────────┘ └─────────┘ └─────────┘ └─────────┘ └─────────┘
```

</div>

### Stock Mismatch

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; padding: 16px; margin: 16px 0; border-radius: 8px; overflow-x: auto; font-family: monospace;">

```
START: User says "My stock is wrong"
│
▼
┌─────────────────────────────────────────┐
│ Ask: Is stock showing MORE or LESS than │
│      what you physically have?          │
└───────────────────┬─────────────────────┘
                    │
        ┌───────────┴───────────┐
        │                       │
        ▼                       ▼
┌───────────────┐       ┌───────────────┐
│ LESS in system│       │ MORE in system│
└───────┬───────┘       └───────┬───────┘
        │                       │
        ▼                       ▼
┌───────────────────┐   ┌───────────────────┐
│ Check recent      │   │ Check recent      │
│ completed orders. │   │ return orders.    │
│ Was stock credited│   │ Was return        │
│ for all?          │   │ processed twice?  │
└─────────┬─────────┘   └─────────┬─────────┘
          │                       │
    ┌─────┴─────┐           ┌─────┴─────┐
    │           │           │           │
    ▼           ▼           ▼           ▼
┌───────┐   ┌───────┐   ┌───────┐   ┌───────┐
│  YES  │   │  NO   │   │  YES  │   │  NO   │
│       │   │       │   │       │   │       │
│ Check │   │Escalate   │Escalate   │ Check │
│ if all│   │to tech│   │to tech│   │ for   │
│ orders│   │ team  │   │ team  │   │phantom│
│complete   │       │   │       │   │orders │
└───────┘   └───────┘   └───────┘   └───────┘
```

</div>

### Sub Distributor Stock Not Received

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; padding: 16px; margin: 16px 0; border-radius: 8px; overflow-x: auto; font-family: monospace;">

```
START: Sub Distributor says "I did not receive my stock"
│
▼
┌─────────────────────────────────────────┐
│ Ask: Who was supposed to deliver?       │
│      Company or your parent distributor?│
└───────────────────┬─────────────────────┘
                    │
        ┌───────────┴───────────┐
        │                       │
        ▼                       ▼
┌───────────────┐       ┌───────────────┐
│    COMPANY    │       │ PARENT (Sole  │
│   delivers    │       │   Handler)    │
└───────┬───────┘       └───────┬───────┘
        │                       │
        ▼                       ▼
┌───────────────────┐   ┌───────────────────┐
│ Check order status│   │ This is between   │
│ in company system │   │ Sub Dist and      │
│                   │   │ Sole Handler.     │
│ Is it completed?  │   │                   │
└─────────┬─────────┘   │ Contact Sole      │
          │             │ Handler to verify │
    ┌─────┴─────┐       │ delivery.         │
    │           │       └───────────────────┘
    ▼           ▼
┌───────┐   ┌───────┐
│  YES  │   │  NO   │
│       │   │       │
│Stock  │   │Order  │
│should │   │not    │
│be there   │finished   
│       │   │yet    │
│Escalate   │       │
│to tech│   │Follow │
│if not │   │Order  │
│showing│   │Status │
│       │   │Flow   │
└───────┘   └───────┘
```

</div>

### Sole Handler Stock Decreased Unexpectedly

<div style="background-color: #eff6ff; border: 1px solid #93c5fd; padding: 16px; margin: 16px 0; border-radius: 8px; overflow-x: auto; font-family: monospace;">

```
START: Sole Handler says "My stock decreased but I did not sell anything"
│
▼
┌─────────────────────────────────────────────────┐
│ Ask: Do you have sub distributors under you?    │
└───────────────────────┬─────────────────────────┘
                        │
            ┌───────────┴───────────┐
            │                       │
            ▼                       ▼
    ┌───────────────┐       ┌───────────────┐
    │      YES      │       │      NO       │
    └───────┬───────┘       └───────┬───────┘
            │                       │
            ▼                       ▼
┌───────────────────────┐   ┌───────────────────┐
│ Check if Company      │   │ Check for return  │
│ delivered directly    │   │ orders or manual  │
│ to any sub distributor│   │ stock adjustments │
│ recently.             │   │                   │
└───────────┬───────────┘   │ If none found,    │
            │               │ escalate to tech. │
            ▼               └───────────────────┘
┌───────────────────────────────────────────────┐
│ THIS IS EXPECTED BEHAVIOR                     │
│                                               │
│ When Company delivers directly to your sub    │
│ distributor, your stock decreases because     │
│ this counts as a "forward sale" from you.     │
│                                               │
│ The system automatically creates an order     │
│ for you to keep records matched.              │
│                                               │
│ Check your orders - you should see an auto    │
│ created order matching the sub distributors   │
│ delivery.                                     │
└───────────────────────────────────────────────┘
```

</div>

---

## Error Messages Explained

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin: 16px 0;">

| Error Message | What It Means | What to Do |
|:--------------|:--------------|:-----------|
| "Invalid distributor" | Distributor ID does not exist or is deleted | Verify distributor is active. Check for typos in ID. |
| "Distributor is inactive" | Distributor account has been deactivated | Contact admin to reactivate if appropriate. |
| "Invalid product" | Product ID does not exist | Check product catalog. Product may have been removed. |
| "Invalid product variant" | Variant does not belong to the product | Check product configuration. |
| "Quantity must be greater than 0" | User entered zero or negative quantity | Enter a positive number. |
| "Order not found" | Order ID does not exist | Verify order ID. May have been deleted. |
| "Order must be in executed status to complete" | Trying to complete order that is not ready | Move order through proper status sequence first. |
| "Cannot transition from X to Y" | Invalid status change attempted | Orders must follow the sequence. Check current status. |
| "Insufficient stock" | Trying to order more than available | Check stock levels. Reduce quantity or wait for replenishment. |
| "Parent distributor not found" | Sub distributors parent is missing | Data issue. Escalate to tech team. |
| "Child order already exists" | System tried to create duplicate auto order | No action needed. This is a safety check. |

</div>

---

## When to Escalate

<div style="background-color: #fef2f2; border-left: 4px solid #b91c1c; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #b91c1c;">Escalate to Tech Team When:</strong>
</div>

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin: 16px 0;">

| Situation | Why Escalate | Priority |
|:----------|:-------------|:--------:|
| Stock went negative | Should never happen. Data integrity issue. | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| Order completed but no stock update | Stock management failed silently | <span style="background-color: #b91c1c; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P0</span> |
| Duplicate orders created | System created same order twice | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| Auto order not created for Sole Handler | Business logic failure | <span style="background-color: #F12300; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P1</span> |
| Invoice not generated on completion | Invoice creation failed | <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P2</span> |
| Order stuck for more than 24 hours | Process bottleneck or system issue | <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P2</span> |
| App crashes consistently | Application bug | <span style="background-color: #b45309; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P2</span> |
| Data showing differently on app vs web | Sync issue | <span style="background-color: #047857; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">P3</span> |

</div>

### Information to Provide When Escalating

<div style="background-color: #ecfdf5; border-left: 4px solid #047857; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #047857;">Checklist:</strong> <span style="color: #334155;">Gather this information before escalating to tech team.</span>
</div>

**Always include:**
- Order ID (if applicable)
- Distributor ID and name
- Distributor type (Sole, Sole Handler, Sub Distributor)
- Current order status
- Expected vs actual behavior
- Timestamp when issue occurred
- Screenshots (if user provided)

**For stock issues, also include:**
- Product name and ID
- Expected stock quantity
- Actual stock quantity in system
- Recent orders for this product (last 7 days)

**For Sole Handler auto order issues:**
- Parent order ID
- Sub distributor details
- Whether child_order_id is populated

---

## Quick Reference

### Distributor Types Cheat Sheet

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; padding: 16px; margin: 16px 0; border-radius: 8px; overflow-x: auto; font-family: monospace;">

```
┌─────────────────────────────────────────────────────────────────┐
│                    DISTRIBUTOR TYPES                            │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  SOLE DISTRIBUTOR (Flag 1)                                      │
│  ├── Independent                                                │
│  ├── No parent, no children                                     │
│  └── Company always delivers                                    │
│                                                                 │
│  SOLE HANDLER (Flag 3)                                          │
│  ├── Has sub distributors under them                            │
│  ├── Company delivers to them                                   │
│  ├── They deliver to their sub distributors                     │
│  └── Stock decreases when Company delivers to their subs        │
│                                                                 │
│  SUB DISTRIBUTOR (Flag 4)                                       │
│  ├── Has a parent (Sole Handler)                                │
│  ├── Either Company or parent delivers                          │
│  └── If Company delivers, parent stock also affected            │
│                                                                 │
│  OTHER (Flag 2)                                                 │
│  └── Special cases, treat like Sole Distributor                 │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

</div>

### Order Status Cheat Sheet

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; padding: 16px; margin: 16px 0; border-radius: 8px; overflow-x: auto; font-family: monospace;">

```
┌─────────────────────────────────────────────────────────────────┐
│                    ORDER STATUS FLOW                            │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  PENDING APPROVAL (0)  →  Waiting for company approval          │
│         │                 Contact: Sales Team                   │
│         ▼                                                       │
│  PENDING (1)           →  Approved, in warehouse queue          │
│         │                 Contact: Warehouse                    │
│         ▼                                                       │
│  PROCESSED (2)         →  Picked and packed                     │
│         │                 Contact: Logistics                    │
│         ▼                                                       │
│  EXECUTED (3)          →  Out for delivery                      │
│         │                 Contact: Warehouse to complete        │
│         ▼                                                       │
│  COMPLETED (4)         →  Done! Stock updated, invoice created  │
│                           No further action possible            │
│                                                                 │
│  CANCELLED (5)         →  Order terminated                      │
│                           Create new order if needed            │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

</div>

### Common Fields Explained

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin: 16px 0;">

| Field Name | What It Is | Why It Matters |
|:-----------|:-----------|:---------------|
| Order ID | Unique number for each order | Use this when reporting issues |
| Distributor ID | Unique number for each distributor | Identifies who the order is for |
| Parent Distributor | The Sole Handler above a Sub Distributor | Affects stock flow |
| Order Type | Whether its a regular order or return | Returns reverse the stock flow |
| Fulfillment By | Who delivers (Company or Sole Handler) | Determines delivery responsibility |
| Status | Current stage of the order | Tells you what happens next |
| Child Order ID | Auto created order for Sole Handler | Shows if automatic order was made |
| Parent Order ID | Original order that triggered auto order | Links back to the source |
| Executed Qty | Actual quantity delivered | May differ from ordered quantity |

</div>

### Key Contacts by Issue Type

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin: 16px 0;">

| Issue Type | First Contact | Escalation |
|:-----------|:--------------|:-----------|
| Order approval delays | Sales Team | Sales Manager |
| Processing delays | Warehouse Team | Warehouse Manager |
| Delivery delays | Logistics Team | Logistics Manager |
| Stock discrepancies | Start with above, then... | Tech Team |
| System errors | Tech Team | Tech Lead |
| Account/access issues | Admin Team | IT Manager |
| Invoice/payment issues | Finance Team | Finance Manager |

</div>

---

## Scripts for Common Situations

### When Distributor Complains About Delivery Delay

> "I understand your order has been delayed. Let me check the current status for you. Can you please provide your order number or distributor name?"

After checking:

> "Your order is currently in [STATUS] stage. The next step is [NEXT ACTION] which is handled by [TEAM]. I will follow up with them and get back to you within [TIMEFRAME]."

### When Sole Handler Stock Decreased Unexpectedly

> "I see your stock has decreased. Let me check if the company delivered directly to any of your sub distributors recently."

If auto order found:

> "Yes, I found that the company delivered [QUANTITY] to [SUB DISTRIBUTOR NAME] on [DATE]. When this happens, your stock is automatically adjusted because this counts as a forward sale from your end. You should also see a matching order in your order history. This is expected behavior to keep all records balanced."

### When Stock Numbers Do Not Match

> "I understand the stock numbers are not matching. Let me help you investigate. First, can you tell me:
> 1. Which product is affected?
> 2. What quantity does the system show?
> 3. What quantity do you physically have?
> 4. When did you first notice this difference?"

After gathering info:

> "Thank you. I will check the recent orders and stock movements for this product. This may take [TIMEFRAME]. I will update you with findings and next steps."

---

## Summary: The 5 Minute Guide

**If user cannot create order:**
1. Check if distributor is active
2. Check if products are assigned
3. Verify quantities are positive
4. Check network connectivity

**If order is stuck:**
1. Find current status
2. Contact responsible team (Sales → Warehouse → Logistics → Warehouse)
3. Follow up until completed

**If stock is wrong:**
1. Ask MORE or LESS than expected
2. Check recent orders and returns
3. For Sole Handlers, check sub distributor deliveries
4. Escalate to tech if no explanation found

**If invoice is missing:**
1. Check if order is completed
2. Completed orders should have invoices
3. Escalate to tech if completed but no invoice

**If Sole Handler stock decreased unexpectedly:**
1. Check for direct deliveries to sub distributors
2. Explain automatic forward sale matching
3. Point them to the auto created order in their history

---

<div style="text-align: center; color: #64748b; font-size: 11px; margin-top: 40px; padding-top: 20px; border-top: 1px solid #e2e8f0;">
<strong style="color: #001e35;">Allomate Solutions</strong> | Primary Sales Order Cycle | Support Guide<br>
<span style="color: #94a3b8;">Last Updated: January 2025</span>
</div>
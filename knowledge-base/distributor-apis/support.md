# Distributor Portal: Support Guide

<div style="background-color: #eff6ff; border-left: 4px solid #1e40af; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #001e35;">Document Type:</strong> Support Guide | <strong style="color: #001e35;">Module:</strong> Distributor Portal | <strong style="color: #001e35;">Audience:</strong> Support Staff
</div>

<div style="background-color: #fffbeb; border-left: 4px solid #b45309; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #b45309;">Prerequisites:</strong> <span style="color: #334155;">Read the Business Overview first to understand the order to cash workflow and how distributors use the portal.</span>
</div>

---

## Understanding User Roles

### Quick Identification

| If User Says... | They Are... | What They Do |
|:----------------|:------------|:-------------|
| "I am a distributor" / "I run a distribution business" | Distributor Admin | Manages the entire portal, processes orders, handles dispatch |
| "I work at the warehouse" / "I prepare loads" | Warehouse Staff | Prepares goods for dispatch, manages stock |
| "I handle accounts" / "I manage payments" | Accountant | Manages credits, recoveries, ledgers |
| "I deliver goods" / "I am a salesman" | Salesman | Does not use portal directly, but their work is entered by admin |
| "I take orders from shops" / "I am an Order Booker" | Order Booker | Uses mobile app, not the portal. Redirect to Mobile App support. |

### What Each Role Does

**Distributor Admin:** The main user of the portal. They log in, see orders from field staff, assign salesmen, create dispatch lists, record deliveries and payments, and view reports. They have access to everything.

**Warehouse Staff:** Limited access. They see what needs to be dispatched, prepare the load sheets, and help with stock management. They cannot process payments or view financial reports.

**Accountant:** Focuses on money matters. They view credit reports, record recoveries from retailers, manage the ledger, and generate financial documents. They may not handle dispatch operations.

**Salesman:** Does not log into the portal. The distributor admin enters their delivery results and daily reports on their behalf.

---

## Identifying Issues

### Step 1: What Role is the User?

Ask: "What do you do with the Distributor Portal?"

- If they mention orders, dispatch, reports → Distributor Admin
- If they mention stock, loading → Warehouse Staff
- If they mention credits, payments, ledger → Accountant
- If they mention taking orders, visiting shops → Order Booker (wrong portal, use Mobile App)

### Step 2: What Are They Trying to Do?

| User Goal | Portal Section |
|:----------|:---------------|
| Log in to the portal | Authentication |
| See orders from Order Bookers | Order Management |
| Assign salesman to orders | Order Processing |
| Prepare dispatch / load sheet | Dispatch Management |
| Record what salesman delivered | Execution Management |
| See how much retailers owe | Credit Management |
| View sales reports | Reports |
| Create a counter sale | Order Management (Counter Sale) |
| Manage salesmen | Salesman Management |
| Change password | Account Settings |

### Step 3: What Error Do They See?

Ask: "What message do you see on the screen?" or "What happens when you try?"

Common responses:
- "It says invalid credentials"
- "I cannot see any orders"
- "The button does not work"
- "It shows an error message"
- "The page is blank"
- "It is very slow"

---

## Common Problems and Solutions

### Login Issues

| Problem | Possible Cause | Solution |
|:--------|:---------------|:---------|
| "Invalid Credentials" message | Wrong username or password | Ask user to verify username. If forgotten, reset password from admin panel or contact IT. |
| "Invalid Credentials" with correct password | Account may be inactive | Check if distributor status is active. Contact IT to verify account status. |
| "Invalid Credentials" with correct password | Account not approved yet | New distributors need approval. Check approval status with admin team. |
| Cannot reach login page | Network issue or site down | Check internet connection. Try different browser. Check if site is accessible. |
| Login works but immediately logs out | Session issue or browser problem | Clear browser cache and cookies. Try incognito mode. Try different browser. |
| "Token expired" message | Session timed out | User was inactive too long. Simply log in again. |
| Login page loads forever | Slow connection or server issue | Check internet speed. If persistent, escalate to IT. |

### Order Viewing Issues

| Problem | Possible Cause | Solution |
|:--------|:---------------|:---------|
| "I do not see any orders" | No pending orders exist | Orders appear when Order Bookers submit them. Ask if OBs have booked orders today. |
| "I do not see any orders" | Orders already processed | Processed orders move to dispatch section. Check dispatch listing. |
| "Orders from yesterday missing" | Already processed or cancelled | Check dispatch section or cancelled orders list. |
| "I see orders but cannot open details" | Permission issue | Check if user has view permission for orders. Contact admin. |
| "Order total looks wrong" | Tax or discount applied | Totals include tax and discounts. Check order details for breakdown. |
| "Hold orders not showing" | Filtered out by default | Look for "Hold Orders" filter or tab. They are tracked separately. |

### Order Processing Issues

| Problem | Possible Cause | Solution |
|:--------|:---------------|:---------|
| "Cannot assign salesman" | No salesmen created | User needs to create salesmen first in Salesman Management. |
| "Cannot assign salesman" | Salesman is inactive | Check if selected salesman status is active. |
| "Salesman assigned but orders not moving" | Processing incomplete | Ensure all orders in the batch are selected. Try refreshing the page. |
| "Wrong salesman assigned" | User selected wrong one | Cannot change after processing. May need to revert and reassign. |
| "Some orders not included" | Orders were on hold | Hold orders are excluded. Release hold first, then assign. |

### Dispatch Issues

| Problem | Possible Cause | Solution |
|:--------|:---------------|:---------|
| "Cannot create load sheet" | No processed orders | Orders must be assigned to salesman first. Check order processing. |
| "Cannot create load sheet" | Load sheet already exists | Each assignment can have only one load sheet. Check existing dispatches. |
| "Stock shows insufficient" | Not enough inventory | Check stock levels. Cannot dispatch more than available. |
| "Cannot add extra stock" | Exceeds available quantity | Extra issue cannot exceed what is in warehouse. |
| "Dispatch button not working" | Stock allocation not saved | Save the allocation first before creating dispatch. |
| "Cannot revert dispatch" | Execution already started | Cannot revert if salesman has already recorded deliveries. |

### Execution Issues

| Problem | Possible Cause | Solution |
|:--------|:---------------|:---------|
| "Cannot find load to execute" | Load not dispatched yet | Dispatch must be completed before execution. Check dispatch status. |
| "Cannot enter more than dispatched" | System limit | Executed quantity cannot exceed what was loaded. This is correct behavior. |
| "DSR not generating" | Execution not completed | All orders must be processed before DSR generates. |
| "Totals do not match" | Returns or partial delivery | Check if some items were returned. DSR shows actual delivered amounts. |
| "Payment not saved" | Missing required fields | Ensure payment amount and mode are entered. |
| "Order still shows as dispatched" | Execution not completed | Click complete/save to finalize execution. |

### Counter Sale Issues

| Problem | Possible Cause | Solution |
|:--------|:---------------|:---------|
| "Cannot create counter sale" | Missing retailer | A retailer must be selected even for walk-in sales. |
| "Product not in list" | Not in catalogue | Only products assigned to distributor catalogue appear. Contact admin to add. |
| "Insufficient stock" error | Not enough inventory | Check stock. Counter sale deducts immediately. |
| "Price showing wrong" | Catalogue price used | Prices come from assigned catalogue. Cannot change in counter sale. |
| "Tax calculated wrong" | Retailer filer status | Tax rate depends on retailer being filer or non-filer. Check retailer details. |

### Credit and Recovery Issues

| Problem | Possible Cause | Solution |
|:--------|:---------------|:---------|
| "Retailer balance wrong" | Recent transactions not synced | Balance updates after execution completes. Wait or refresh. |
| "Cannot add opening balance" | Already set previously | Opening balance can only be set once per retailer. |
| "Recovery not saving" | Amount exceeds pending | Cannot recover more than what retailer owes. Check pending amount. |
| "Old invoices not showing" | Already fully paid | Only invoices with pending amounts appear for recovery. |
| "Credit report empty" | No credit sales | Report only shows retailers with pending balances. |

### Report Issues

| Problem | Possible Cause | Solution |
|:--------|:---------------|:---------|
| "Report shows zero" | No data for selected period | Check date range. There may be no transactions for that period. |
| "DSR not found" | Wrong date or salesman | Verify the date and salesman selection. DSR exists only for completed executions. |
| "PDF not downloading" | Browser blocking downloads | Check browser download settings. Try different browser. |
| "Report very slow" | Large data range | Try smaller date range. Large reports take time to generate. |

### Salesman Management Issues

| Problem | Possible Cause | Solution |
|:--------|:---------------|:---------|
| "Cannot create salesman" | Missing required fields | Name and CNIC are required. Ensure all fields filled. |
| "CNIC rejected" | Wrong format | CNIC must be in format: 12345-1234567-1 (with dashes). |
| "Duplicate CNIC" error | Already exists | Another salesman has this CNIC. Each CNIC must be unique. |
| "Cannot see salesman in list" | Inactive status | Inactive salesmen may be hidden. Check filters. |

### Primary Sales Issues (Sole Distributors Only)

| Problem | Possible Cause | Solution |
|:--------|:---------------|:---------|
| "Do not see Primary Sales option" | Not a Sole Distributor | Only Sole Distributors can access Primary Sales. Sub Distributors cannot. |
| "Cannot see sub-distributors" | None linked | Sub-distributors must be created and linked by admin. |
| "Cannot add opening balance" | Already added | Opening balance can only be set once per sub-distributor. |

---

## Troubleshooting Flowcharts

### Login Problem Flowchart

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; padding: 16px; margin: 16px 0; border-radius: 8px; overflow-x: auto; font-family: monospace;">

```
START: User cannot log in
         │
         ▼
    ┌─────────────────┐
    │ Does login page │
    │ load properly?  │
    └────────┬────────┘
             │
     ┌───────┴───────┐
     │               │
    YES              NO
     │               │
     ▼               ▼
┌─────────┐    ┌─────────────────┐
│ User    │    │ Check internet  │
│ enters  │    │ connection.     │
│ creds   │    │ Try different   │
└────┬────┘    │ browser.        │
     │         │ If still fails, │
     ▼         │ ESCALATE to IT. │
┌─────────────────┐    └─────────────────┘
│ Does error say  │
│ "Invalid Creds"?│
└────────┬────────┘
         │
 ┌───────┴───────┐
 │               │
YES              NO (other error)
 │               │
 ▼               ▼
┌─────────────────┐    ┌─────────────────┐
│ Verify username │    │ Note exact error│
│ is correct.     │    │ message and     │
│ Try password    │    │ ESCALATE to IT. │
│ reset.          │    └─────────────────┘
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Still failing?  │
└────────┬────────┘
         │
 ┌───────┴───────┐
 │               │
YES              NO
 │               │
 ▼               ▼
┌─────────────────┐    ┌─────────────────┐
│ Account may be  │    │ RESOLVED        │
│ inactive or not │    │ User can log in │
│ approved.       │    └─────────────────┘
│ ESCALATE to IT  │
│ with username.  │
└─────────────────┘
```

</div>

### Order Not Showing Flowchart

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; padding: 16px; margin: 16px 0; border-radius: 8px; overflow-x: auto; font-family: monospace;">

```
START: User says "I do not see orders"
         │
         ▼
    ┌─────────────────────┐
    │ Which section are   │
    │ they looking at?    │
    └──────────┬──────────┘
               │
    ┌──────────┼──────────┐
    │          │          │
 New Orders  Dispatch  Execution
    │          │          │
    ▼          ▼          ▼
┌─────────┐ ┌─────────┐ ┌─────────┐
│ Did OBs │ │ Were    │ │ Was     │
│ book    │ │ orders  │ │ dispatch│
│ orders  │ │ assigned│ │ created?│
│ today?  │ │ to SM?  │ │         │
└────┬────┘ └────┬────┘ └────┬────┘
     │           │           │
 ┌───┴───┐   ┌───┴───┐   ┌───┴───┐
 │       │   │       │   │       │
YES     NO  YES     NO  YES     NO
 │       │   │       │   │       │
 ▼       ▼   ▼       ▼   ▼       ▼
Check   Ask  Check   Go   Check   Go to
if      OBs  Dispatch back Execution Dispatch
orders  to   section  to   section   first
are on  book         New
hold    orders       Orders
```

</div>

### Cannot Process Orders Flowchart

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; padding: 16px; margin: 16px 0; border-radius: 8px; overflow-x: auto; font-family: monospace;">

```
START: User cannot assign salesman
         │
         ▼
    ┌─────────────────────┐
    │ Are there pending   │
    │ orders visible?     │
    └──────────┬──────────┘
               │
       ┌───────┴───────┐
       │               │
      YES              NO
       │               │
       ▼               ▼
┌─────────────────┐  ┌─────────────────┐
│ Are salesmen    │  │ No orders to    │
│ created and     │  │ process. Wait   │
│ showing in list?│  │ for OBs to book.│
└────────┬────────┘  └─────────────────┘
         │
 ┌───────┴───────┐
 │               │
YES              NO
 │               │
 ▼               ▼
┌─────────────────┐  ┌─────────────────┐
│ Is the salesman │  │ Create salesmen │
│ status active?  │  │ first in        │
└────────┬────────┘  │ Salesman Mgmt.  │
         │           └─────────────────┘
 ┌───────┴───────┐
 │               │
YES              NO
 │               │
 ▼               ▼
┌─────────────────┐  ┌─────────────────┐
│ Select orders,  │  │ Activate the    │
│ select salesman,│  │ salesman or     │
│ click assign.   │  │ use different   │
│ If still fails, │  │ one.            │
│ ESCALATE.       │  └─────────────────┘
└─────────────────┘
```

</div>

### Stock Insufficient Flowchart

<div style="background-color: #fef2f2; border: 1px solid #fca5a5; padding: 16px; margin: 16px 0; border-radius: 8px; overflow-x: auto; font-family: monospace;">

```
START: "Insufficient Stock" error
         │
         ▼
    ┌─────────────────────┐
    │ Check current stock │
    │ in Stock section    │
    └──────────┬──────────┘
               │
               ▼
    ┌─────────────────────┐
    │ Is stock really     │
    │ less than needed?   │
    └──────────┬──────────┘
               │
       ┌───────┴───────┐
       │               │
      YES              NO
       │               │
       ▼               ▼
┌─────────────────┐  ┌─────────────────┐
│ Options:        │  │ Stock may be    │
│ 1. Reduce order │  │ allocated to    │
│    quantity     │  │ other dispatches│
│ 2. Wait for new │  │ Check pending   │
│    stock receipt│  │ allocations.    │
│ 3. Split order  │  │ If mismatch,    │
│    (partial)    │  │ ESCALATE to IT. │
└─────────────────┘  └─────────────────┘
```

</div>

### Credit Recovery Problem Flowchart

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; padding: 16px; margin: 16px 0; border-radius: 8px; overflow-x: auto; font-family: monospace;">

```
START: Cannot add recovery
         │
         ▼
    ┌─────────────────────┐
    │ Is the invoice      │
    │ showing in list?    │
    └──────────┬──────────┘
               │
       ┌───────┴───────┐
       │               │
      YES              NO
       │               │
       ▼               ▼
┌─────────────────┐  ┌─────────────────┐
│ Is recovery     │  │ Invoice may be  │
│ amount <= the   │  │ already paid or │
│ pending amount? │  │ from different  │
└────────┬────────┘  │ distributor.    │
         │           └─────────────────┘
 ┌───────┴───────┐
 │               │
YES              NO
 │               │
 ▼               ▼
┌─────────────────┐  ┌─────────────────┐
│ Try saving      │  │ Cannot recover  │
│ again. If       │  │ more than owed. │
│ still fails,    │  │ Reduce amount   │
│ ESCALATE.       │  │ to pending amt. │
└─────────────────┘  └─────────────────┘
```

</div>

---

## Error Messages Explained

| Error Message | What It Means | What to Do |
|:--------------|:--------------|:-----------|
| "Invalid Credentials" | Username or password is wrong, or account is inactive | Verify credentials. If correct, check account status with IT. |
| "Token expired" | User was inactive and session ended | Log in again. This is normal after being away. |
| "Unauthorized" | User does not have permission for this action | Check user permissions. May need admin to grant access. |
| "Resource not found" | The item they are looking for does not exist | Verify the ID is correct. Item may have been deleted. |
| "Validation error" | Required information is missing or in wrong format | Check all required fields are filled correctly. |
| "Insufficient stock" | Not enough inventory for the requested quantity | Reduce quantity or wait for stock replenishment. |
| "Cannot cancel order" | Order is already completed or dispatched | Completed orders cannot be cancelled. Can only return goods. |
| "Duplicate entry" | Trying to create something that already exists | Check if record already exists. Cannot duplicate unique items. |
| "Opening balance already added" | Opening balance was set before | Opening balance is one-time only. Cannot reset. Contact admin for adjustments. |
| "You cannot cancel the order" | Order status does not allow cancellation | Only pending and processed orders can be cancelled. |
| "Invalid CNIC format" | CNIC number format is wrong | Use format: 12345-1234567-1 (5 digits, dash, 7 digits, dash, 1 digit) |
| "Server error" | Something went wrong on the system side | Note exact error. Ask user to try again. If persistent, escalate to IT. |
| "Network error" | Connection problem | Check internet. Try refreshing page. |

---

## When to Escalate

### Escalate to Tech Team When...

<div style="background-color: #fef2f2; border-left: 4px solid #b91c1c; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #b91c1c;">Escalate immediately if:</strong>
</div>

1. **Login fails with correct credentials** and account is confirmed active and approved
2. **Server errors** (500 errors) that persist after retry
3. **Data mismatch** - stock, balance, or totals that do not add up correctly
4. **Missing data** - orders, records, or transactions that should exist but do not
5. **Permission errors** for users who should have access
6. **Stuck workflows** - orders stuck between statuses
7. **Calculation errors** - tax, discount, or total calculations that appear wrong
8. **PDF or report generation** that consistently fails
9. **Sync issues** - mobile app orders not appearing in portal
10. **Multiple users** reporting the same problem

### Do NOT Escalate For...

<div style="background-color: #ecfdf5; border-left: 4px solid #047857; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #047857;">Handle at support level:</strong>
</div>

1. Forgotten passwords (guide through reset)
2. User does not know how to use a feature (guide through steps)
3. Insufficient stock (this is correct behavior)
4. Cannot cancel completed orders (this is correct behavior)
5. Opening balance already set (this is correct behavior)
6. Report shows zero (check if data exists for period)
7. Slow page load (check internet, try different browser)

### Information to Provide When Escalating

Before escalating, gather this information:

| Information | How to Get It |
|:------------|:--------------|
| Distributor username | Ask the user |
| Distributor name | Ask the user |
| Exact error message | Ask user to read it or share screenshot |
| What they were trying to do | Ask for step-by-step of their actions |
| When it started | Ask when they first noticed |
| Browser and device | Ask what browser on what device |
| Screenshots | Request if possible |
| Order ID or record ID | If applicable, get the specific ID |
| Frequency | Does it happen every time or sometimes? |

---

## Quick Reference

### Order Status Cheat Sheet

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin: 16px 0;">

| Status | What It Means | Where User Sees It | What Can Be Done |
|:-------|:--------------|:-------------------|:-----------------|
| **Pending** | Order received from field, waiting to be assigned | New Orders section | Assign salesman, put on hold, cancel |
| **Processed** | Salesman assigned, ready for dispatch | Dispatch section | Create load sheet, cancel |
| **Dispatched** | Goods loaded, salesman departed | Execution section | Record deliveries, cannot cancel |
| **Completed** | Delivered and paid | Reports, history | Nothing, final state |
| **Credit Sale** | Delivered but not paid | Credit reports | Collect recovery |
| **Cancelled** | Order was cancelled | Cancelled orders | Nothing, final state |
| **On Hold** | Order paused, not being processed | May be filtered separately | Release hold to process |

</div>

### Common Fields Explained

| Field Name | What It Is | Why It Matters |
|:-----------|:-----------|:---------------|
| Distributor Code | Unique code for the distributor business | Used to identify them in the system |
| Assignment ID | Unique code for a batch of orders assigned to salesman | Tracks which orders go together |
| Load ID | Unique code for a dispatch/load sheet | Tracks what was loaded on vehicle |
| Invoice Number | Unique number for completed sales | Used for billing and accounting |
| CNIC | National ID card number | Required for salesmen registration |
| NTN | National Tax Number | For tax registered businesses |
| STRN | Sales Tax Registration Number | For provincial sales tax |
| Filer Status | Whether retailer is registered for income tax | Affects tax rate applied |
| Trade Price | Price at which distributor sells to retailer | The selling price |
| Pref ID | Product variant identifier | Distinguishes same product in different packaging |
| Segment | Category of retailer (General Trade, Modern Trade) | Affects discounts and schemes |
| Channel | Type of retailer (Grocery, Pharmacy, etc.) | More specific classification |

### Workflow Summary

<div style="background-color: #ecfdf5; border: 1px solid #6ee7b7; padding: 16px; margin: 16px 0; border-radius: 8px;">

**Normal Order Flow:**

1. **Order Booker** takes order in field → appears in **New Orders**
2. **Distributor Admin** assigns salesman → moves to **Dispatch**
3. **Warehouse** prepares load sheet → salesman departs
4. **Salesman** delivers goods → admin records in **Execution**
5. **Execution complete** → order becomes **Completed** or **Credit Sale**
6. **DSR generated** → day closed

**Counter Sale Flow:**

1. Retailer walks in → admin creates **Counter Sale**
2. Payment collected → immediately **Completed**
3. Stock deducted → done

</div>

---

## Tips for Supporting Distributors

### Communication Tips

1. **Speak in business terms** - say "orders" not "records", "shops" not "retailers"
2. **Be patient** - many distributors are not tech-savvy
3. **Ask for screenshots** - pictures explain problems better than words
4. **Confirm understanding** - repeat back what they said to make sure you got it right
5. **Guide step by step** - do not assume they know where buttons are

### Common Misunderstandings

| User Says | What They Usually Mean |
|:----------|:-----------------------|
| "The system is not working" | Something specific is not working as expected |
| "My orders disappeared" | Orders moved to a different section (processed/dispatched) |
| "The amount is wrong" | Tax or discounts were applied that they did not expect |
| "I cannot find my salesman" | Salesman may be inactive or not created yet |
| "Reports are wrong" | May be looking at wrong date range or section |
| "Stock is wrong" | Stock may be allocated to pending dispatches |

### Verification Steps

Before troubleshooting, always verify:

1. **Is the user logged in correctly?** - Sometimes they are in wrong account
2. **Are they in the right section?** - Many issues are just wrong navigation
3. **What date are they looking at?** - Date filters cause many "missing data" issues
4. **Did they refresh the page?** - Simple refresh solves many display issues
5. **What browser are they using?** - Some issues are browser-specific

---

## Contact Information

### Support Escalation Path

| Level | Who | When |
|:------|:----|:-----|
| Level 1 | Support Team (You) | All initial contacts |
| Level 2 | Technical Support | Login issues, data mismatches, system errors |
| Level 3 | Development Team | Bugs, feature issues, database problems |
| Admin | System Administrator | Account activation, permissions, approvals |

### Hours of Support

| Day | Hours |
|:----|:------|
| Monday - Friday | 9:00 AM - 6:00 PM |
| Saturday | 9:00 AM - 2:00 PM |
| Sunday | Closed |

*Escalations outside hours will be addressed next business day unless marked critical.*

---

<div style="text-align: center; color: #64748b; font-size: 11px; margin-top: 40px; padding-top: 20px; border-top: 1px solid #e2e8f0;">
<strong style="color: #001e35;">Allomate Solutions</strong> | Distributor Portal | Support Guide<br>
<span style="color: #94a3b8;">Last Updated: January 2025</span>
</div>
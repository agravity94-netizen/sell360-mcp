# Business Overview: Primary Sales Order Cycle

<div style="background-color: #eff6ff; border-left: 4px solid #1e40af; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #001e35;">Document Type:</strong> Business Overview | <strong style="color: #001e35;">Module:</strong> Primary Sales Order Cycle | <strong style="color: #001e35;">Audience:</strong> Everyone
</div>

<div style="background-color: #fffbeb; border-left: 4px solid #b45309; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #b45309;">Prerequisites:</strong> <span style="color: #334155;">Read the Glossary in Start Here document first to understand key terms.</span>
</div>

---

## What is This Module?

The Primary Sales Order Cycle module is the backbone of how products flow from the Company into the hands of distributors. Every time the Company sells goods to a distributor, this module handles the entire journey from order creation to final delivery and stock update.

Think of it as the Companys wholesale counter. When a distributor needs stock, they place an order. The Company processes it, dispatches the goods, and the distributors inventory increases. Simple in concept, but the system handles complex scenarios like multi level distribution networks, automatic order matching, and return processing.

This module solves a critical business problem: tracking exactly where every carton goes and ensuring financial records match physical stock movements. Without this, Companies would have no visibility into their primary sales channel, leading to stock discrepancies, financial mismatches, and unhappy distributors.

---

## Real World Example

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin: 16px 0;">

### Imagine: National Biscuits Company

National Biscuits is an FMCG company based in Lahore. They manufacture biscuits and distribute them across Pakistan through a network of distributors.

**The Distribution Network:**

National Biscuits has set up their distribution like this:

In **Karachi**, they work with **Karachi Wholesale Traders**, a large distributor who handles the entire city. This distributor buys directly from National Biscuits and manages everything themselves. They are a **Sole Distributor**.

In **Punjab**, the situation is more complex. They have **Punjab Distribution Network** as their main partner. But Punjab is huge, so Punjab Distribution Network has sub distributors in different cities. They have **Faisalabad Traders** handling Faisalabad and **Multan Distributors** handling Multan. Punjab Distribution Network is a **Sole Handler**, and the city level distributors are **Sub Distributors**.

</div>

### How Orders Work: Three Scenarios

<div style="background-color: #ecfdf5; border: 1px solid #6ee7b7; padding: 16px; margin: 16px 0; border-radius: 8px;">

**Scenario 1: Simple Direct Order**

Karachi Wholesale Traders needs 500 cartons of Zeera Biscuits.

1. The sales team at National Biscuits creates an order for 500 cartons
2. The warehouse team processes and packs the order
3. The delivery truck is dispatched to Karachi
4. Upon delivery confirmation, the order is marked completed
5. Karachi Wholesale Traders stock increases by 500 cartons
6. An invoice is generated and added to their ledger

This is straightforward. Company sells to Distributor. One order, one delivery, one stock update.

</div>

<div style="background-color: #eff6ff; border: 1px solid #93c5fd; padding: 16px; margin: 16px 0; border-radius: 8px;">

**Scenario 2: Sole Handler Fulfills to Sub Distributor**

Faisalabad Traders (sub distributor) needs 200 cartons. Their parent, Punjab Distribution Network (Sole Handler), has stock and will fulfill this order.

1. Punjab Distribution Network creates an order from their app for Faisalabad Traders
2. Punjab Distribution Network picks 200 cartons from their own warehouse
3. They deliver to Faisalabad Traders
4. Order is completed
5. Faisalabad Traders stock increases by 200 cartons
6. Punjab Distribution Network stock decreases by 200 cartons

National Biscuits is not involved in this transaction. The Sole Handler is acting like a mini company for their region. The Company sees this as a "forward sale" by the Sole Handler.

</div>

<div style="background-color: #fef2f2; border: 1px solid #fca5a5; padding: 16px; margin: 16px 0; border-radius: 8px;">

**Scenario 3: Company Fulfills Directly to Sub Distributor (The Complex One)**

Sometimes, National Biscuits decides to deliver directly to Faisalabad Traders instead of going through Punjab Distribution Network. Maybe its a large promotional order, or Punjab Distribution Network doesnt have enough stock.

1. National Biscuits creates an order for Faisalabad Traders (200 cartons)
2. The system sees that Faisalabad Traders parent is Punjab Distribution Network (a Sole Handler)
3. National Biscuits warehouse dispatches directly to Faisalabad
4. Upon completion, three things happen:
   - Faisalabad Traders stock increases by 200 cartons
   - Punjab Distribution Network stock DECREASES by 200 cartons (even though they didnt physically handle it)
   - **The system automatically creates a matching order** for Punjab Distribution Network

**Why the automatic order?** Because Punjab Distribution Network needs to account for this "forward sale" in their records. They essentially "sold" 200 cartons to Faisalabad even though the Company delivered directly. This keeps everyones books balanced.

</div>

---

## Distributor Types Explained

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; padding: 16px; margin: 16px 0; border-radius: 8px; overflow-x: auto; font-family: monospace;">

```
COMPANY (National Biscuits)
│
├── SOLE DISTRIBUTOR (Flag = 1)
│   Example: Karachi Wholesale Traders
│   └── Independent operator
│   └── Buys directly from Company
│   └── No sub distributors under them
│   └── Company always fulfills their orders
│
├── SOLE HANDLER (Flag = 3) ◄─── KEY ENTITY
│   Example: Punjab Distribution Network
│   │
│   └── Acts like a mini company for their region
│   └── Has sub distributors under them
│   └── Can fulfill orders to their sub distributors
│   └── Company fulfills orders TO the Sole Handler
│   │
│   └── SUB DISTRIBUTOR (Flag = 4)
│       Example: Faisalabad Traders, Multan Distributors
│       └── Operates under a Sole Handler
│       └── Can be fulfilled by EITHER:
│           • Their Sole Handler parent, OR
│           • The Company directly (triggers auto order)
│
└── OTHER DISTRIBUTOR (Flag = 2)
    └── Miscellaneous category for special cases
```

</div>

### Who They Are and What They Do

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin: 16px 0;">

| Distributor Type | Who They Are | What They Do | Who Fulfills Their Orders |
|:-----------------|:-------------|:-------------|:--------------------------|
| Sole Distributor | Large independent distributors in major markets | Buy from Company, sell to retailers in their area | Company (always) |
| Sole Handler | Regional distribution partners with their own network | Manage sub distributors, may hold large inventory | Company (always) |
| Sub Distributor | Smaller distributors under a Sole Handler | Handle distribution in specific localities | Either Sole Handler OR Company |
| Other | Special case distributors | Varies based on business arrangement | Company (typically) |

</div>

---

## Fulfillment: Who Delivers to Whom

The fulfillment setting determines who is responsible for getting goods to a distributor. This is set up when the distributor is created and can be changed later.

### Two Fulfillment Types

<div style="background-color: #ecfdf5; border-left: 4px solid #047857; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #047857;">Company Fulfills (Type 1):</strong> <span style="color: #334155;">The Company warehouse dispatches goods directly to this distributor. Used for Sole Distributors, Sole Handlers, and some Sub Distributors where direct delivery is preferred.</span>
</div>

<div style="background-color: #eff6ff; border-left: 4px solid #1e40af; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #1e40af;">Sole Handler Fulfills (Type 2):</strong> <span style="color: #334155;">The parent Sole Handler delivers to this Sub Distributor from their own stock. The Company is not directly involved in these transactions.</span>
</div>

### The Critical Combination

The interesting scenario happens when a Sub Distributor has:
- A Sole Handler as their parent, AND
- Fulfillment set to "Company Fulfills"

This means the Company delivers directly to the Sub Distributor, but the Sole Handler still needs to account for this as a forward sale. The system handles this automatically by creating a matching order for the Sole Handler.

---

## Hierarchy and Reporting

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; padding: 16px; margin: 16px 0; border-radius: 8px; overflow-x: auto; font-family: monospace;">

```
                    ┌─────────────────────────────────┐
                    │           COMPANY               │
                    │    (Source of all products)     │
                    └───────────────┬─────────────────┘
                                    │
            ┌───────────────────────┼───────────────────────┐
            │                       │                       │
            ▼                       ▼                       ▼
    ┌───────────────┐      ┌───────────────┐      ┌───────────────┐
    │     SOLE      │      │     SOLE      │      │     OTHER     │
    │  DISTRIBUTOR  │      │    HANDLER    │      │  DISTRIBUTOR  │
    │               │      │               │      │               │
    │  No children  │      │  Has children │      │  No children  │
    └───────────────┘      └───────┬───────┘      └───────────────┘
                                   │
                    ┌──────────────┴──────────────┐
                    │                             │
                    ▼                             ▼
            ┌───────────────┐            ┌───────────────┐
            │     SUB       │            │     SUB       │
            │  DISTRIBUTOR  │            │  DISTRIBUTOR  │
            │               │            │               │
            │  Reports to   │            │  Reports to   │
            │  Sole Handler │            │  Sole Handler │
            └───────────────┘            └───────────────┘
```

</div>

### Why This Hierarchy Matters

| Relationship | Business Implication |
|:-------------|:---------------------|
| Sub Distributor → Sole Handler | The Sub Distributors orders may affect the Sole Handlers stock and records |
| Sole Handler → Company | All Sole Handler orders come from Company. Their forward sales are tracked separately |
| Sole Distributor → Company | Simple one to one relationship. No complexity from child distributors |

The hierarchy ensures that when the Company fulfills an order to a Sub Distributor directly, the parent Sole Handler knows about it. Their stock is adjusted, and a matching order is created to keep their sales records accurate.

---

## Order Lifecycle

Every order goes through a defined set of stages. Understanding this lifecycle helps everyone know what to expect at each point.

### The Journey of an Order

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; padding: 16px; margin: 16px 0; border-radius: 8px; overflow-x: auto; font-family: monospace;">

```
    ┌─────────────────┐
    │ PENDING APPROVAL│ ◄── Distributor requests an order (optional stage)
    │    (Status 0)   │     Company must approve before processing
    └────────┬────────┘
             │ Approved
             ▼
    ┌─────────────────┐
    │     PENDING     │ ◄── Order is approved and waiting to be processed
    │    (Status 1)   │     Warehouse team can see it in their queue
    └────────┬────────┘
             │ Processing starts
             ▼
    ┌─────────────────┐
    │    PROCESSED    │ ◄── Warehouse has picked and packed the order
    │    (Status 2)   │     Ready for dispatch
    └────────┬────────┘
             │ Dispatched
             ▼
    ┌─────────────────┐
    │    EXECUTED     │ ◄── Order is on the way to the distributor
    │    (Status 3)   │     Delivery in progress
    └────────┬────────┘
             │ Delivered and confirmed
             ▼
    ┌─────────────────┐
    │    COMPLETED    │ ◄── Order delivered successfully
    │    (Status 4)   │     Stock updated, invoice created
    └─────────────────┘

             │
    At any stage, order can be:
             │
             ▼
    ┌─────────────────┐
    │    CANCELLED    │ ◄── Order stopped for any reason
    │    (Status 5)   │     No stock impact if cancelled before completion
    └─────────────────┘
```

</div>

### What Happens at Each Stage

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin: 16px 0;">

| Stage | What Happens | Who Does It | Can Be Changed? |
|:------|:-------------|:------------|:----------------|
| Pending Approval | Distributor submits order request | Distributor (via app) | Yes, can be modified or rejected |
| Pending | Order approved, in processing queue | Company approves | Yes, quantities can be adjusted |
| Processed | Warehouse picks and packs items | Warehouse team | Limited changes allowed |
| Executed | Goods dispatched, in transit | Logistics team | No changes, delivery in progress |
| Completed | Delivery confirmed, all systems updated | System (on confirmation) | No, order is finalized |
| Cancelled | Order stopped | Authorized personnel | N/A, order is terminated |

</div>

### The Magic of Completion

When an order reaches "Completed" status, several things happen automatically:

1. **Invoice Created**: A formal invoice is generated with all line items, prices, taxes, and totals
2. **Ledger Updated**: The distributors account is debited with the order amount
3. **Stock Updated**: The receiving distributors inventory increases
4. **Parent Stock Adjusted**: If there is a parent distributor, their stock decreases
5. **Auto Order Created**: If the parent is a Sole Handler and Company fulfilled directly, a matching order is created for the Sole Handler

---

## Order Types

Not all orders flow in the same direction. The system handles different types of transactions.

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin: 16px 0;">

| Order Type | What It Is | Stock Impact | When Used |
|:-----------|:-----------|:-------------|:----------|
| Booked Visited | Order booked during a sales visit | Normal (stock IN to distributor) | Regular sales calls |
| Backend | Order created through web admin | Normal (stock IN to distributor) | Office based order entry |
| Return | Goods coming back from distributor | Reversed (stock OUT from distributor) | Damaged goods, excess stock, expiry |
| Booked Unvisited | Order booked without physical visit | Normal (stock IN to distributor) | Phone orders, remote booking |

</div>

### Return Orders: The Reverse Flow

<div style="background-color: #fef2f2; border-left: 4px solid #b91c1c; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #b91c1c;">Important:</strong> <span style="color: #334155;">Return orders reverse the normal stock flow. The distributor sends goods back, so their stock decreases. If they have a parent distributor, the parents stock increases (they receive the returns).</span>
</div>

**Example:** Faisalabad Traders returns 50 cartons of damaged biscuits to Punjab Distribution Network.

1. Return order created for 50 cartons
2. Upon completion:
   - Faisalabad Traders stock DECREASES by 50 cartons
   - Punjab Distribution Network stock INCREASES by 50 cartons
3. Ledger shows a credit instead of a debit

---

## The Automatic Order Creation Explained

This is the most complex feature in the primary sales module. Lets break it down simply.

### When Does It Happen?

Automatic order creation triggers when ALL of these conditions are true:

1. An order for a **Sub Distributor** is completed
2. The Sub Distributors parent is a **Sole Handler** (not just any parent)
3. The Company fulfilled the order directly (not the Sole Handler)
4. No automatic order has been created yet for this original order

### Why Does It Happen?

<div style="background-color: #eff6ff; border-left: 4px solid #1e40af; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #1e40af;">Business Logic:</strong> <span style="color: #334155;">The Sole Handler is responsible for their Sub Distributors region. Even when the Company delivers directly, the Sole Handler needs to account for this as a sale they "made" to their Sub Distributor. Otherwise, their sales reports and stock records would be incorrect.</span>
</div>

### What Gets Created?

The system creates a new order that mirrors the original:

| Original Order (Sub Distributor) | Auto Created Order (Sole Handler) |
|:---------------------------------|:----------------------------------|
| Distributor: Sub Distributor | Distributor: Sole Handler |
| Parent: Sole Handler | Parent: Sole Handlers parent (if any) |
| Products: 200 cartons of Zeera Biscuits | Products: Same 200 cartons |
| Status: Completed | Status: Completed |
| Linked via: child_order_id | Linked via: parent_order_id |

### The Link Between Orders

The two orders are connected:
- The original order stores the ID of the auto created order in "child_order_id"
- The auto created order stores the ID of the original in "parent_order_id"

This linkage allows the system to trace the full picture of any transaction.

---

## Stock Movement: Where Do the Goods Go?

Understanding stock movement is crucial for troubleshooting discrepancies.

### Regular Order Stock Flow

<div style="background-color: #ecfdf5; border: 1px solid #6ee7b7; padding: 16px; margin: 16px 0; border-radius: 8px; overflow-x: auto; font-family: monospace;">

```
SCENARIO: Company fulfills to Sub Distributor (parent is Sole Handler)

Before Completion:
├── Sole Handler Stock: 1000 cartons
└── Sub Distributor Stock: 200 cartons

Order: 100 cartons to Sub Distributor

After Completion:
├── Sole Handler Stock: 900 cartons (-100, stock OUT)
└── Sub Distributor Stock: 300 cartons (+100, stock IN)

Net effect: Stock moved from Sole Handler to Sub Distributor
```

</div>

### Return Order Stock Flow

<div style="background-color: #fef2f2; border: 1px solid #fca5a5; padding: 16px; margin: 16px 0; border-radius: 8px; overflow-x: auto; font-family: monospace;">

```
SCENARIO: Sub Distributor returns goods to Sole Handler

Before Completion:
├── Sole Handler Stock: 900 cartons
└── Sub Distributor Stock: 300 cartons

Return: 50 cartons from Sub Distributor

After Completion:
├── Sole Handler Stock: 950 cartons (+50, stock IN, receives return)
└── Sub Distributor Stock: 250 cartons (-50, stock OUT, sends return)

Net effect: Stock moved from Sub Distributor back to Sole Handler
```

</div>

---

## Key Relationships

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin: 16px 0;">

| Entity A | Connects To | Why This Matters |
|:---------|:------------|:-----------------|
| Order | Distributor | Every order belongs to exactly one receiving distributor |
| Order | Parent Distributor | If present, affects stock of the parent when order completes |
| Order | Order Contents | Each order has multiple line items (products and quantities) |
| Order | Invoice | Completed orders generate exactly one invoice |
| Order | Child Order | Original orders may spawn automatic child orders for Sole Handlers |
| Distributor | Distributor Type | The type (Sole, Sole Handler, Sub, Other) determines order behavior |
| Distributor | Parent Distributor | Sub Distributors point to their Sole Handler parent |
| Stock Transaction | Order Content | Every stock movement traces back to a specific line item |

</div>

---

## What This Module Does NOT Do

<div style="background-color: #fef2f2; border-left: 4px solid #b91c1c; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #b91c1c;">Out of Scope:</strong> <span style="color: #334155;">Do not expect this module to handle the following. These belong to other modules.</span>
</div>

| Not Handled Here | Where It Belongs |
|:-----------------|:-----------------|
| Distributor creation and setup | Distributor Management module |
| Product catalog and pricing | Product Management module |
| Secondary sales (distributor to retailer) | Secondary Sales module |
| Payment collection and reconciliation | Finance / Payments module |
| Delivery routing and logistics | Logistics module |
| Sales targets and achievements | Sales Performance module |
| Distributor credit limits | Credit Management / Finance module |
| Retailer orders | Secondary Sales / Retail module |

---

## Key Business Rules (Simplified)

<div style="background-color: #ecfdf5; border-left: 4px solid #047857; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #047857;">Business Rules:</strong> <span style="color: #334155;">These rules govern how orders behave in the system.</span>
</div>

### Order Creation Rules

- Every order must have a valid distributor
- Orders can only contain products that exist in the product catalog
- Order quantities must be positive numbers
- Backend orders can be created by authorized company employees
- Distributor app orders may require approval before processing

### Order Processing Rules

- Orders must be processed in sequence: Pending → Processed → Executed → Completed
- Quantities can be adjusted until the order is executed
- Once executed, the order is locked for delivery
- Only authorized personnel can cancel orders

### Completion Rules

- Completion triggers invoice generation automatically
- Completion updates stock for all affected distributors
- If parent is Sole Handler and Company fulfilled, automatic child order is created
- Completed orders cannot be modified (create a return order instead)

### Stock Rules

- Regular orders: receiving distributor gets stock IN, sending distributor gets stock OUT
- Return orders: the flow is reversed
- Stock can never go negative (system should validate before completion)
- Every stock movement is logged for audit purposes

### Automatic Order Rules

- Only triggers for Sub Distributors with Sole Handler parents
- Only triggers when Company fulfills directly
- Only creates one child order per original order
- Child order mirrors the original order exactly

---

## Common Scenarios and Expected Behavior

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin: 16px 0;">

| Scenario | What Should Happen |
|:---------|:-------------------|
| New order for Sole Distributor | Simple flow: order created, processed, executed, completed. Stock increases for distributor. |
| New order for Sub Distributor (Sole Handler fulfills) | Sole Handler creates order from app. Upon completion, Sub Distributor stock up, Sole Handler stock down. |
| New order for Sub Distributor (Company fulfills) | Company creates order. Upon completion, Sub Distributor stock up, Sole Handler stock down, AND auto order created for Sole Handler. |
| Return from any distributor | Return order created. Upon completion, returning distributors stock down, receiving partys stock up. Ledger shows credit. |
| Order cancelled before completion | No stock impact. Order marked cancelled. Can be recreated if needed. |
| Order cancelled after execution | Rare case. May need manual stock adjustment. Should escalate to supervisor. |

</div>

---

## Summary

The Primary Sales Order Cycle is how products flow from Company to Distributors. The key things to remember are:

1. **Distributor types matter**: Sole Handlers have Sub Distributors, others dont
2. **Fulfillment determines delivery**: Either Company delivers or Sole Handler delivers
3. **Completion is the trigger**: All the magic (invoices, stock, auto orders) happens at completion
4. **Automatic orders keep books balanced**: When Company bypasses the Sole Handler to deliver directly, the system creates a matching order
5. **Returns reverse the flow**: Stock goes back up the chain instead of down

When in doubt, trace the order lifecycle and check which distributor types are involved. That will tell you what to expect.

---

<div style="text-align: center; color: #64748b; font-size: 11px; margin-top: 40px; padding-top: 20px; border-top: 1px solid #e2e8f0;">
<strong style="color: #001e35;">Allomate Solutions</strong> | Primary Sales Order Cycle | Business Overview<br>
<span style="color: #94a3b8;">Last Updated: January 2025</span>
</div>
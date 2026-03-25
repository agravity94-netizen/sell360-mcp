# Distributor Portal: Business Overview

<div style="background-color: #eff6ff; border-left: 4px solid #1e40af; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #001e35;">Document Type:</strong> Business Overview | <strong style="color: #001e35;">Module:</strong> Distributor Portal | <strong style="color: #001e35;">Audience:</strong> Everyone
</div>

<div style="background-color: #fffbeb; border-left: 4px solid #b45309; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #b45309;">Prerequisites:</strong> <span style="color: #334155;">Read the Glossary in Start Here document first.</span>
</div>

---

## What is the Distributor Portal?

The Distributor Portal is a web application that serves as the operational control center for distributors in the SELL360 ecosystem. It is where distributors receive orders from the field, process them, manage inventory, dispatch goods through salesmen, track deliveries, handle payments and credits, and view business reports.

Think of it as the nerve center of a distribution business. Every order placed by an Order Booker in the field eventually flows into this portal. The distributor then decides which salesman will deliver which orders, ensures they have enough stock, loads the vehicle, and tracks until the goods reach retailers and money comes back.

This module exists because distribution businesses need to coordinate multiple moving parts: field staff taking orders, warehouse staff preparing goods, salesmen delivering, and accountants tracking money. Without a central system, this coordination happens through phone calls, WhatsApp messages, and paper registers, leading to errors, delays, and losses.

---

## Real World Example

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin: 16px 0;">

**Imagine Lahore Biscuits Pvt Ltd**, a biscuit manufacturer based in Lahore.

They cannot sell directly to the thousands of kiryana stores across Punjab. Instead, they appoint **distributors** in different cities. One such distributor is **Malik Traders** in Faisalabad.

**Malik Traders** has:
- A warehouse where they keep biscuit inventory
- 5 Order Bookers who visit shops daily to take orders
- 3 Salesmen with delivery vehicles
- An accountant who tracks payments

**Here is how a typical day works:**

**Morning (8 AM):** Order Bookers leave the warehouse with their mobile phones. They visit their assigned routes, meet shopkeepers, show them the product catalogue, and book orders. Each order is sent to the Distributor Portal in real time.

**Mid Day (12 PM):** The distributor admin, Mr. Malik, opens the portal and sees 45 orders from his 5 Order Bookers. He reviews them, groups them by area, and assigns them to his 3 salesmen. Ali will deliver to the eastern area (18 orders), Bilal to the western area (15 orders), and Kashif to the city center (12 orders).

**Afternoon (2 PM):** The warehouse staff prepares three load sheets. Each salesman gets a list of exactly which products and quantities to load. They verify the stock, load their vehicles, and the system marks these orders as "Dispatched."

**Evening (6 PM):** Salesmen return after completing deliveries. Some retailers paid cash, some took goods on credit, some orders were partially delivered because the shop was closed or had no money. The salesmen submit their Daily Sale Report (DSR) through the portal.

**Night (8 PM):** Mr. Malik reviews the DSR. He sees that total sales were Rs. 2,50,000, cash collected was Rs. 2,10,000, credit given was Rs. 40,000, and there were returns worth Rs. 5,000. He reconciles the cash, updates retailer balances, and closes the day.

**This entire workflow, from order to cash, happens through the Distributor Portal.**

</div>

---

## The Order to Cash Workflow

This is the heart of the Distributor Portal. Every distributor follows this cycle daily.

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; padding: 16px; margin: 16px 0; border-radius: 8px; overflow-x: auto; font-family: monospace;">

```
ORDER BOOKING                    PROCESSING                      DISPATCH
     │                               │                               │
     ▼                               ▼                               ▼
┌─────────────┐              ┌─────────────┐              ┌─────────────┐
│ Order       │              │ Assign      │              │ Create      │
│ Booker      │─────────────▶│ Salesman    │─────────────▶│ Load Sheet  │
│ Takes Order │              │ to Orders   │              │ & Dispatch  │
└─────────────┘              └─────────────┘              └─────────────┘
     │                               │                               │
     │ Status: PENDING               │ Status: PROCESSED             │ Status: DISPATCHED
     │                               │                               │
     ▼                               ▼                               ▼

EXECUTION                       COMPLETION                      REPORTING
     │                               │                               │
     ▼                               ▼                               ▼
┌─────────────┐              ┌─────────────┐              ┌─────────────┐
│ Salesman    │              │ Record      │              │ Generate    │
│ Delivers    │─────────────▶│ Payment &   │─────────────▶│ Daily Sale  │
│ Goods       │              │ Returns     │              │ Report      │
└─────────────┘              └─────────────┘              └─────────────┘
     │                               │                               │
     │ Partial/Full Delivery         │ Status: COMPLETED             │ Day Closed
     │                               │ or CREDIT SALE                │
     ▼                               ▼                               ▼
```

</div>

### Stage 1: Order Booking

Orders enter the system through three channels:

1. **Field Orders** - Order Bookers visit retailers and book orders through the mobile app. These orders appear in the portal with status "Pending."

2. **Counter Sales** - A retailer walks into the distributor warehouse to buy directly. The distributor creates the order in the portal. This is immediately "Completed" since goods and money exchange happens on the spot.

3. **Spot Sales** - During delivery, a salesman sells to a retailer who had not placed an order. Created during execution phase.

### Stage 2: Processing

The distributor reviews pending orders and assigns them to salesmen. This involves:

- Grouping orders by date and Order Booker
- Deciding which salesman will handle which orders
- The system creates an "Assignment" linking orders to a salesman
- Order status changes from "Pending" to "Processed"

### Stage 3: Dispatch

Once orders are processed, the distributor creates a load sheet:

- System shows which products are needed for the assignment
- Warehouse staff picks and loads the goods
- Stock is allocated from available inventory
- Extra stock can be added for spot sales
- Load sheet is finalized and salesman departs
- Orders are marked as "Dispatched"

### Stage 4: Execution

The salesman delivers goods to retailers:

- For each order, the salesman records how much was actually delivered
- Some orders may be partially delivered (shop closed, no money, etc.)
- Some orders may be cancelled at the door
- Payment is collected (cash or credit)
- Spot sales can be created for retailers not on the original list

### Stage 5: Completion

When the salesman returns:

- All execution data is saved (delivered quantities, returns, payments)
- Order status updates to "Completed" or "Credit Sale"
- Retailer balances are updated
- Inventory is adjusted for delivered goods
- Returns are processed back to stock

### Stage 6: Reporting

The Daily Sale Report (DSR) summarizes the day:

- Total sales value
- Cash collected
- Credit given
- Previous credit recovered
- Expenses (fuel, food, etc.)
- Net cash to be deposited

---

## Who Uses the Distributor Portal?

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; padding: 16px; margin: 16px 0; border-radius: 8px; overflow-x: auto; font-family: monospace;">

```
DISTRIBUTOR PORTAL USERS
│
├── Distributor Admin (Owner/Manager)
│   └── Full access to all features
│       • View and process orders
│       • Manage salesmen
│       • View all reports
│       • Manage finances
│
├── Warehouse Staff
│   └── Limited access
│       • View dispatch lists
│       • Manage stock allocation
│       • Create load sheets
│
├── Accountant
│   └── Finance focused access
│       • View credit reports
│       • Process recoveries
│       • Manage ledgers
│       • Generate PDFs
│
└── Salesman (Indirect User)
    └── Does not log into portal
        • Receives load sheet
        • Submits DSR data
        • Data entered by admin
```

</div>

### Distributor Admin

This is typically the owner or manager of the distribution business. They have full control over the portal and can:

- See all incoming orders from Order Bookers
- Assign orders to salesmen
- Manage their salesman records
- View inventory and stock levels
- Process dispatch and execution
- See all financial reports
- Manage retailer credits and recoveries

### Warehouse Staff

In larger distributors, warehouse staff may have limited access to:

- View what needs to be dispatched today
- Prepare load sheets
- Manage stock allocation for assignments
- Record stock receipts from purchases

### Accountant

Handles the financial aspects:

- View retailer credit reports
- Process recovery entries
- Manage the distributor ledger
- Generate balance sheets and invoices as PDFs
- Create debit and credit notes

### Salesman

Salesmen typically do not log into the portal themselves. Their work is recorded by the admin after they return. However, they are central to the workflow:

- They receive printed or digital load sheets
- They deliver goods and collect payments
- Their DSR data is entered into the portal

---

## Types of Sales in the Portal

The Distributor Portal handles different types of sales, each with its own workflow.

### Regular Sales (Booked Orders)

The standard flow where an Order Booker takes an order from a retailer, it gets processed, dispatched, and delivered.

**Characteristics:**
- Order exists before dispatch
- Goes through full Processing → Dispatch → Execution cycle
- Can be partially delivered
- Can be converted to credit sale

### Counter Sales

When a retailer comes directly to the distributor warehouse to buy goods.

**Characteristics:**
- No Order Booker involved
- Created directly in the portal
- Payment happens immediately
- Marked as "Completed" right away
- Stock deducted immediately

### Spot Sales

When a salesman during delivery sells to a retailer who did not have a pending order.

**Characteristics:**
- Created during execution phase
- Uses stock loaded as "extra issue"
- Payment usually collected immediately
- Added to the same assignment

### Credit Sales

Any sale where payment is not collected immediately.

**Characteristics:**
- Goods delivered but money to be received later
- Creates a receivable balance on retailer
- Appears in credit reports
- Recovered in future visits

---

## How Orders Flow Through Statuses

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; padding: 16px; margin: 16px 0; border-radius: 8px; overflow-x: auto; font-family: monospace;">

```
                                    ┌─────────────┐
                                    │  CANCELLED  │
                                    │   (Code 4)  │
                                    └─────────────┘
                                          ▲
                                          │ Can cancel at
                                          │ Pending or Processed
                                          │
┌─────────────┐    Assign    ┌─────────────┐    Dispatch    ┌─────────────┐
│   PENDING   │─────────────▶│  PROCESSED  │───────────────▶│ DISPATCHED  │
│   (Code 1)  │   Salesman   │   (Code 2)  │   Create Load  │             │
└─────────────┘              └─────────────┘                └─────────────┘
      │                                                            │
      │ Counter Sale                                               │ Execute
      │ (Direct Complete)                                          │
      ▼                                                            ▼
┌─────────────┐◀──────────────────────────────────────────┬─────────────┐
│  COMPLETED  │            Full Payment                    │ CREDIT SALE │
│   (Code 3)  │◀───────────────────────────────────────────│   (Code 5)  │
└─────────────┘            Recovery                        └─────────────┘
```

</div>

### Pending (Status Code 1)

- Order just created by Order Booker
- Waiting for distributor to process
- Can be edited or cancelled
- Can be put "On Hold" if there is an issue

### Processed (Status Code 2)

- Salesman has been assigned
- Assignment ID generated
- Stock allocation created
- Ready for dispatch
- Can still be cancelled

### Dispatched (No separate code, still 2)

- Load sheet created
- Goods physically loaded
- Salesman has departed
- Cannot be cancelled now

### Completed (Status Code 3)

- Goods delivered
- Payment received (full or partial with recovery)
- Inventory deducted
- Transaction closed

### Credit Sale (Status Code 5)

- Goods delivered
- Payment not received or partially received
- Balance added to retailer account
- Will be recovered in future

### Cancelled (Status Code 4)

- Order cancelled before delivery
- Can happen at Pending or Processed stage
- No goods delivered
- No financial impact

---

## Understanding Assignments and Load Sheets

### What is an Assignment?

When the distributor assigns a salesman to deliver orders, the system creates an "Assignment." Think of it as a batch or group of orders that will be delivered together.

**Assignment ID Format:** AS + Distributor ID + Employee ID + Salesman ID + Date + Random Number

Example: `AS1101120240115001`

An assignment links together:
- Multiple orders (from one or more Order Bookers)
- A specific salesman
- A specific date
- Stock allocation for all products in those orders

### What is a Load Sheet?

The load sheet is the document that tells the salesman exactly what to carry. It lists:

- All products needed for the assignment
- Quantity of each product
- Extra stock for spot sales (optional)
- Total weight and value

The load sheet is created from an assignment and gets a Load ID.

### What is Stock Allocation?

When orders are assigned, the system calculates how much of each product is needed. This is "allocated" from available stock.

- **Booked Quantity:** What the orders require
- **Extra Issue:** Additional stock for spot sales
- **Allocated Quantity:** Final amount to load

Stock allocation ensures you do not dispatch more than what you have in the warehouse.

---

## Inventory and Stock Management

The Distributor Portal tracks inventory at the distributor warehouse level.

### Stock Sources

1. **Opening Stock** - Initial inventory entered when starting to use the system
2. **Purchases** - Stock bought from the company or suppliers
3. **Returns** - Goods returned by retailers that come back to stock

### Stock Deductions

1. **Sales** - Goods sold to retailers
2. **Damages** - Products damaged in warehouse
3. **Expiry** - Products past their expiry date

### Stock Views

The portal shows:

- **Available Stock** - What can be sold right now
- **Allocated Stock** - Reserved for dispatches not yet completed
- **Damage Stock** - Products marked as damaged
- **Stock Value** - Total worth of inventory

---

## Trade Schemes and Discounts

Distributors can apply promotional offers and discounts from the company.

### Trade Schemes

These are promotional offers like "Buy 12 Get 1 Free" or "Buy 2 Cartons Get Rs. 500 Off."

Schemes have:
- **Eligible Products** - Which items qualify
- **Minimum Quantity** - How much you need to buy
- **Benefit** - Free products, discount amount, or gift
- **Territory Assignment** - Which areas the scheme applies to
- **Channel Assignment** - Which retailer types qualify
- **Date Range** - When the scheme is valid

### Slab Discounts

These are volume based discounts where the discount percentage increases with order value.

Example:
- Order Rs. 10,000 to 25,000 → 3% discount
- Order Rs. 25,001 to 50,000 → 5% discount
- Order above Rs. 50,000 → 7% discount

Slabs can be based on:
- Total order value
- Quantity of specific products
- Specific brands or categories

### Segment Discounts

Each retailer segment (General Trade, Modern Trade, etc.) may have a base discount percentage that applies to all their orders.

### Tax Calculations

The system applies taxes based on:
- Product tax class (some products taxable, some exempt)
- Province (different GST rates)
- Retailer filer status (filers pay less tax than non-filers)

---

## Credit and Recovery Management

A significant portion of FMCG distribution happens on credit. The portal manages this carefully.

### How Credit Works

1. Salesman delivers goods to a retailer
2. Retailer does not pay (or pays partially)
3. The unpaid amount becomes the retailer balance
4. This appears in Credit Reports
5. On future visits, the salesman tries to recover this amount

### Credit Tracking

For each retailer, the system tracks:
- **Opening Balance** - What they owed when starting
- **Invoice Amount** - Value of goods delivered
- **Paid Amount** - What they have paid
- **Pending Amount** - What they still owe
- **Aging** - How many days the amount is pending

### Recovery Process

During execution, the salesman can collect recovery for old invoices:
- Select which invoices to recover
- Enter amount collected
- Optionally give discount on old balance
- Update retailer balance

### Credit Reports

The portal shows:
- All retailers with pending balances
- Invoice wise breakdown
- Aging analysis (how old each pending amount is)
- Order Booker and Route information
- Total credit exposure

---

## Primary Sales (Company to Distributor)

For Sole Distributors who supply to Sub Distributors, there is a separate set of features.

### What are Primary Sales?

When a Sole Distributor sells to a Sub Distributor, this is called a Primary Sale. It is different from Secondary Sales (Distributor to Retailer).

### Primary Sale Workflow

1. Sub Distributor places order
2. Sole Distributor reviews and processes
3. Goods dispatched to Sub Distributor
4. Payment collected or credit given
5. Sub Distributor balance updated

### Sub Distributor Management

The portal allows Sole Distributors to:
- View their Sub Distributors
- See Sub Distributor details and balances
- Create primary sale orders
- Track pending amounts
- Manage opening balances

---

## Reports Available

The Distributor Portal provides various reports for business analysis.

### Home Dashboard

Shows daily and monthly summaries:
- Net Sale
- Pending Orders
- Spot Sales
- Counter Sales
- Top selling products

### Retailer Reports

- Retailer listing with balances
- Visit history for each retailer
- Order history for each retailer
- Credit aging analysis

### Daily Sale Report (DSR)

For each salesman and date:
- Orders delivered
- Total sale value
- Cash collected
- Credit given
- Old credit recovered
- Expenses
- Net cash

### Stock Reports

- Current stock with values
- Product wise stock history
- Stock movement details

### PDF Generation

The portal can generate PDFs for:
- Retailer balance sheets / ledgers
- Stock reports
- Invoices

---

## What This Module Does NOT Do

<div style="background-color: #fef2f2; border-left: 4px solid #b91c1c; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #b91c1c;">Important Boundaries:</strong>
</div>

1. **Does NOT create retailers** - Retailers are created by Order Bookers through the mobile app or by admin through a different module. The Distributor Portal only views and interacts with existing retailers.

2. **Does NOT manage Order Bookers** - Order Bookers (employees) are managed through the Employee Management module. The portal only sees employees assigned to this distributor.

3. **Does NOT create routes** - Routes are defined in the Route Management module. The portal only uses routes for filtering and reporting.

4. **Does NOT set prices** - Product prices come from the Catalogue assigned to the distributor. The portal cannot change trade prices or retail prices.

5. **Does NOT create trade schemes** - Schemes are created at the company level through a different module. The portal only applies available schemes to orders.

6. **Does NOT manage company inventory** - The portal manages the distributor warehouse inventory only. Company level inventory is a separate system.

7. **Does NOT handle primary purchases from company** - When the distributor buys from the company, that is tracked in a different system. The portal only records what the distributor receives.

---

## Key Business Rules

<div style="background-color: #ecfdf5; border-left: 4px solid #047857; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #047857;">Rules that govern how the Distributor Portal operates:</strong>
</div>

### Order Rules

- Only pending orders can be cancelled
- Once dispatched, an order cannot be cancelled (only returned)
- Counter sales bypass the processing stage entirely
- Hold orders are excluded from processing until released

### Assignment Rules

- Orders must be assigned to a salesman before dispatch
- One assignment groups orders by date and salesman
- Assignment ID is unique and auto generated
- Stock allocation happens at assignment time

### Dispatch Rules

- Cannot dispatch more than available stock
- Extra issue quantity must not exceed a reasonable limit
- Load sheet must be created before marking as dispatched
- Dispatch can be reverted if salesman has not left

### Execution Rules

- Executed quantity cannot exceed dispatched quantity
- Partial execution is allowed (deliver less than dispatched)
- Returns must be recorded for any undelivered quantity
- Payment can be full, partial, or zero (credit sale)

### Financial Rules

- Retailer balance updates only after execution completion
- Recovery can only be applied to completed credit invoices
- Opening balance can only be set once per retailer
- DSR must balance: Sale = Cash + Credit + Returns

### Stock Rules

- Stock cannot go negative
- Allocated stock is reserved until execution completes
- Returns add back to sellable stock
- Damaged stock is tracked separately

---

## Common Scenarios

### Scenario 1: Normal Day Operations

1. Morning: Admin logs in, sees 50 pending orders
2. Groups orders by area, assigns 3 salesmen
3. Warehouse prepares 3 load sheets
4. Salesmen depart with goods
5. Evening: Salesmen return, admin enters DSR
6. Cash reconciled, day closed

### Scenario 2: Partial Delivery

1. Order for 10 cartons dispatched
2. Retailer only has money for 6 cartons
3. Salesman delivers 6, returns 4
4. Retailer pays for 6
5. Remaining 4 cartons return to stock

### Scenario 3: Credit Recovery

1. Retailer has Rs. 50,000 pending from last month
2. Today delivering new order of Rs. 20,000
3. Retailer pays Rs. 30,000 total
4. Rs. 20,000 applied to new order
5. Rs. 10,000 recovered against old balance
6. New pending: Rs. 50,000 - 10,000 + 0 = Rs. 40,000

### Scenario 4: Spot Sale

1. Salesman visits retailer to deliver order
2. Neighboring shop owner asks to buy
3. Salesman has extra stock loaded
4. Creates spot sale in the system
5. Collects payment immediately

---

## Integration with Other Modules

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; padding: 16px; margin: 16px 0; border-radius: 8px; overflow-x: auto; font-family: monospace;">

```
                              ┌─────────────────┐
                              │ EMPLOYEE        │
                              │ MANAGEMENT      │
                              │ (Order Bookers) │
                              └────────┬────────┘
                                       │ Employees assigned
                                       │ to distributor
                                       ▼
┌─────────────────┐           ┌─────────────────┐           ┌─────────────────┐
│ PRODUCT &       │           │                 │           │ RETAILER        │
│ CATALOGUE       │──────────▶│  DISTRIBUTOR    │◀──────────│ MANAGEMENT      │
│ MANAGEMENT      │ Products  │  PORTAL         │ Retailers │                 │
└─────────────────┘ & Prices  │                 │ on routes └─────────────────┘
                              │                 │
┌─────────────────┐           │                 │           ┌─────────────────┐
│ TRADE SCHEMES   │──────────▶│                 │◀──────────│ ROUTE           │
│ & DISCOUNTS     │ Schemes   │                 │ Routes    │ MANAGEMENT      │
└─────────────────┘ & Slabs   └────────┬────────┘           └─────────────────┘
                                       │
                                       │ Orders flow to
                                       ▼
                              ┌─────────────────┐
                              │ MOBILE APP      │
                              │ (Order Booking) │
                              └─────────────────┘
```

</div>

### From Employee Management
- List of Order Bookers assigned to this distributor
- Employee details and designations
- Territory and route assignments

### From Product & Catalogue Management
- Products available for this distributor
- Trade price, retail price, cost price
- Product images and descriptions
- Tax classifications

### From Retailer Management
- Retailers on routes assigned to this distributor
- Retailer details, segments, channels
- Retailer locations and balances

### From Route Management
- Routes and their retailers
- Route to employee assignments
- Territory hierarchy

### From Trade Schemes & Discounts
- Active promotional schemes
- Slab discount configurations
- Segment and channel based discounts

### To Mobile App
- Order status updates
- Scheme and discount information
- Stock availability

---

<div style="text-align: center; color: #64748b; font-size: 11px; margin-top: 40px; padding-top: 20px; border-top: 1px solid #e2e8f0;">
<strong style="color: #001e35;">Allomate Solutions</strong> | Distributor Portal | Business Overview<br>
<span style="color: #94a3b8;">Last Updated: January 2025</span>
</div>
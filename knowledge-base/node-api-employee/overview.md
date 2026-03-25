# Start Here: Employee and Workforce Management

<div style="background-color: #eff6ff; border-left: 4px solid #1e40af; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #1e40af;">Document Type:</strong> Landing Page and Glossary | <strong style="color: #1e40af;">Module:</strong> Employee and Workforce Management | <strong style="color: #1e40af;">Audience:</strong> Everyone
</div>

---

## Module Overview

The **Employee and Workforce Management** module is the foundational layer of the SELL360 platform. It controls everything about field personnel, from the moment they log in on their mobile device to the moment they complete their daily data sync with the server.

This module exists because FMCG companies need to track, authenticate, and manage hundreds (or thousands) of field staff spread across Pakistan. It handles who can log in, what device they can use, whether they showed up on time, and how productive they were during the day.

The people who interact with this module include field sales staff (Order Bookers, Merchandisers), their managers (TSMs, ASMs, RSMs), distributors who host these employees, IT administrators who manage device approvals, and support staff who troubleshoot login and attendance issues.

---

## Glossary

### Business Terms

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin: 16px 0;">

| Term | Full Form | Simple Meaning |
|:-----|:----------|:---------------|
| FMCG | Fast Moving Consumer Goods | Products that sell quickly and at low cost, like biscuits, soaps, drinks. Think Peek Freans, Surf Excel, Pepsi. |
| OB | Order Booker | A field employee who visits retail shops on a daily route and collects orders from shopkeepers. |
| KAM | Key Account Manager | A senior salesperson who manages high value retail accounts like large supermarkets or chain stores. |
| BA | Brand Ambassador | A field employee focused on brand promotion and visibility rather than direct selling. |
| RSM | Regional Sales Manager | Senior manager overseeing all sales activity across an entire region (for example, all of Punjab). |
| ASM | Area Sales Manager | Mid level manager responsible for a specific area within a region (for example, Lahore Division). |
| TSM | Territory Sales Manager | Front line manager who directly supervises Order Bookers and field staff in a small territory. |
| AMS | Attendance Management System | The system that tracks employee check ins, check outs, late arrivals, and shift durations. |
| GPS Fencing | Global Positioning System Fencing | Using the phones GPS to verify that an employee is physically at or near their assigned distributor location when marking attendance. |
| FCM | Firebase Cloud Messaging | A service by Google that sends push notifications to mobile devices. Used to send alerts to field staff. |
| DRR | Daily Run Rate | Average daily sales calculated from the beginning of the month to today. Shows the current pace of sales. |
| RRR | Required Run Rate | The daily sales amount needed from today until month end to meet the target. Shows what pace is needed. |
| MTD | Month to Date | Total accumulated sales from the first day of the current month until today. |
| SKU | Stock Keeping Unit | A unique code for each specific product variant. For example, a 200g pack of Peek Freans Sooper is one SKU, and a 400g pack is a different SKU. |
| Coverage | Coverage | The percentage of scheduled shops that actually bought a specific product category. If 80 out of 100 shops bought biscuits, coverage is 80%. |
| CNIC | Computerized National Identity Card | The national ID card issued by NADRA in Pakistan. Used as a unique identifier for employees. |
| Distributor | Distributor | A business partner who stocks products from the company and distributes them to retailers in their assigned area. |
| Reportees | Reportees | All employees who report (directly or indirectly) to a specific manager. A TSM's reportees include all their Order Bookers. |
| Device Locking | Device Locking | A security feature that ties an employees account to one specific mobile phone. They cannot log in from another device unless an admin approves it. |
| Grace Period | Grace Period | Extra minutes allowed after the official start or end time before the system marks an employee as late or early. |
| AppInit | Application Initialization | The process that loads the mobile dashboard with todays performance metrics when the app starts. |
| Splash Screen | Splash Screen | The first screen shown when opening the app, displaying quick summary stats like visits, orders, and productivity for the day. |
| Shift Overview | Shift Overview | A detailed performance dashboard showing monthly targets, run rates, projected achievement, and product level sales breakdowns. |
| Sync | Data Synchronization | The process of sending data collected on the mobile device (orders, visits, photos) to the central server. |

</div>

### Technical Terms

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin: 16px 0;">

| Term | Meaning |
|:-----|:--------|
| Session Token | A long random string (100 characters) generated at login that acts as a temporary password for all subsequent requests. Like a visitor badge that expires when you log out. |
| bcrypt | A security algorithm used to hash (scramble) passwords so they are never stored in plain text. Even if someone steals the database, they cannot read the actual passwords. |
| Salt Round | A setting that controls how many times bcrypt scrambles the password. Higher rounds mean more security but slower processing. SELL360 uses 10 rounds. |
| Middleware | Code that runs before every request reaches its destination. Think of it as a security checkpoint that verifies your identity before letting you through. |
| FK (Foreign Key) | A field in one table that references a record in another table. It creates a link between related data, like how an employees distributor_id points to a specific distributor. |
| API Endpoint | A specific URL that the mobile app calls to perform an action. For example, POST /Login is the endpoint for logging in. |
| Parameterized Query | A safe way to include user input in database queries that prevents SQL injection attacks. Uses placeholders (?) instead of directly inserting text. |
| SQL Injection | A security attack where someone types malicious database commands into a login field to trick the system into giving unauthorized access. |
| Soft Delete | Instead of permanently removing a record, the system marks it as inactive or deleted. The data stays in the database but is hidden from normal operations. |
| Cascade | When a change to one record automatically triggers changes in related records. For example, deactivating a manager might affect all their reportees. |
| Denormalized | Storing the same data in multiple places for faster reading, even though it means updating multiple places when data changes. |
| Flag | A simple yes/no or numeric field that controls behavior. For example, device_is_locked = 1 means the device lock feature is enabled for that employee. |
| Transaction | A way to group multiple database operations so they either all succeed or all fail together. Prevents partial updates that leave data inconsistent. |
| Base64 | A method of encoding binary data (like images) as text so it can be sent over the internet. The mobile app sends profile pictures this way. |
| TIMEDIFF | A database function that calculates the time difference between two timestamps. Used to measure how long an employee was checked in. |
| Unique Constraint | A database rule that prevents duplicate values. The attendance system uses this to stop an employee from checking in twice on the same day. |

</div>

---

## Documentation Index

<div style="background-color: #eff6ff; border: 2px solid #1e40af; border-radius: 8px; padding: 20px; margin: 24px 0;">

### Documentation Set

This module is documented in four additional files. Read them in the order that matches your role.

| Document | Purpose | Primary Audience |
|:---------|:--------|:-----------------|
| Business Overview | Explains what this module does in plain language with real world examples. No code, no technical jargon. Start here if you are new. | Everyone |
| Technical Reference | Complete schema details, API endpoints with examples, validation rules, workflows, and code structure. Your day to day reference. | Developers, QA |
| QA Guide | Test scenarios organized by priority, edge cases, risk areas, and validation matrices. Everything you need to design test cases. | QA Engineers |
| Support Guide | Problem to solution troubleshooting guide with flowcharts and escalation rules. Written for non technical staff. | Support Staff |

</div>

### Reading Path by Role

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin: 16px 0;">

| Your Role | Read These (In Order) |
|:----------|:----------------------|
| New team member (any role) | Start Here → Business Overview |
| Junior Developer | Start Here → Business Overview → Technical Reference |
| Senior Developer | Start Here → Technical Reference (use as reference) |
| Junior QA Engineer | Start Here → Business Overview → Technical Reference → QA Guide |
| Senior QA Engineer | Start Here → QA Guide (refer to Technical Reference as needed) |
| Support Staff | Start Here → Business Overview → Support Guide |
| Product/Business Stakeholder | Start Here → Business Overview |

</div>

---

## Key Concepts at a Glance

<div style="background-color: #eff6ff; border: 2px solid #1e40af; border-radius: 8px; padding: 20px; margin: 24px 0;">

### What This Module Covers

| Area | What It Does |
|:-----|:-------------|
| Authentication | Login, logout, password management, session handling |
| Device Security | Locking employee accounts to specific mobile phones |
| Attendance | GPS validated check in and check out with policy based status assignment |
| Dashboard Analytics | Real time sales metrics, productivity ratios, target tracking on mobile |
| Profile Management | Employee photos, password changes, app version tracking |
| Data Sync | Logging and monitoring mobile to server data synchronization health |

### What This Module Does NOT Cover

| Area | Where to Find It |
|:-----|:-----------------|
| Creating or editing employee records | Employee Master Data module |
| Distributor setup and management | Distributor Management module |
| Route planning and shop assignments | Route Management module |
| Order booking and processing | Orders module |
| Product catalog and pricing | Product Management module |

</div>

---

<div style="text-align: center; color: #64748b; font-size: 11px; margin-top: 40px; padding-top: 20px; border-top: 1px solid #e2e8f0;">
<strong style="color: #001e35;">Allomate Solutions</strong> | Employee and Workforce Management | Start Here<br>
<span style="color: #94a3b8;">Last Updated: February 2026</span>
</div>
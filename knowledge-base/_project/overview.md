# SELL360 - Sales Force Automation Solution

## What is SELL360?
A unified platform connecting company policies, distributor operations, and field sales execution into one data-driven pipeline for FMCG and CPG businesses with distributor networks and field sales teams.

## Status
ACTIVE

## Tech Stack
| Layer | Technology | Purpose |
|-------|-----------|---------|
| Backend | Laravel | Core services, admin workflows, business rules, APIs |
| Web Frontend | Angular | Admin portal UI and dashboards |
| Sync Services | Node.js | Mobile sync, concurrency heavy endpoints, background operations |
| Mobile | Kotlin | Android applications for field operations |
| Database | MySQL | Transactional data for orders, retailers, products, pricing, reporting |

## The Three Apps
| App | Users | Key Capabilities |
|-----|-------|-----------------|
| Admin Portal | Company admin, sales leadership, operations | Organization setup, products and pricing, retailers and routes, users and roles, discounts and schemes, tax rules, dashboards |
| Mobile App | Order bookers, sales officers, field team | Attendance flow, data sync, route and retailer selection, order booking with catalogue, automatic discount application |
| Distribution App | Distributor owner and staff | Order receiving, order processing and invoicing, stock updates, dispatch handling, operational reporting |

## 14 Modules

| Module | Description |
|--------|-------------|
| Employee Management | Field personnel authentication, attendance, device security, dashboard analytics |
| Distributor Management | Distributor setup, hierarchy, types (Sole, Sole Handler, Sub) |
| Product Management | Products, SKUs, pricing, catalogues |
| Retailer Management | Retailer registration, classification, channels, segments |
| Geographic Structure | Regions, areas, territories, routes |
| Route & PJP Management | Daily visit schedules, planned journey plans |
| Trade Discounts | Slab discounts, volume-based pricing |
| Trade Offer | Promotional trade schemes, buy X get Y free |
| OB Monthly Sales Targets | Order booker targets, DRR, RRR tracking |
| Primary Sales Order Management | Company to distributor order cycle |
| Distributor APIs | Distributor portal APIs for secondary sales operations |
| POSM Management | Point of Sale Material tracking and deployment |
| Distributor Inventory Adjustments | Stock adjustments, reconciliation |
| Node API - Employee | Node.js employee sync services |

## How It Works
1. Company sets rules in Admin Portal (products, pricing, discounts, schemes, territories, users)
2. Field team executes using Mobile App (attendance, visits, order booking, syncing)
3. Distributor processes using Distribution App (order receiving, invoicing, dispatch)
4. Managers monitor through Reporting (coverage, order trends, productivity, territory gaps)

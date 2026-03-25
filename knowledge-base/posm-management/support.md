# Support Guide: POSM (Point of Sale Material)

<div style="background-color: #eff6ff; border-left: 4px solid #1e40af; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #001e35;">Document Type:</strong> Support Guide | <strong style="color: #001e35;">Module:</strong> POSM Management | <strong style="color: #001e35;">Audience:</strong> Support Staff
</div>

<div style="background-color: #fffbeb; border-left: 4px solid #b45309; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #b45309;">Prerequisites:</strong> <span style="color: #334155;">Read the Business Overview first to understand what POSM is and how it works in the real world.</span>
</div>

---

## Understanding User Roles

### Quick Identification

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin: 16px 0;">

| If User Says... | They Are Probably... | What They Do |
|:----------------|:---------------------|:-------------|
| "I need to create a new standee campaign" | Admin / Marketing | Creates POSM materials in system |
| "I cannot assign POSM to my region" | RSM / ASM | Manages geographic assignments |
| "The retailer is not showing in my list" | Order Booker | Deploys POSM at shops |
| "I cannot upload my visit photos" | Merchandiser | Visits shops to check POSM |
| "I need to move a standee to another shop" | TSM / Field Staff | Adjusts asset locations |
| "My bulk upload is failing" | Admin / ASM | Uploads Excel assignments |
| "The POSM report shows wrong numbers" | Manager / Admin | Reviews reports |
| "I cannot see the planogram" | Merchandiser | Needs visual display guide |

</div>

### What Each Role Does with POSM

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin: 16px 0;">

**Admin / Marketing Team**
- Creates new POSM materials (standees, banners, displays)
- Uploads images of promotional materials
- Links POSM to products for tracking
- Generates reports

**Regional Sales Manager (RSM)**
- Receives quantity allocation for their region
- May distribute to areas below them

**Area Sales Manager (ASM)**
- Assigns POSM quantities to territories
- May do bulk uploads for retailer assignments
- Reviews deployment status

**Territory Sales Manager (TSM)**
- Assigns POSM to specific retailers
- Handles transfers and removals
- Monitors field deployment

**Order Booker (OB)**
- Physically places POSM at retailer shops
- Marks assets as deployed in the app
- Reports issues with placement

**Merchandiser**
- Visits shops to check POSM condition
- Takes before and after photos
- Checks if products are in stock
- Follows planogram guidelines

</div>

---

## Identifying Issues

### Step 1: What Role is the User?

Ask the user: "What is your role in the system?" or "What are you trying to do?"

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; padding: 16px; margin: 16px 0; border-radius: 8px; overflow-x: auto; font-family: monospace;">

```
User Role?
│
├── Admin/Marketing ────► Creating or editing POSM materials
│
├── RSM/ASM/TSM ────────► Assigning POSM to regions/areas/territories/retailers
│
├── Order Booker ───────► Deploying POSM at shops
│
├── Merchandiser ───────► Visiting shops, taking photos
│
└── Manager ────────────► Viewing reports, updating images
```

</div>

### Step 2: What Are They Trying to Do?

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin: 16px 0;">

| Task Category | Common Actions |
|:--------------|:---------------|
| Creating | Add new POSM, upload image, link products |
| Assigning | Distribute to regions, assign to retailers |
| Deploying | Place at shop, mark as deployed |
| Adjusting | Transfer, remove, mark damaged |
| Visiting | Take photos, check products |
| Uploading | Bulk Excel upload |
| Reporting | View deployment status, sales impact |

</div>

### Step 3: What Error Do They See?

Ask the user to tell you the exact error message or describe what is happening versus what they expected.

---

## Common Problems and Solutions

### POSM Creation Issues

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin: 16px 0;">

| Problem | Possible Cause | Solution |
|:--------|:---------------|:---------|
| Cannot save new POSM | Title is empty | Ask user to enter a title for the material |
| Cannot save new POSM | Image not uploaded | Ask user to upload an image of the POSM material |
| Cannot save new POSM | Quantity is zero or empty | Ask user to enter how many units exist (must be 1 or more) |
| Image upload fails | File too large | Ask user to reduce image size (compress or resize) |
| Image upload fails | Wrong file type | Ask user to upload JPG, PNG, or JPEG only (not PDF) |
| Cannot reduce quantity | Already deployed more than new number | Explain: "You have already assigned 350 units, so you cannot reduce total to 300. Either remove some assignments first, or keep quantity at 350 or higher." |

</div>

### Geographic Assignment Issues

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin: 16px 0;">

| Problem | Possible Cause | Solution |
|:--------|:---------------|:---------|
| "Quantity not matched" error | Numbers do not add up | Ask user to check: "Your POSM has 500 units total. The numbers you entered for all regions/areas/territories must add up to exactly 500." |
| Cannot see my region in the list | Region not assigned to user | Check if user has access to that region in their profile |
| Assignment not saving | Dates are invalid | Ask user to check that End Date is after Start Date |
| Cannot change from Region to Territory | Already assigned at Region level | Explain: "The system will delete old assignments when you change levels. Make sure this is okay before proceeding." |

</div>

### Retailer Assignment Issues

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin: 16px 0;">

| Problem | Possible Cause | Solution |
|:--------|:---------------|:---------|
| Retailer not showing in list | Wrong deployment rule | Check if POSM has segment or channel restrictions. The retailer might not match the criteria. |
| Retailer not showing in list | Wrong distributor selected | Ask user to select the correct distributor first |
| Retailer not showing in list | Retailer is inactive | Check if the retailer has been deactivated in the system |
| "Exceeds deploy limit" error | Trying to assign more than available | Tell user: "You only have X units left to assign. You are trying to assign Y. Reduce the quantity or request more units." |
| Cannot find Order Booker | OB not assigned to this area | Check if the Order Booker is assigned to the retailer's route |

</div>

### Bulk Upload Issues

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin: 16px 0;">

| Problem | Possible Cause | Solution |
|:--------|:---------------|:---------|
| Upload fails immediately | Wrong file format | Ask user to save as .xlsx (Excel Workbook), not .xls or .csv |
| Rows marked as invalid | Shop ID does not exist | Ask user to verify shop ID from retailer master list |
| Rows marked as invalid | Distributor name wrong | Names must match exactly. Check for typos or extra spaces. |
| Rows marked as invalid | Order Booker name wrong | Must be full name (first + last) exactly as in system |
| Rows marked as invalid | Route name wrong | Route names must match exactly as shown in system |
| "Exceeds deploy limit" error | Total quantity too high | Add up all asset_qty values in file. Must be less than or equal to remaining unassigned units. |
| Some rows skipped | Empty rows in Excel | This is normal. Blank rows are ignored. |
| Upload very slow | Too many rows | Large files take longer. Wait for processing to complete. |

</div>

### Asset Adjustment Issues (Transfer/Remove/Damage)

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin: 16px 0;">

| Problem | Possible Cause | Solution |
|:--------|:---------------|:---------|
| Cannot transfer asset | Asset not deployed yet | Asset must be marked as "Deployed" before it can be transferred. Ask Order Booker to deploy first. |
| Cannot transfer asset | Asset already transferred/removed | An asset can only be transferred once from each location. Check current status. |
| Cannot remove asset | Asset not deployed | Same as above. Must be deployed first. |
| Transfer button missing | User does not have permission | Check if user's role allows asset adjustments |
| "Select target retailer" error | No target selected for transfer | User must choose which shop to transfer the asset TO |
| Cannot transfer to same shop | Target same as source | Transfer must be to a DIFFERENT retailer |

</div>

### Merchandiser Visit Issues

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin: 16px 0;">

| Problem | Possible Cause | Solution |
|:--------|:---------------|:---------|
| Cannot see POSM at retailer | POSM not assigned to this shop | Check if this retailer has any POSM assignments |
| Cannot see POSM at retailer | POSM removed or transferred | The asset may have been moved. Check assignment history. |
| Photo upload fails | Network issue | Ask user to check internet connection and retry |
| Photo upload fails | Photo too large | Ask user to reduce photo quality in camera settings |
| Visit not saving | App needs update | Ask user to update to latest app version |
| Cannot see planogram | No planogram assigned | Check if planogram exists for this POSM and covers this retailer's territory/channel |

</div>

### Report Issues

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin: 16px 0;">

| Problem | Possible Cause | Solution |
|:--------|:---------------|:---------|
| Report shows zero data | Wrong date range selected | Ask user to check the date range matches the deployment period |
| Report shows zero data | No deployments in selected area | Verify that POSM was actually assigned to the selected geography |
| Numbers seem wrong | Report still generating | For large data, reports take time. Wait and refresh. |
| Cannot export to Excel | Browser blocking download | Ask user to allow downloads or try different browser |
| Pre/Post sales not showing | Data not yet processed | Sales comparison data is generated by overnight process. Check again tomorrow. |

</div>

### Permission and Access Issues

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin: 16px 0;">

| Problem | Possible Cause | Solution |
|:--------|:---------------|:---------|
| Cannot access POSM menu | User role does not have POSM permission | Escalate to Admin to check user permissions |
| Can see but cannot edit | Read only access | User may only have view permission. Check with Admin. |
| Cannot see certain regions | Geographic restriction | User can only see areas assigned to them |
| Cannot update visit images | Not a manager | Only managers (certain designation levels) can update images after submission |

</div>

---

## Troubleshooting Flowcharts

### "I Cannot Assign POSM to a Retailer"

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; padding: 16px; margin: 16px 0; border-radius: 8px; overflow-x: auto; font-family: monospace;">

```
START: User cannot assign POSM to retailer
│
▼
Is the POSM showing in the list?
│
├── NO ──► Is POSM assigned to user's geography?
│          │
│          ├── NO ──► SOLUTION: Ask Admin to assign POSM to this region/area/territory
│          │
│          └── YES ─► Check deployment dates. Is today within Active From/Till range?
│                     │
│                     ├── NO ──► SOLUTION: POSM campaign has ended or not started
│                     │
│                     └── YES ─► ESCALATE to Tech Team
│
└── YES ─► Is the retailer showing in dropdown?
           │
           ├── NO ──► What is the deployment rule?
           │          │
           │          ├── Rule 2 (Segment) ──► Does retailer's segment match?
           │          │                        │
           │          │                        └── NO ──► SOLUTION: Retailer segment does not match criteria
           │          │
           │          ├── Rule 3 (Channel) ──► Does retailer's channel match?
           │          │                        │
           │          │                        └── NO ──► SOLUTION: Retailer channel does not match criteria
           │          │
           │          └── Rule 4 (Specific) ──► SOLUTION: This POSM requires manual/bulk assignment
           │
           └── YES ─► Is there quantity available?
                      │
                      ├── NO ──► SOLUTION: All units already assigned. Request more or remove existing.
                      │
                      └── YES ─► ESCALATE to Tech Team
```

</div>

### "My Bulk Upload is Failing"

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; padding: 16px; margin: 16px 0; border-radius: 8px; overflow-x: auto; font-family: monospace;">

```
START: Bulk upload failing
│
▼
Does upload start at all?
│
├── NO ──► Is file .xlsx format?
│          │
│          ├── NO ──► SOLUTION: Save file as Excel Workbook (.xlsx)
│          │
│          └── YES ─► Is file size reasonable (under 5MB)?
│                     │
│                     ├── NO ──► SOLUTION: Split into smaller files
│                     │
│                     └── YES ─► ESCALATE to Tech Team
│
└── YES ─► Are rows being marked invalid?
           │
           ├── YES ─► Check each invalid row:
           │          │
           │          ├── Shop ID wrong? ──► SOLUTION: Verify shop ID from master list
           │          │
           │          ├── Distributor name wrong? ──► SOLUTION: Copy exact name from system
           │          │
           │          ├── Order Booker wrong? ──► SOLUTION: Use full name (First Last)
           │          │
           │          └── Route name wrong? ──► SOLUTION: Copy exact route name from system
           │
           └── NO ──► Is total quantity exceeding limit?
                      │
                      ├── YES ─► SOLUTION: Reduce quantities. Only X units available.
                      │
                      └── NO ──► ESCALATE to Tech Team
```

</div>

### "Asset Transfer Not Working"

<div style="background-color: #fef2f2; border: 1px solid #fca5a5; padding: 16px; margin: 16px 0; border-radius: 8px; overflow-x: auto; font-family: monospace;">

```
START: Cannot transfer asset
│
▼
What is the current status of the asset?
│
├── Pending ──► SOLUTION: Asset must be deployed first. 
│               Ask OB to mark it as deployed, then transfer.
│
├── Deployed ──► Good. Is target retailer selected?
│                │
│                ├── NO ──► SOLUTION: Select the shop to transfer TO
│                │
│                └── YES ─► Is target same as source?
│                           │
│                           ├── YES ─► SOLUTION: Cannot transfer to same shop. 
│                           │          Select a different retailer.
│                           │
│                           └── NO ──► Does user have permission?
│                                      │
│                                      ├── NO ──► ESCALATE to Admin for permissions
│                                      │
│                                      └── YES ─► ESCALATE to Tech Team
│
├── Removed ──► SOLUTION: Asset already removed. Cannot transfer removed assets.
│
├── Transferred ──► SOLUTION: Asset already transferred. 
│                   Check new location if further transfer needed.
│
└── Damaged ──► SOLUTION: Asset marked damaged. Cannot transfer damaged assets.
```

</div>

### "Merchandiser Cannot See POSM"

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; padding: 16px; margin: 16px 0; border-radius: 8px; overflow-x: auto; font-family: monospace;">

```
START: Merchandiser cannot see POSM at retailer
│
▼
Is the retailer on the merchandiser's route?
│
├── NO ──► SOLUTION: Merchandiser can only see shops on their assigned route
│
└── YES ─► Is POSM assigned to this retailer?
           │
           ├── NO ──► SOLUTION: No POSM assigned here. Check with TSM/ASM.
           │
           └── YES ─► What is the asset status?
                      │
                      ├── Pending ──► SOLUTION: Asset not deployed yet. 
                      │               OB needs to deploy first.
                      │
                      ├── Deployed ──► Good. Is today within visit tracking dates?
                      │                │
                      │                ├── NO ──► SOLUTION: Visit tracking period 
                      │                │          has ended or not started.
                      │                │
                      │                └── YES ─► Is app updated to latest version?
                      │                           │
                      │                           ├── NO ──► SOLUTION: Update app
                      │                           │
                      │                           └── YES ─► ESCALATE to Tech Team
                      │
                      ├── Removed ──► SOLUTION: Asset was removed from this shop
                      │
                      └── Transferred ──► SOLUTION: Asset was moved to another shop
```

</div>

---

## Error Messages Explained

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin: 16px 0;">

| Error Message | What It Means | What to Do |
|:--------------|:--------------|:-----------|
| "Assignment qty not matched with total asset quantity" | The numbers user entered for each region/area/territory do not add up to the total POSM quantity | Ask user to recalculate. If POSM has 500 units, all assignments must total exactly 500. |
| "Quantity cannot be less than already deployed assets" | User is trying to reduce the total quantity below what is already assigned to retailers | Tell user they must remove some retailer assignments first, or keep the higher quantity |
| "Asset QTY can't be greater than Deploy Limit" | User is trying to assign more units than are available | Tell user to check how many units are left unassigned. They cannot assign more than that. |
| "Image required" | User tried to save POSM without uploading a picture | Ask user to upload an image of the promotional material |
| "Invalid file format" | User uploaded wrong file type | For images: use JPG, PNG. For bulk upload: use XLSX only. |
| "Retailer not found" | The shop ID in bulk upload does not exist | Ask user to verify shop ID from the retailer master list |
| "Distributor name does not match" | Name in Excel does not exactly match system | Ask user to copy the exact distributor name from the system |
| "Order booker not found" | Employee name in Excel does not match | Ask user to use full name (First Last) exactly as shown in system |
| "Route not found" | Route name in Excel does not match | Ask user to copy exact route name from the system |
| "Invalid status for this operation" | User trying to transfer/remove an asset that is not deployed | Explain the asset must be "Deployed" status before it can be transferred or removed |
| "Unauthorized" | User does not have permission for this action | Check user's role and permissions. May need Admin to grant access. |
| "Target retailer required" | User trying to transfer without selecting destination | Ask user to select which shop the asset should be transferred TO |

</div>

---

## When to Escalate

<div style="background-color: #fef2f2; border-left: 4px solid #b91c1c; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #b91c1c;">Escalate to Tech Team When:</strong>
</div>

- User followed all troubleshooting steps but issue persists
- Error message is technical or unclear (database errors, server errors)
- System is very slow or unresponsive for multiple users
- Data appears corrupted (wrong numbers, missing records)
- User reports seeing other users' data
- Bulk upload processed but created wrong data
- Reports show impossible values (negative numbers, percentages over 100%)
- Images uploaded but not displaying
- Same asset ID showing at multiple retailers simultaneously
- Any security concern (unauthorized access, data breach suspicion)

<div style="background-color: #ecfdf5; border-left: 4px solid #047857; padding: 12px 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
<strong style="color: #047857;">Information to Provide When Escalating:</strong>
</div>

**Always gather this information before escalating:**

| Information | How to Get It |
|:------------|:--------------|
| User's name and ID | Ask the user |
| User's role | Ask the user or check in system |
| What they were trying to do | Ask user to describe step by step |
| Exact error message | Ask user to screenshot or read exactly |
| When it happened | Date and time |
| Which POSM material | Name or ID of the POSM |
| Which retailer (if applicable) | Shop name or ID |
| Browser/App version | Ask user to check settings |
| Did it work before? | Ask if this is a new issue or always happened |
| Steps to reproduce | What exact steps cause the problem |

---

## Quick Reference

### POSM Status Cheat Sheet

<div style="background-color: #eff6ff; border: 2px solid #1e40af; border-radius: 8px; padding: 20px; margin: 24px 0;">

| Status | What It Means | What User Can Do |
|:-------|:--------------|:-----------------|
| <span style="background-color: #fffbeb; color: #b45309; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">Pending</span> | Assigned to retailer but not physically placed yet | Deploy it, or delete it |
| <span style="background-color: #ecfdf5; color: #047857; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">Deployed</span> | Physically at the shop | Transfer, remove, or mark damaged |
| <span style="background-color: #fef2f2; color: #b91c1c; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">Removed</span> | Taken back from shop | View only (cannot change) |
| <span style="background-color: #eff6ff; color: #1e40af; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">Transferred</span> | Moved to different shop | View only (check new location) |
| <span style="background-color: #f1f5f9; color: #64748b; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500;">Damaged</span> | Broken or unusable | View only (cannot reassign) |

</div>

### Deployment Rules Cheat Sheet

<div style="background-color: #eff6ff; border: 2px solid #1e40af; border-radius: 8px; padding: 20px; margin: 24px 0;">

| Rule | Name | Which Retailers Can Get It |
|:----:|:-----|:---------------------------|
| 1 | Open | Any retailer in the assigned geography |
| 2 | Segment Based | Only retailers in selected segments (e.g., Modern Trade only) |
| 3 | Channel Based | Only retailers in selected channels (e.g., Grocery only) |
| 4 | Specific Retailer | Only the exact retailers that admin assigns by name |

</div>

### Common Fields Explained

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin: 16px 0;">

| Field Name | What It Is | Why It Matters |
|:-----------|:-----------|:---------------|
| Asset ID | Unique code for each physical unit (like SS_000001) | Tracks individual items, needed for transfer/removal |
| Deploy Limit | How many units are left to assign | Cannot assign more than this number |
| Active From/Till | Campaign start and end dates | POSM only works within these dates |
| Visit Tracking From/Till | When merchandiser visits count | Visits outside these dates may not appear in reports |
| Segment | Business type (General Trade, Modern Trade) | Determines eligibility for some POSM |
| Channel | Shop type (Grocery, Pharmacy, etc.) | Determines eligibility for some POSM |
| Planogram | Picture showing how to arrange display | Guides merchandisers on proper placement |

</div>

### Who to Contact for What

<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin: 16px 0;">

| Issue Type | Who Handles It |
|:-----------|:---------------|
| Cannot access POSM module | Admin (permissions issue) |
| POSM not assigned to my region | ASM or RSM (assignment issue) |
| Retailer not eligible | Admin or Marketing (deployment rule issue) |
| Need more POSM quantity | Marketing (new campaign or quantity increase) |
| Bulk upload template | Admin (can provide template) |
| Technical errors | Tech Team (escalate via ticket) |
| Wrong data in reports | Tech Team (data issue) |
| App not working | Mobile Support Team |

</div>

---

## Support Response Templates

### When User Cannot Find Retailer

> "The retailer may not be showing because of the deployment rules set for this POSM. Let me check:
> 
> 1. What is the POSM material name?
> 2. What is the retailer name or shop ID?
> 
> I will verify if the retailer's segment/channel matches the POSM requirements."

### When Bulk Upload Fails

> "Bulk uploads can fail for several reasons. Let us check:
> 
> 1. Is your file saved as .xlsx (Excel Workbook)?
> 2. Do all the names in your file exactly match the system? (Distributor, Order Booker, Route)
> 3. Does the total quantity exceed the available units?
> 
> Can you share a screenshot of the error or the invalid rows?"

### When Quantity Error Appears

> "This error means the numbers do not add up correctly. Your POSM has [X] total units. All the quantities you assign to regions/areas/territories must add up to exactly [X].
> 
> Please check your numbers and try again. If you need help calculating, I can assist."

### When User Needs to Transfer Asset

> "To transfer a POSM asset:
> 
> 1. The asset must first be marked as 'Deployed' (not Pending)
> 2. You need to select a different retailer as the destination
> 3. The transfer will create a new record at the new shop
> 
> What is the current status of the asset you want to transfer?"

---

<div style="text-align: center; color: #64748b; font-size: 11px; margin-top: 40px; padding-top: 20px; border-top: 1px solid #e2e8f0;">
<strong style="color: #001e35;">Allomate Solutions</strong> | POSM Management | Support Guide<br>
<span style="color: #94a3b8;">Last Updated: January 2026</span>
</div>
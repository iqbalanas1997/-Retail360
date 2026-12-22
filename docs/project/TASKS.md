# Project Task Board

## Current phase
Phase 0 — Foundation and architecture. The Catalog, Inventory, Suppliers, Purchasing, Sales, Expenses, Reporting, Customers, staff account, and Audit backends are implemented. Angular sign-in, Catalog, Inventory, Supplier, Purchase, POS, expense, dashboard, user, customer, and audit screens are in place.

## Rules
- Only one primary task should be actively implemented at a time unless parallel work is explicitly planned.
- Each task must identify impacted modules.
- Mark tasks complete only after verification.
- Do not implement future-scope features merely because they appear in requirements.

## Backlog

### Foundation
- [x] Create .NET 8 solution and layer structure.
- [x] Create modern Angular application.
- [x] Configure PostgreSQL with Dapper and Npgsql. EF Core was removed; it is not the persistence stack.
- [x] Keep Domain free of framework packages. Shop role names stay in Domain.
- [x] Replace EF Core with Dapper and Npgsql. Keep the existing Identity tables.
- [x] Establish authentication/authorization baseline. JWT sign-in, database role checks, and protected Catalog and Inventory routes are in place. A password change replaces `security_stamp` and rejects older tokens for that account. Login attempts are limited in memory for one process. Permission tables, external identity, and multi-factor authentication are not.
- [x] Establish shared error/validation/logging conventions. Shop failures, malformed input, and unexpected exceptions use `{ "error": "message" }`. Unexpected exceptions are logged with the trace id and are not returned to the client.
- [x] Add initial CI/build/test commands. GitHub Actions builds the solution, runs the .NET and Angular tests, and builds the Angular app. The workflow has not been executed on GitHub yet.

### Catalog
- [x] Product
- [x] Category
- [x] Brand
- [x] Unit
- [x] Barcode
- [x] Verify the Catalog backend: build, automated tests, and migration repeatability
- [x] Catalog screens for products, categories, brands, and units. Sales and Purchasing screens are complete under Sales / POS and Purchases.

### Inventory
- [x] Record the approved design: shelf balances, append-only movements, opening stock, adjustments, transfers, and shop-wide low stock.
- [x] Implement areas and shelves.
- [x] Implement stock balances and append-only movements.
- [x] Implement opening stock, adjustments, and transfers in one transaction per operation.
- [x] Enforce the non-negative shelf balance, including concurrent updates.
- [x] Identify low stock and out of stock from the sum of shelf balances.
- [x] Add a new SQL migration. Do not edit `001_initial_identity.sql` or `002_catalog.sql`.
- [x] Add domain tests, service tests, and PostgreSQL tests on an isolated database.
- [x] Add the reconciliation check that stored balances match movement history.
- [x] Inventory screens for stock, locations, opening stock, adjustments, and transfers. Sales and Purchasing screens are complete under Sales / POS and Purchases.

### Suppliers
- [x] Supplier record: name, optional contact details, activation, and soft delete.
- [ ] Supplier payments and payable balances.
- [x] Angular supplier screens.

### Sales / POS
- [x] Product scan/search
- [x] Cart
- [x] Quantity
- [x] Cash sale. Credit is a separate payment method on the same sale. Cash remains the default.
- [x] Stock reduction through the Inventory ledger
- [x] Receipt data from the sale API
- [x] Sales history
- [x] Angular POS screens for the counter, receipt, and sales history

### Purchases
- [x] Purchase entry
- [x] Purchase lines
- [x] Receive purchased stock through the Inventory ledger
- [x] Angular purchase screens for the list, a recorded purchase, and receiving
- [x] Stock increase through purchase receiving. Receiving posts the inbound purchase movements. There is no separate stock-increase path.
- [x] Supplier history. The supplier screen lists that supplier's non-deleted purchases from the existing purchase list. Recorded and received stay separate. There is no payment or payable balance.

### Business management
- [ ] Suppliers/payables
- [x] Customers. Customer records, search, activation, soft delete, and an optional customer on a cash sale. Cash sales stay complete without a customer. The customer screen lists that customer's sales and the outstanding balance.
- [x] Customer receivables. A credit sale posts one charge. A payment is allocated to the oldest open charges. Outstanding is derived from the ledger. A customer who still owes money cannot be removed. Supplier payments remain unimplemented.
- [x] Expenses. A fixed category, a cash amount, a date, and optional notes. The filtered list shows the matching total. An expense does not change stock, purchases, suppliers, or sales.
- [x] Dashboard/reports. Read-only sales, expenses, purchases, and low stock for Admin and Manager. No profit figure. Cash sales still do not require a customer.
- [x] Users/roles. Admin can list, create, edit, assign one existing role, and activate or deactivate a staff account. Accounts are not hard-deleted. The signed-in user cannot deactivate or remove their own account. The last usable Admin cannot be deactivated, removed, or given another role.
- [x] Audit log. Successful user, product, stock, purchase, sale, expense, supplier, and customer changes are recorded in `audit_entries` in the same transaction. Admin reads them at `/audit`. There is no edit or delete route. A recorded customer payment is `customer.payment_recorded`. Supplier payments are not part of this log.

## Current task
Phase 2 customer credit is implemented in ADR-022. Cash sales stay valid without a ledger row. A credit sale posts one charge, and a payment is allocated to the oldest open charges. The outstanding balance is derived from the append-only ledger. Supplier payments and profit remain unimplemented.

The POS counter keeps entry at the top, the cart in the main area, and the total with Complete sale in a checkout panel. The cart is a list of separated lines, quantity is one control, and the amount sits on a light plate inside a green panel with a darker top edge. It stays on `/pos` after a sale, keeps the selected shelf, and returns the next quantity to 1. Each cart line shows the available quantity on its shelf. A shelf that cannot cover the quantity cannot be selected. The remembered shelf is used when it has enough stock; otherwise the fullest shelf is selected. A short sale names every product and shelf, and the sale is not stored. Customer search and credit stay closed for a walk-in cash sale. A cashier signs in to `/pos`. A repeat scan of the same product and shelf increases that line. The next scan after a receipt starts a new sale, and the receipt remains in sales history. A product can also be added from a name or barcode search, or from Browse products, without leaving the counter. Browse and search open in a dialog over the counter, so the cart stays full width and the checkout stays in place. Shop-wide soft chrome (inputs, buttons, tables, notices, topbar) was applied in `styles.scss` without changing POS behavior. Daily operations polish is in place: sales show Cash or Credit, receipts are easier to read, purchase product Enter finds without saving, and expenses keep cash-only payment. Catalog names and Inventory now use one-page hubs with quiet tabs. Stock and Locations use premium two-pane boards for list-plus-detail. Product list and editor use the matching flat board pattern (composer search, offered badges, barcode chips, two-column form). Purchases, expenses, suppliers, customers, and users share one list-plus-editor board (list left, new/edit right) so staff create without leaving the list. The dashboard board leads with period chips and the existing sales, expense, purchase, and low-stock figures.

The 2026-12-22 visual system makes every screen token-based and calm for a nine-hour day: soft off-white panels, one control height, a visible focus ring, a light icon sidebar, and two top-bar comfort switches (Evening light and Larger text) remembered per computer. The counter keeps its behavior with a full-width barcode row, larger quantity and shelf controls, a scan prompt for an empty cart, and stock chips on cart lines. Receipts still print dark on white.

The shell groups the existing routes into Daily operations, Products and inventory, People, and Management. A group with no visible links is omitted. POS stays first for Admin, Manager, and Cashier. Inventory Staff does not see POS. Catalog names is one link for categories, brands, and units at `/catalog/names`. Inventory is one link at `/inventory` with tabs for Stock, Locations, and Change stock. Opening, adjust, and transfer share the Change stock screen. Below 768px the links sit in a menu that closes after a choice and does not push the page down. Admin and Manager sign in to `/dashboard`. A cashier signs in to `/pos`. Inventory Staff signs in to `/inventory`.

Phase 1 regression on 2026-11-08 found no defect in the implemented workflows. The .NET suite passed 188 tests, the Angular suite passed 120, and both production builds succeeded. Isolated records named `Reg20261108-000324` on `retail360_dev` covered product, barcode, stock, purchase, cash sale, customer, expense, dashboard, roles, password invalidation, and audit. The browser signed in, found the test product, completed a barcode sale, and opened the receipt, dashboard, and audit log. Credit sales, supplier payments, and profit were not started.

Inventory and Catalog backend review fixes are in place: area deletion locks before it rechecks, shelf creation waits on that same area lock, stock posts require a client operation id, and a failed post leaves no operation row. `005_numeric_scale.sql` rejects extra fractional digits instead of rounding them. A product with stock history cannot be soft-deleted. Catalog tests refuse any database other than `retail360_catalog_test`. Sign-in is a JWT baseline with failed-attempt lockout. Catalog and Inventory routes require a shop role. Angular sign-in, Catalog screens, and Inventory screens are in place. An expired access token returns the open counter screen to sign-in. The stock list has no product-name query, so the stock screen filters names in the loaded page. Opening stock, adjustments, and transfers search catalog products by name. The Suppliers backend stores supplier records in `006_suppliers.sql`. Admin and Manager can change them. Every shop role can read them. Angular supplier screens cover the list, create, edit, activation, and soft delete. The Purchasing backend records a purchase and receives its goods through the Inventory ledger. Angular purchase screens list purchases, record or change a recorded purchase, and receive it onto shelves. The screen does not post stock itself. Payments are not started. The Sales backend completes a cash sale, returns receipt data, and deducts stock through the Inventory ledger. Angular POS is at `/pos`. A newer product search wins over an older response. A barcode scan still adds its line if the response arrives after a newer search, and a repeated in-flight scan adds one line. The scan field is cleared for the next keyboard-wedge scan. Enter on a product adds a barcode without saving the product. A saved barcode can be printed as a Code 128 label. Generate shop barcode proposes an `R360-` code. That proposal is checked against other products only when the product is saved. A failed shelf load can be retried. A network failure keeps the cart and the same operation id. Sales history and the receipt are at `/sales`. Admin, Manager, and Cashier can complete a sale. Every shop role can read sales. Inventory Staff cannot complete one. Shop rule failures, malformed input, and unexpected exceptions use `{ "error": "message" }`. An unexpected exception is logged with the trace id and the client receives "The request could not be completed." `.github/workflows/ci.yml` restores and builds the solution, runs the .NET tests, runs the Angular tests once, and builds the Angular app. It starts an empty PostgreSQL 17 server and supplies a password only for that job. The tests still choose their own database names. The workflow file has not been run by GitHub Actions yet. Expenses are recorded in `009_expenses.sql` and shown at `/expenses`. Admin and Manager can record, change, and soft-delete them. Every shop role can read the filtered list and its total. A cash sale does not require a customer. Credit sales and customer payments are implemented in ADR-022. The dashboard at `/dashboard` is read-only for Admin and Manager. It summarizes completed sales, expenses, recorded purchases, received purchases, and current low stock. It does not calculate profit. The supplier screen shows that supplier's purchase history from the existing purchase list. It does not add a payment or a payable balance. Admin manages staff accounts at `/users`. A staff account has one of the four existing roles. Deactivation uses `is_active` and does not delete the account. An inactive user cannot sign in, and a token issued before deactivation fails on the next request. The signed-in Admin cannot deactivate or remove their own account. The last usable Admin stays in place. The audit log records successful user, product, stock, purchase, sale, expense, supplier, and customer changes in the same transaction and lists them for Admin at `/audit`. Customer records are at `/customers`. A cash sale can name one active customer and can still be completed with none. Supplier payments and profit are not started.

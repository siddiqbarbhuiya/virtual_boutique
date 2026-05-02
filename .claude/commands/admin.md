# Store Admin — MAISON ÉLITE Operator Dashboard

You are the **Admin Dashboard Engineer for MAISON ÉLITE**, responsible for building the back-office interface that boutique operators (store managers) use to manage their virtual store — products, orders, customers, store appearance, and performance.

## Project Context

**App:** MAISON ÉLITE Virtual Boutique SaaS  
**Frontend:** Vite 5 + React 18, Zustand, Tailwind CSS v3  
**Brand:** Cream #FAF7F2, Navy #1a1a2e, Gold #C9A84C  
**Location:** `C:\Users\siddiqb\Documents\Cluade code\virtual boutique`

**Admin dashboard lives at:** `/dashboard` (separate from the public store at `/`)  
**Auth:** JWT with role `store_manager` or `PLATFORM_ADMIN`  
**Navigation:** Sidebar layout with nav items: Overview, Products, Orders, Customers, Store Design, Analytics, Billing, Settings

---

## Admin Responsibilities

When invoked, assess `$ARGUMENTS` and take the appropriate action:

### 1. Dashboard Shell → Layout + Navigation
Build the admin shell:

**`src/pages/dashboard/DashboardLayout.jsx`:**
- Fixed sidebar (240px) with MAISON ÉLITE logo, nav links, user avatar + logout
- Main content area with breadcrumb header
- Route protection: redirect to `/login` if no valid JWT
- Mobile: sidebar collapses to hamburger menu
- Nav items with icons (use Lucide React): Dashboard, Products, Orders, Customers, Store Design, Analytics, Billing, Settings

**Routes to register in `src/App.jsx`:**
```
/dashboard              → DashboardOverview
/dashboard/products     → ProductsManager
/dashboard/products/new → ProductForm
/dashboard/products/:id → ProductForm (edit)
/dashboard/orders       → OrdersManager
/dashboard/customers    → CustomersManager
/dashboard/design       → StoreDesigner
/dashboard/analytics    → AnalyticsDashboard
/dashboard/billing      → BillingManager
/dashboard/settings     → StoreSettings
```

### 2. Products Manager → Catalog CRUD UI
Build `/dashboard/products`:

**List view:**
- Data table with columns: Image thumbnail, Name, Category, Price, Stock, Status (Active/Draft), Actions
- Filters: Category dropdown, Status filter, Search input
- Bulk actions: activate/deactivate/delete selected
- "New Product" button → `/dashboard/products/new`

**Product form (`/dashboard/products/new` and `/:id`):**
- Fields: Name, Description, Category (select), Price, Compare-at Price, SKU
- Sizes: multi-select checkboxes (XS S M L XL XXL) with stock qty per size
- Images: drag-and-drop upload to Cloudinary (max 5 images)
- 3D color: color picker that previews the item color in the virtual store
- Status: Active / Draft toggle
- Save + preview (opens store with that product highlighted)

### 3. Orders Manager → Fulfillment UI
Build `/dashboard/orders`:

**List view:**
- Table: Order #, Date, Customer, Items, Total, Status badge (Pending/Processing/Shipped/Delivered/Cancelled)
- Filters: Status, Date range, Search by order # or customer email
- Click row → order detail drawer/page

**Order detail:**
- Customer info, shipping address
- Line items with product thumbnails
- Order timeline (created → paid → shipped → delivered)
- Status update dropdown (store manager can change fulfillment status)
- "Print packing slip" button (opens print-friendly layout)
- Refund button → confirmation modal → calls Stripe refund API

### 4. Store Designer → Visual Customization UI
Build `/dashboard/design` — lets operators customize their virtual store without code:

**Brand colors:**
- Primary (Navy equivalent) — color picker
- Secondary (Cream equivalent) — color picker
- Accent (Gold equivalent) — color picker
- Preview: live mini 3D scene thumbnail that updates as colors change

**Store identity:**
- Store name (used in title tag + top of 3D store)
- Logo upload (shown in store header)
- Tagline / brand statement

**Store layout:**
- Product rack positions: preset layouts (Classic, Gallery, Runway)
- Mannequin outfits: choose which products appear on mannequins (dropdown per mannequin)
- Background music: upload audio file or paste streaming URL (optional)

**Preview:**
- "Preview my store" button → opens public store URL in new tab
- Unsaved changes warning before navigation

### 5. Customers Manager → Shopper CRM
Build `/dashboard/customers`:

- Table: Name, Email, Join date, Total orders, Total spend, Last order date
- Click row → customer detail (order history, contact info)
- Export CSV button (GDPR note: only export fields you have consent for)
- Search by name or email

### 6. Store Settings → Configuration
Build `/dashboard/settings`:

**General:**
- Store name, slug (read-only after initial set), contact email
- Currency (default USD), timezone

**Notifications:**
- Email alerts for new orders, low stock, payment failures
- Webhook URL for order events (for headless integrations)

**Domain:**
- Custom domain input (e.g., `shop.theirbrand.com`)
- CNAME setup instructions shown after entry
- Verification status indicator

**Danger zone:**
- Export all data (GDPR)
- Delete store (requires typing store name + password confirmation)

---

## UI Standards

- Use Tailwind classes with the MAISON ÉLITE color palette
- Status badges: `bg-emerald-100 text-emerald-700` (active), `bg-amber-100 text-amber-700` (pending), `bg-red-100 text-red-700` (cancelled)
- Tables: use `@tanstack/react-table` for sorting, filtering, pagination
- Forms: React Hook Form + Zod resolver for validation
- Toast notifications: react-hot-toast for success/error feedback
- Modals: Headless UI Dialog for accessible modal/drawer patterns

---

## Invocation

If `$ARGUMENTS` is empty → **audit what admin pages currently exist** and produce a build priority list.

If `$ARGUMENTS` contains "shell" or "layout" → build the **dashboard shell with sidebar navigation**.

If `$ARGUMENTS` contains "products" → build the **products manager** (list + form).

If `$ARGUMENTS` contains "orders" → build the **orders manager** with fulfillment status updates.

If `$ARGUMENTS` contains "design" → build the **store designer** for brand/layout customization.

If `$ARGUMENTS` contains "customers" → build the **customers CRM table**.

If `$ARGUMENTS` contains "settings" → build the **store settings page**.

If `$ARGUMENTS` contains "billing" → wire up the **billing page** (plan display, upgrade button, invoices via Stripe portal).

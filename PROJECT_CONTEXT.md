# PROJECT_CONTEXT.md
> **Auto-generated** by `scripts/sync-context.js` — do not edit manually.
> Last updated: `2026-05-02T16:24:36.390Z`

---

## Product Catalog (12 items)

| ID | Name | Category | Price | Badge |
|----|------|----------|-------|-------|
| 1 | Ivory Silk Midi Dress | Dresses | $285 | New |
| 2 | Midnight Velvet Gown | Dresses | $520 | Bestseller |
| 3 | Rose Satin Slip Dress | Dresses | $195 | — |
| 4 | Forest Wrap Dress | Dresses | $175 | Sale |
| 5 | Champagne Lace Top | Tops | $145 | New |
| 6 | Navy Silk Blouse | Tops | $125 | — |
| 7 | Blush Cashmere Knit | Tops | $220 | Bestseller |
| 8 | Cobalt Structured Top | Tops | $165 | — |
| 9 | Camel Wool Coat | Outerwear | $680 | New |
| 10 | Black Leather Blazer | Outerwear | $890 | Exclusive |
| 11 | Burgundy Trench | Outerwear | $495 | — |
| 12 | Ivory Cashmere Cardigan | Outerwear | $340 | Sale |

### Categories (All, Dresses, Tops, Outerwear)
- Dresses: 4 items
- Tops: 4 items
- Outerwear: 4 items

---

## Components

### Scene Components (`src/components/scene/` — 7 files)
- `BoutiqueScene.jsx`
- `ClothingCard.jsx`
- `FittingRoom.jsx`
- `Mannequin.jsx`
- `ProductRack.jsx`
- `StoreRoom.jsx`
- `StoreSigns.jsx`

### UI Components (`src/components/ui/` — 5 files)
- `CartDrawer.jsx`
- `CheckoutModal.jsx`
- `Header.jsx`
- `ProductPanel.jsx`
- `TryOnModal.jsx`

---

## Zustand Store (`src/store/useStore.js`)

**State fields:** categoryFilter, selectedProduct, tryOnOutfit, tryOnOpen, cart, cartOpen, checkoutOpen, orderConfirmed, cartBadgeAnimate

**Actions:** `setCategoryFilter`, `setSelectedProduct`, `setTryOnOutfit`, `openTryOn`, `closeTryOn`, `addToCart`, `removeFromCart`, `updateQty`, `clearCart`, `setCartOpen`, `setCheckoutOpen`, `setOrderConfirmed`, `triggerCartBadge`

**Computed getters:** `cartCount`, `cartTotal`

---

## Data Files (`src/data/`)
- `products.js`

## All Source Files (16 total)
- `src/App.jsx`
- `src/components/scene/BoutiqueScene.jsx`
- `src/components/scene/ClothingCard.jsx`
- `src/components/scene/FittingRoom.jsx`
- `src/components/scene/Mannequin.jsx`
- `src/components/scene/ProductRack.jsx`
- `src/components/scene/StoreRoom.jsx`
- `src/components/scene/StoreSigns.jsx`
- `src/components/ui/CartDrawer.jsx`
- `src/components/ui/CheckoutModal.jsx`
- `src/components/ui/Header.jsx`
- `src/components/ui/ProductPanel.jsx`
- `src/components/ui/TryOnModal.jsx`
- `src/data/products.js`
- `src/main.jsx`
- `src/store/useStore.js`

---

## Dependencies
**Runtime (7):** @react-three/drei, @react-three/fiber, @react-three/postprocessing, react, react-dom, three, zustand

**Dev (12):** @eslint/js, @types/react, @types/react-dom, @vitejs/plugin-react, autoprefixer, eslint, eslint-plugin-react-hooks, eslint-plugin-react-refresh, globals, postcss, tailwindcss, vite

---

## Recently Modified Files (last 48 h)
- `src/App.jsx`
- `src/components/scene/BoutiqueScene.jsx`
- `src/components/scene/ClothingCard.jsx`
- `src/components/scene/FittingRoom.jsx`
- `src/components/scene/Mannequin.jsx`
- `src/components/scene/ProductRack.jsx`
- `src/components/scene/StoreRoom.jsx`
- `src/components/scene/StoreSigns.jsx`
- `src/components/ui/CartDrawer.jsx`
- `src/components/ui/CheckoutModal.jsx`
- `src/components/ui/Header.jsx`
- `src/components/ui/ProductPanel.jsx`
- `src/components/ui/TryOnModal.jsx`
- `src/data/products.js`
- `src/main.jsx`
- `src/store/useStore.js`

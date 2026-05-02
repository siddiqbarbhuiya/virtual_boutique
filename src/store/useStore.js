import { create } from 'zustand'
import { products } from '../data/products'

const useStore = create((set, get) => ({
  products,
  categoryFilter: 'All',
  setCategoryFilter: (cat) => set({ categoryFilter: cat }),

  selectedProduct: null,
  setSelectedProduct: (product) => set({ selectedProduct: product, tryOnOpen: false }),

  tryOnOutfit: null,
  setTryOnOutfit: (product) => set({ tryOnOutfit: product }),

  tryOnOpen: false,
  openTryOn: (product) => set({ tryOnOpen: true, tryOnOutfit: product || get().selectedProduct }),
  closeTryOn: () => set({ tryOnOpen: false }),

  // Explicit camera target set by nav hotspots — CameraNavigator consumes this
  cameraTarget: null,
  setCameraTarget: (target) => set({ cameraTarget: target }),

  cart: [],
  addToCart: (product) => set((state) => {
    const existing = state.cart.find(i => i.product.id === product.id)
    if (existing) {
      return { cart: state.cart.map(i => i.product.id === product.id ? { ...i, qty: i.qty + 1 } : i) }
    }
    return { cart: [...state.cart, { product, qty: 1 }] }
  }),
  removeFromCart: (id) => set((state) => ({ cart: state.cart.filter(i => i.product.id !== id) })),
  updateQty: (id, qty) => set((state) => {
    if (qty <= 0) return { cart: state.cart.filter(i => i.product.id !== id) }
    return { cart: state.cart.map(i => i.product.id === id ? { ...i, qty } : i) }
  }),
  clearCart: () => set({ cart: [] }),

  cartOpen: false,
  setCartOpen: (v) => set({ cartOpen: v }),

  checkoutOpen: false,
  setCheckoutOpen: (v) => set({ checkoutOpen: v }),

  orderConfirmed: false,
  setOrderConfirmed: (v) => set({ orderConfirmed: v }),

  cartBadgeAnimate: false,
  triggerCartBadge: () => {
    set({ cartBadgeAnimate: true })
    setTimeout(() => set({ cartBadgeAnimate: false }), 400)
  },

  get cartCount() {
    return get().cart.reduce((sum, i) => sum + i.qty, 0)
  },
  get cartTotal() {
    return get().cart.reduce((sum, i) => sum + i.product.price * i.qty, 0)
  },
}))

export default useStore

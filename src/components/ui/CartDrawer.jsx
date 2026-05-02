import useStore from '../../store/useStore'

export default function CartDrawer() {
  const cartOpen = useStore(s => s.cartOpen)
  const setCartOpen = useStore(s => s.setCartOpen)
  const cart = useStore(s => s.cart)
  const removeFromCart = useStore(s => s.removeFromCart)
  const updateQty = useStore(s => s.updateQty)
  const setCheckoutOpen = useStore(s => s.setCheckoutOpen)

  const total = cart.reduce((sum, i) => sum + i.product.price * i.qty, 0)
  const count = cart.reduce((sum, i) => sum + i.qty, 0)

  if (!cartOpen) return null

  return (
    <>
      {/* Backdrop */}
      <div
        className="fade-in"
        onClick={() => setCartOpen(false)}
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 150,
          background: 'rgba(0,0,0,0.5)',
        }}
      />
      {/* Drawer */}
      <div
        className="slide-in-right"
        style={{
          position: 'fixed',
          right: 0,
          top: 0,
          bottom: 0,
          width: '380px',
          zIndex: 160,
          background: '#13132a',
          borderLeft: '1px solid rgba(201,168,76,0.2)',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* Header */}
        <div style={{
          padding: '22px 24px',
          borderBottom: '1px solid rgba(255,255,255,0.07)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexShrink: 0,
        }}>
          <div>
            <h2 style={{ fontFamily: 'Playfair Display, serif', color: '#FAF7F2', fontSize: '20px', fontWeight: 600, margin: 0 }}>
              Shopping Bag
            </h2>
            <p style={{ color: '#888', fontSize: '12px', fontFamily: 'Inter, sans-serif', margin: '3px 0 0' }}>
              {count} {count === 1 ? 'item' : 'items'}
            </p>
          </div>
          <button
            onClick={() => setCartOpen(false)}
            style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#888', fontSize: '22px', lineHeight: 1, padding: '4px' }}
          >×</button>
        </div>

        {/* Items */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '16px 24px' }}>
          {cart.length === 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '200px', gap: '12px' }}>
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="rgba(201,168,76,0.3)" strokeWidth="1">
                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
                <line x1="3" y1="6" x2="21" y2="6"/>
                <path d="M16 10a4 4 0 01-8 0"/>
              </svg>
              <p style={{ color: '#555', fontFamily: 'Inter, sans-serif', fontSize: '13px', textAlign: 'center' }}>
                Your bag is empty.<br />Start exploring the boutique.
              </p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {cart.map(({ product, qty }) => (
                <div
                  key={product.id}
                  style={{
                    display: 'flex',
                    gap: '14px',
                    padding: '14px',
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid rgba(255,255,255,0.07)',
                    borderRadius: '10px',
                    alignItems: 'center',
                  }}
                >
                  {/* Color swatch */}
                  <div style={{
                    width: '48px',
                    height: '60px',
                    borderRadius: '8px',
                    background: `linear-gradient(135deg, ${product.color}, ${product.emissive || product.color})`,
                    border: '1px solid rgba(255,255,255,0.1)',
                    flexShrink: 0,
                  }} />

                  {/* Info */}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ fontFamily: 'Playfair Display, serif', color: '#FAF7F2', fontSize: '13px', margin: '0 0 3px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {product.name}
                    </p>
                    <p style={{ color: '#888', fontFamily: 'Inter, sans-serif', fontSize: '11px', margin: '0 0 8px', letterSpacing: '0.05em' }}>
                      {product.category}
                    </p>
                    {/* Qty controls */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <button
                        onClick={() => updateQty(product.id, qty - 1)}
                        style={{ width: '24px', height: '24px', borderRadius: '4px', border: '1px solid rgba(255,255,255,0.15)', background: 'none', color: '#FAF7F2', cursor: 'pointer', fontSize: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                      >−</button>
                      <span style={{ color: '#FAF7F2', fontFamily: 'Inter, sans-serif', fontSize: '13px', minWidth: '16px', textAlign: 'center' }}>{qty}</span>
                      <button
                        onClick={() => updateQty(product.id, qty + 1)}
                        style={{ width: '24px', height: '24px', borderRadius: '4px', border: '1px solid rgba(255,255,255,0.15)', background: 'none', color: '#FAF7F2', cursor: 'pointer', fontSize: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                      >+</button>
                    </div>
                  </div>

                  {/* Price + Remove */}
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '10px', flexShrink: 0 }}>
                    <span style={{ fontFamily: 'Playfair Display, serif', color: '#C9A84C', fontSize: '15px', fontWeight: 500 }}>
                      ${product.price * qty}
                    </span>
                    <button
                      onClick={() => removeFromCart(product.id)}
                      style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#555', fontSize: '11px', fontFamily: 'Inter, sans-serif', padding: 0 }}
                      onMouseEnter={e => e.currentTarget.style.color = '#ff6666'}
                      onMouseLeave={e => e.currentTarget.style.color = '#555'}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div style={{ padding: '16px 24px 24px', borderTop: '1px solid rgba(255,255,255,0.07)', flexShrink: 0 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
              <span style={{ color: '#888', fontFamily: 'Inter, sans-serif', fontSize: '12px' }}>Subtotal</span>
              <span style={{ fontFamily: 'Playfair Display, serif', color: '#FAF7F2', fontSize: '18px' }}>${total}</span>
            </div>
            <p style={{ color: '#555', fontFamily: 'Inter, sans-serif', fontSize: '11px', marginBottom: '16px', textAlign: 'right' }}>
              Shipping calculated at checkout
            </p>
            <button
              onClick={() => { setCartOpen(false); setCheckoutOpen(true) }}
              style={{
                width: '100%',
                padding: '14px',
                background: 'linear-gradient(135deg, #C9A84C, #E8C87A)',
                border: 'none',
                borderRadius: '6px',
                color: '#1a1a2e',
                fontSize: '12px',
                fontFamily: 'Inter, sans-serif',
                fontWeight: 700,
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                cursor: 'pointer',
                transition: 'opacity 0.2s',
              }}
              onMouseEnter={e => e.currentTarget.style.opacity = '0.9'}
              onMouseLeave={e => e.currentTarget.style.opacity = '1'}
            >
              Proceed to Checkout
            </button>
          </div>
        )}
      </div>
    </>
  )
}

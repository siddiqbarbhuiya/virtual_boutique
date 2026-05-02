import { useEffect, useRef } from 'react'
import useStore from '../../store/useStore'
import { categories } from '../../data/products'

export default function Header() {
  const cartOpen = useStore(s => s.setCartOpen)
  const setCartOpen = useStore(s => s.setCartOpen)
  const cart = useStore(s => s.cart)
  const cartBadgeAnimate = useStore(s => s.cartBadgeAnimate)
  const categoryFilter = useStore(s => s.categoryFilter)
  const setCategoryFilter = useStore(s => s.setCategoryFilter)
  const setSelectedProduct = useStore(s => s.setSelectedProduct)
  const badgeRef = useRef()

  const cartCount = cart.reduce((sum, i) => sum + i.qty, 0)

  useEffect(() => {
    if (cartBadgeAnimate && badgeRef.current) {
      badgeRef.current.classList.remove('badge-pop')
      void badgeRef.current.offsetWidth
      badgeRef.current.classList.add('badge-pop')
    }
  }, [cartBadgeAnimate])

  return (
    <header style={{
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 100,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 32px',
      height: '64px',
      background: 'linear-gradient(180deg, rgba(26,26,46,0.95) 0%, rgba(26,26,46,0) 100%)',
      backdropFilter: 'blur(8px)',
    }}>
      {/* Logo */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <div style={{
          width: '28px',
          height: '28px',
          border: '2px solid #C9A84C',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '13px',
          color: '#C9A84C',
          fontFamily: 'Playfair Display, serif',
          fontWeight: 700,
        }}>M</div>
        <span style={{
          fontFamily: 'Playfair Display, serif',
          fontWeight: 700,
          fontSize: '18px',
          color: '#FAF7F2',
          letterSpacing: '0.12em',
        }}>
          MAISON ÉLITE
        </span>
      </div>

      {/* Category Nav */}
      <nav style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => {
              setCategoryFilter(cat)
              setSelectedProduct(null)
            }}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: '6px 14px',
              fontSize: '11px',
              letterSpacing: '0.15em',
              fontWeight: 500,
              fontFamily: 'Inter, sans-serif',
              color: categoryFilter === cat ? '#C9A84C' : '#D0C8C0',
              borderBottom: categoryFilter === cat ? '1px solid #C9A84C' : '1px solid transparent',
              transition: 'all 0.2s',
              textTransform: 'uppercase',
            }}
          >
            {cat}
          </button>
        ))}
      </nav>

      {/* Cart */}
      <button
        onClick={() => setCartOpen(true)}
        style={{
          background: 'none',
          border: '1px solid rgba(201,168,76,0.3)',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          padding: '6px 12px',
          borderRadius: '6px',
          transition: 'all 0.2s',
        }}
        onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(201,168,76,0.7)'}
        onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(201,168,76,0.3)'}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#C9A84C" strokeWidth="1.8">
          <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
          <line x1="3" y1="6" x2="21" y2="6"/>
          <path d="M16 10a4 4 0 01-8 0"/>
        </svg>
        <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '12px', color: '#FAF7F2', letterSpacing: '0.05em' }}>
          BAG
        </span>
        {cartCount > 0 && (
          <span
            ref={badgeRef}
            style={{
              background: '#C9A84C',
              color: '#1a1a2e',
              fontSize: '10px',
              fontWeight: 700,
              fontFamily: 'Inter, sans-serif',
              width: '18px',
              height: '18px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              minWidth: '18px',
            }}
          >
            {cartCount}
          </span>
        )}
      </button>
    </header>
  )
}

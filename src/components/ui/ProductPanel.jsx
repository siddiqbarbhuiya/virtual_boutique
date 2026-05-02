import { useState, useEffect } from 'react'
import useStore from '../../store/useStore'

const CAT_ACCENT = {
  Women:  '#E8A0C4',
  Men:    '#A0C4E8',
  Kids:   '#F0C060',
}

function StarRating({ rating, max = 5 }) {
  return (
    <div style={{ display: 'flex', gap: '2px' }}>
      {Array.from({ length: max }, (_, i) => (
        <span
          key={i}
          style={{
            fontSize: '13px',
            color: i < rating ? '#C9A84C' : 'rgba(255,255,255,0.15)',
            lineHeight: 1,
          }}
        >
          ★
        </span>
      ))}
    </div>
  )
}

export default function ProductPanel() {
  const selectedProduct   = useStore(s => s.selectedProduct)
  const setSelectedProduct = useStore(s => s.setSelectedProduct)
  const openTryOn         = useStore(s => s.openTryOn)
  const addToCart         = useStore(s => s.addToCart)
  const triggerCartBadge  = useStore(s => s.triggerCartBadge)

  const [selectedSize, setSelectedSize] = useState(null)
  const [imgError, setImgError]         = useState(false)

  useEffect(() => {
    if (selectedProduct) {
      setSelectedSize(selectedProduct.size?.[0] || null)
      setImgError(false)
    }
  }, [selectedProduct?.id])

  if (!selectedProduct) return null

  const accent   = CAT_ACCENT[selectedProduct.category] || '#C9A84C'
  const hasSale  = selectedProduct.discountedPrice && selectedProduct.discountedPrice < selectedProduct.price
  const savings  = hasSale ? (selectedProduct.price - selectedProduct.discountedPrice).toFixed(2) : 0
  const pct      = hasSale ? Math.round((1 - selectedProduct.discountedPrice / selectedProduct.price) * 100) : 0
  const imgSrc   = selectedProduct.image
    ? `${selectedProduct.image}?auto=compress&cs=tinysrgb&w=340&h=280&fit=crop`
    : null

  const handleAddToCart = () => {
    addToCart(selectedProduct)
    triggerCartBadge()
  }

  return (
    <div
      className="slide-in-right"
      style={{
        position: 'absolute',
        right: 0,
        top: '64px',
        bottom: 0,
        width: '340px',
        background: 'rgba(6, 6, 20, 0.52)',
        backdropFilter: 'blur(30px) saturate(200%)',
        WebkitBackdropFilter: 'blur(30px) saturate(200%)',
        borderLeft: '1px solid rgba(255,255,255,0.08)',
        boxShadow: '-12px 0 48px rgba(0,0,0,0.65), inset 1px 0 0 rgba(201,168,76,0.14)',
        display: 'flex',
        flexDirection: 'column',
        zIndex: 90,
        overflow: 'hidden',
      }}
    >
      {/* Close */}
      <button
        onClick={() => setSelectedProduct(null)}
        style={{
          position: 'absolute',
          top: '14px',
          right: '14px',
          background: 'rgba(255,255,255,0.07)',
          border: '1px solid rgba(255,255,255,0.12)',
          cursor: 'pointer',
          color: '#aaa',
          fontSize: '16px',
          lineHeight: 1,
          padding: '5px 8px',
          borderRadius: '6px',
          zIndex: 10,
          backdropFilter: 'blur(8px)',
          transition: 'all 0.15s',
        }}
        onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.14)'; e.currentTarget.style.color = '#fff' }}
        onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.07)'; e.currentTarget.style.color = '#aaa' }}
      >
        ×
      </button>

      {/* Hero image / colour preview */}
      <div style={{ height: '268px', position: 'relative', overflow: 'hidden', flexShrink: 0 }}>
        {imgSrc && !imgError ? (
          <img
            src={imgSrc}
            alt={selectedProduct.name}
            onError={() => setImgError(true)}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              display: 'block',
              filter: 'brightness(0.88) saturate(1.1)',
            }}
          />
        ) : (
          /* SVG fallback */
          <div style={{
            height: '100%',
            background: `linear-gradient(135deg, ${selectedProduct.color}28 0%, ${selectedProduct.color}55 50%, ${selectedProduct.color}22 100%)`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            <svg width="100" height="130" viewBox="0 0 100 140" fill="none">
              {selectedProduct.garmentShape === 'dress' ? (
                <>
                  <path d="M35 15 Q50 5 65 15 L75 45 L60 50 L60 130 L40 130 L40 50 L25 45 Z" fill={selectedProduct.color} stroke={selectedProduct.emissive} strokeWidth="1.5" />
                  <path d="M35 15 Q50 10 65 15" stroke={selectedProduct.emissive} strokeWidth="1.5" fill="none" />
                </>
              ) : selectedProduct.garmentShape === 'top' ? (
                <>
                  <path d="M35 15 Q50 5 65 15 L78 40 L65 45 L65 85 L35 85 L35 45 L22 40 Z" fill={selectedProduct.color} stroke={selectedProduct.emissive} strokeWidth="1.5" />
                </>
              ) : selectedProduct.garmentShape === 'pants' ? (
                <>
                  <path d="M28 20 L72 20 L72 60 L58 60 L55 120 L45 120 L42 60 L28 60 Z" fill={selectedProduct.color} stroke={selectedProduct.emissive} strokeWidth="1.5" />
                  <line x1="50" y1="20" x2="50" y2="60" stroke={selectedProduct.emissive} strokeWidth="1" />
                </>
              ) : (
                <>
                  <path d="M30 15 Q50 5 70 15 L82 45 L65 50 L65 120 L35 120 L35 50 L18 45 Z" fill={selectedProduct.color} stroke={selectedProduct.emissive} strokeWidth="1.5" />
                  <path d="M35 50 Q50 55 65 50" stroke={selectedProduct.emissive} strokeWidth="1" fill="none" />
                  <line x1="50" y1="50" x2="50" y2="120" stroke={selectedProduct.emissive} strokeWidth="1" />
                </>
              )}
            </svg>
          </div>
        )}

        {/* Bottom gradient overlay */}
        <div style={{
          position: 'absolute',
          bottom: 0, left: 0, right: 0,
          height: '120px',
          background: 'linear-gradient(to top, rgba(6,6,20,0.94) 0%, transparent 100%)',
          pointerEvents: 'none',
        }} />

        {/* Badge */}
        {selectedProduct.badge && (
          <div style={{
            position: 'absolute',
            top: '14px',
            left: '14px',
            background: selectedProduct.badge === 'Sale'
              ? '#dc2626'
              : selectedProduct.badge === 'Exclusive'
              ? 'rgba(10,10,28,0.9)'
              : 'rgba(201,168,76,0.92)',
            color: selectedProduct.badge === 'Exclusive' ? '#C9A84C' : '#fff',
            fontSize: '8px',
            fontWeight: 700,
            fontFamily: 'Inter, sans-serif',
            padding: '3px 10px',
            borderRadius: '3px',
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            border: selectedProduct.badge === 'Exclusive' ? '1px solid rgba(201,168,76,0.5)' : 'none',
            backdropFilter: 'blur(8px)',
          }}>
            {selectedProduct.badge}
          </div>
        )}

        {/* Price overlay — bottom-left */}
        <div style={{ position: 'absolute', bottom: '14px', left: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
            <span style={{
              fontSize: '24px',
              fontFamily: 'Playfair Display, serif',
              color: '#C9A84C',
              fontWeight: 600,
              lineHeight: 1,
              textShadow: '0 2px 8px rgba(0,0,0,0.6)',
            }}>
              ${hasSale ? selectedProduct.discountedPrice : selectedProduct.price}
            </span>
            {hasSale && (
              <span style={{ fontSize: '13px', color: 'rgba(255,255,255,0.4)', textDecoration: 'line-through', fontFamily: 'Inter, sans-serif' }}>
                ${selectedProduct.oldPrice || selectedProduct.price}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Details scroll area */}
      <div style={{ padding: '18px 22px 0', flex: 1, overflowY: 'auto', scrollbarWidth: 'thin', scrollbarColor: 'rgba(201,168,76,0.3) transparent' }}>

        {/* Brand + category row */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
          <span style={{
            fontSize: '10px',
            color: 'rgba(255,255,255,0.4)',
            fontFamily: 'Inter, sans-serif',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
          }}>
            {selectedProduct.brand}
          </span>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            background: `${accent}18`,
            color: accent,
            fontSize: '9px',
            fontWeight: 600,
            fontFamily: 'Inter, sans-serif',
            padding: '2px 10px',
            borderRadius: '20px',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            border: `1px solid ${accent}35`,
          }}>
            {selectedProduct.category}
          </div>
        </div>

        {/* Product name */}
        <h2 style={{
          fontFamily: 'Playfair Display, serif',
          fontWeight: 600,
          fontSize: '19px',
          color: '#FAF7F2',
          margin: '0 0 10px',
          lineHeight: 1.3,
        }}>
          {selectedProduct.name}
        </h2>

        {/* Rating + stock row */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '14px' }}>
          <StarRating rating={selectedProduct.rating || 0} />
          {selectedProduct.stock != null && (
            <span style={{
              fontSize: '10px',
              fontFamily: 'Inter, sans-serif',
              color: selectedProduct.stock > 30
                ? '#4ade80'
                : selectedProduct.stock > 0
                ? '#fb923c'
                : '#f87171',
              letterSpacing: '0.06em',
            }}>
              {selectedProduct.stock > 30
                ? 'In Stock'
                : selectedProduct.stock > 0
                ? `Only ${selectedProduct.stock} left`
                : 'Out of Stock'}
            </span>
          )}
        </div>

        {/* Discount savings banner */}
        {hasSale && (
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            background: 'rgba(201,168,76,0.08)',
            border: '1px solid rgba(201,168,76,0.2)',
            borderRadius: '6px',
            padding: '7px 14px',
            marginBottom: '14px',
          }}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#C9A84C" strokeWidth="2.5">
              <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/>
            </svg>
            <span style={{ fontSize: '11px', color: '#C9A84C', fontFamily: 'Inter, sans-serif', fontWeight: 600 }}>
              Save ${savings} · {pct}% off
            </span>
          </div>
        )}

        {/* Description */}
        <p style={{
          fontSize: '13px',
          color: 'rgba(160,160,185,0.9)',
          fontFamily: 'Inter, sans-serif',
          lineHeight: 1.65,
          marginBottom: '22px',
        }}>
          {selectedProduct.description}
        </p>

        {/* Size selector */}
        {selectedProduct.size && selectedProduct.size.length > 0 && (
          <div style={{ marginBottom: '22px' }}>
            <span style={{
              fontSize: '10px',
              color: 'rgba(255,255,255,0.45)',
              fontFamily: 'Inter, sans-serif',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              display: 'block',
              marginBottom: '10px',
            }}>
              Size — <span style={{ color: '#C9A84C' }}>{selectedSize}</span>
            </span>
            <div style={{ display: 'flex', gap: '7px', flexWrap: 'wrap' }}>
              {selectedProduct.size.map(size => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  style={{
                    minWidth: '38px',
                    height: '36px',
                    padding: '0 10px',
                    border: selectedSize === size
                      ? '1.5px solid rgba(201,168,76,0.9)'
                      : '1px solid rgba(255,255,255,0.12)',
                    background: selectedSize === size
                      ? 'rgba(201,168,76,0.14)'
                      : 'rgba(255,255,255,0.04)',
                    color: selectedSize === size ? '#C9A84C' : 'rgba(160,160,185,0.8)',
                    borderRadius: '5px',
                    cursor: 'pointer',
                    fontSize: '11px',
                    fontFamily: 'Inter, sans-serif',
                    fontWeight: 500,
                    transition: 'all 0.15s',
                    backdropFilter: 'blur(4px)',
                    letterSpacing: '0.05em',
                  }}
                  onMouseEnter={e => {
                    if (selectedSize !== size) {
                      e.currentTarget.style.borderColor = 'rgba(201,168,76,0.45)'
                      e.currentTarget.style.color = '#ddd'
                    }
                  }}
                  onMouseLeave={e => {
                    if (selectedSize !== size) {
                      e.currentTarget.style.borderColor = 'rgba(255,255,255,0.12)'
                      e.currentTarget.style.color = 'rgba(160,160,185,0.8)'
                    }
                  }}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Type tag */}
        {selectedProduct.type && (
          <div style={{ marginBottom: '20px' }}>
            <span style={{
              display: 'inline-block',
              fontSize: '9px',
              color: 'rgba(255,255,255,0.35)',
              fontFamily: 'Inter, sans-serif',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: '4px',
              padding: '2px 8px',
            }}>
              {selectedProduct.type}
            </span>
          </div>
        )}
      </div>

      {/* Action buttons */}
      <div style={{
        padding: '14px 22px 22px',
        borderTop: '1px solid rgba(255,255,255,0.07)',
        background: 'rgba(255,255,255,0.02)',
        flexShrink: 0,
      }}>
        <button
          onClick={() => openTryOn(selectedProduct)}
          style={{
            width: '100%',
            padding: '12px',
            background: 'rgba(201,168,76,0.06)',
            border: '1px solid rgba(201,168,76,0.45)',
            borderRadius: '7px',
            color: '#C9A84C',
            fontSize: '11px',
            fontFamily: 'Inter, sans-serif',
            fontWeight: 600,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            cursor: 'pointer',
            marginBottom: '9px',
            transition: 'all 0.2s',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            backdropFilter: 'blur(8px)',
          }}
          onMouseEnter={e => { e.currentTarget.style.background = 'rgba(201,168,76,0.14)'; e.currentTarget.style.borderColor = 'rgba(201,168,76,0.7)' }}
          onMouseLeave={e => { e.currentTarget.style.background = 'rgba(201,168,76,0.06)'; e.currentTarget.style.borderColor = 'rgba(201,168,76,0.45)' }}
        >
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="8" r="5"/>
            <path d="M20 21v-2a7 7 0 00-14 0v2"/>
          </svg>
          Virtual Try On
        </button>

        <button
          onClick={handleAddToCart}
          style={{
            width: '100%',
            padding: '13px',
            background: 'linear-gradient(135deg, #C9A84C 0%, #E8C87A 50%, #C9A84C 100%)',
            backgroundSize: '200% 100%',
            border: 'none',
            borderRadius: '7px',
            color: '#1a1a2e',
            fontSize: '11px',
            fontFamily: 'Inter, sans-serif',
            fontWeight: 700,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            cursor: 'pointer',
            transition: 'all 0.2s',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            boxShadow: '0 4px 20px rgba(201,168,76,0.3)',
          }}
          onMouseEnter={e => { e.currentTarget.style.backgroundPosition = '100% 0'; e.currentTarget.style.boxShadow = '0 6px 24px rgba(201,168,76,0.5)' }}
          onMouseLeave={e => { e.currentTarget.style.backgroundPosition = '0 0'; e.currentTarget.style.boxShadow = '0 4px 20px rgba(201,168,76,0.3)' }}
        >
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
            <line x1="3" y1="6" x2="21" y2="6"/>
            <path d="M16 10a4 4 0 01-8 0"/>
          </svg>
          Add to Bag
        </button>
      </div>
    </div>
  )
}

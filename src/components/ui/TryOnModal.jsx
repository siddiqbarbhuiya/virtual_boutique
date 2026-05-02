import { useState, Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Environment } from '@react-three/drei'
import { AnimatedMannequin } from '../scene/Mannequin'
import useStore from '../../store/useStore'
import { products } from '../../data/products'

function MannequinPreview({ outfit }) {
  return (
    <Canvas camera={{ position: [0, 1.5, 4.5], fov: 45 }} style={{ background: 'transparent' }}>
      <ambientLight intensity={0.6} color="#FFF5E8" />
      <directionalLight position={[3, 5, 3]} intensity={1.2} color="#FFF8F0" />
      <pointLight position={[-2, 3, 2]} intensity={0.5} color="#FFE8D0" />
      <Environment preset="city" />
      <AnimatedMannequin
        position={[0, -0.5, 0]}
        outfitColor={outfit?.color}
        outfitEmissive={outfit?.emissive}
        scale={1.1}
      />
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        minPolarAngle={0.8}
        maxPolarAngle={1.8}
        autoRotate={false}
      />
    </Canvas>
  )
}

export default function TryOnModal() {
  const tryOnOpen = useStore(s => s.tryOnOpen)
  const closeTryOn = useStore(s => s.closeTryOn)
  const tryOnOutfit = useStore(s => s.tryOnOutfit)
  const setTryOnOutfit = useStore(s => s.setTryOnOutfit)
  const addToCart = useStore(s => s.addToCart)
  const triggerCartBadge = useStore(s => s.triggerCartBadge)
  const [addedId, setAddedId] = useState(null)

  if (!tryOnOpen) return null

  const handleAddToCart = () => {
    if (tryOnOutfit) {
      addToCart(tryOnOutfit)
      triggerCartBadge()
      setAddedId(tryOnOutfit.id)
      setTimeout(() => setAddedId(null), 1500)
    }
  }

  return (
    <div
      className="fade-in"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 200,
        background: 'rgba(10,10,20,0.92)',
        display: 'flex',
        flexDirection: 'column',
        backdropFilter: 'blur(16px)',
      }}
    >
      {/* Header */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '20px 32px',
        borderBottom: '1px solid rgba(201,168,76,0.2)',
        flexShrink: 0,
      }}>
        <div>
          <div style={{ fontSize: '10px', color: '#888', letterSpacing: '0.2em', textTransform: 'uppercase', fontFamily: 'Inter, sans-serif', marginBottom: '4px' }}>
            Virtual Try-On
          </div>
          <h2 style={{ fontFamily: 'Playfair Display, serif', color: '#FAF7F2', fontSize: '22px', fontWeight: 600, margin: 0 }}>
            {tryOnOutfit?.name || 'Select an outfit'}
          </h2>
        </div>
        <button
          onClick={closeTryOn}
          style={{
            background: 'rgba(255,255,255,0.06)',
            border: '1px solid rgba(255,255,255,0.12)',
            color: '#FAF7F2',
            width: '40px',
            height: '40px',
            borderRadius: '50%',
            cursor: 'pointer',
            fontSize: '18px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'all 0.2s',
          }}
        >×</button>
      </div>

      {/* Body */}
      <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
        {/* 3D Mannequin */}
        <div style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
          padding: '24px',
        }}>
          <div style={{ width: '100%', maxWidth: '400px', height: '100%', maxHeight: '520px', borderRadius: '16px', overflow: 'hidden', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(201,168,76,0.1)' }}>
            <Suspense fallback={<div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: '#888', fontFamily: 'Inter, sans-serif', fontSize: '13px' }}>Loading 3D preview...</div>}>
              <MannequinPreview outfit={tryOnOutfit} />
            </Suspense>
          </div>
          <p style={{ color: '#666', fontSize: '11px', fontFamily: 'Inter, sans-serif', marginTop: '10px', letterSpacing: '0.08em' }}>
            Drag to rotate
          </p>

          {/* Price + Add to Cart */}
          {tryOnOutfit && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginTop: '16px' }}>
              <span style={{ fontFamily: 'Playfair Display, serif', fontSize: '24px', color: '#C9A84C' }}>
                ${tryOnOutfit.price}
              </span>
              <button
                onClick={handleAddToCart}
                style={{
                  padding: '11px 28px',
                  background: addedId === tryOnOutfit.id
                    ? 'linear-gradient(135deg, #4CAF50, #66BB6A)'
                    : 'linear-gradient(135deg, #C9A84C, #E8C87A)',
                  border: 'none',
                  borderRadius: '6px',
                  color: '#1a1a2e',
                  fontSize: '11px',
                  fontFamily: 'Inter, sans-serif',
                  fontWeight: 700,
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  cursor: 'pointer',
                  transition: 'all 0.3s',
                }}
              >
                {addedId === tryOnOutfit.id ? '✓ Added to Bag' : 'Add to Bag'}
              </button>
            </div>
          )}
        </div>

        {/* Outfit Selector */}
        <div style={{
          width: '320px',
          borderLeft: '1px solid rgba(201,168,76,0.15)',
          overflowY: 'auto',
          padding: '20px',
          flexShrink: 0,
        }}>
          <h3 style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: '10px',
            fontWeight: 600,
            color: '#888',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            marginBottom: '16px',
          }}>
            Choose Outfit
          </h3>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
            {products.map(product => (
              <button
                key={product.id}
                onClick={() => setTryOnOutfit(product)}
                style={{
                  background: 'none',
                  border: tryOnOutfit?.id === product.id
                    ? '2px solid #C9A84C'
                    : '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '10px',
                  cursor: 'pointer',
                  padding: '12px 8px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '8px',
                  transition: 'all 0.15s',
                  transform: tryOnOutfit?.id === product.id ? 'scale(1.03)' : 'scale(1)',
                }}
                onMouseEnter={e => { if (tryOnOutfit?.id !== product.id) e.currentTarget.style.borderColor = 'rgba(201,168,76,0.5)' }}
                onMouseLeave={e => { if (tryOnOutfit?.id !== product.id) e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)' }}
              >
                {/* Color circle */}
                <div style={{
                  width: '42px',
                  height: '42px',
                  borderRadius: '50%',
                  background: product.color,
                  border: `2px solid ${product.emissive || product.color}`,
                  boxShadow: tryOnOutfit?.id === product.id ? `0 0 12px ${product.emissive}66` : 'none',
                }} />
                <span style={{
                  fontSize: '9px',
                  fontFamily: 'Inter, sans-serif',
                  fontWeight: 500,
                  color: tryOnOutfit?.id === product.id ? '#C9A84C' : '#A0A0B8',
                  textAlign: 'center',
                  lineHeight: 1.3,
                  letterSpacing: '0.02em',
                }}>
                  {product.name.split(' ').slice(0, 3).join(' ')}
                </span>
                <span style={{ fontSize: '9px', color: '#C9A84C', fontFamily: 'Inter, sans-serif', fontWeight: 500 }}>
                  ${product.price}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

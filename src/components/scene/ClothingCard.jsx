import { useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Html } from '@react-three/drei'
import useStore from '../../store/useStore'

function Hanger() {
  return (
    <group position={[0, 0.38, 0]}>
      <mesh position={[0, 0.12, 0]}>
        <torusGeometry args={[0.04, 0.011, 8, 14, Math.PI]} />
        <meshStandardMaterial color="#888" metalness={0.9} roughness={0.1} />
      </mesh>
      <mesh position={[0, 0.04, 0]}>
        <cylinderGeometry args={[0.008, 0.008, 0.38, 6]} />
        <meshStandardMaterial color="#aaa" metalness={0.9} roughness={0.1} />
      </mesh>
      <mesh position={[-0.1, -0.02, 0]} rotation={[0, 0, 0.5]}>
        <cylinderGeometry args={[0.006, 0.006, 0.22, 6]} />
        <meshStandardMaterial color="#aaa" metalness={0.9} roughness={0.1} />
      </mesh>
      <mesh position={[0.1, -0.02, 0]} rotation={[0, 0, -0.5]}>
        <cylinderGeometry args={[0.006, 0.006, 0.22, 6]} />
        <meshStandardMaterial color="#aaa" metalness={0.9} roughness={0.1} />
      </mesh>
    </group>
  )
}

function GarmentBody({ product, hovered }) {
  const { color, emissive, garmentShape } = product
  const emissiveIntensity = hovered ? 0.22 : 0.05
  const mat = { color, emissive: emissive || color, emissiveIntensity, roughness: 0.82, metalness: 0.02 }
  const shape = garmentShape || 'jacket'

  if (shape === 'dress') {
    return (
      <group>
        <mesh position={[0, 0.26, 0]} castShadow>
          <boxGeometry args={[0.42, 0.13, 0.065]} />
          <meshStandardMaterial {...mat} />
        </mesh>
        <mesh position={[0, 0.06, 0]} castShadow>
          <boxGeometry args={[0.33, 0.27, 0.065]} />
          <meshStandardMaterial {...mat} />
        </mesh>
        <mesh position={[0, -0.12, 0]} castShadow>
          <boxGeometry args={[0.27, 0.1, 0.06]} />
          <meshStandardMaterial {...mat} />
        </mesh>
        <mesh position={[0, -0.31, 0]} castShadow>
          <boxGeometry args={[0.46, 0.26, 0.055]} />
          <meshStandardMaterial {...mat} />
        </mesh>
        <mesh position={[0, -0.45, 0]}>
          <boxGeometry args={[0.48, 0.02, 0.04]} />
          <meshStandardMaterial color={emissive || '#C9A84C'} roughness={0.25} metalness={0.25} emissive={emissive || '#C9A84C'} emissiveIntensity={0.3} />
        </mesh>
      </group>
    )
  }

  if (shape === 'top') {
    return (
      <group>
        <mesh position={[0, 0.19, 0]} castShadow>
          <boxGeometry args={[0.44, 0.12, 0.065]} />
          <meshStandardMaterial {...mat} />
        </mesh>
        <mesh position={[-0.27, 0.13, 0]} rotation={[0, 0, 0.3]} castShadow>
          <boxGeometry args={[0.17, 0.09, 0.055]} />
          <meshStandardMaterial {...mat} />
        </mesh>
        <mesh position={[0.27, 0.13, 0]} rotation={[0, 0, -0.3]} castShadow>
          <boxGeometry args={[0.17, 0.09, 0.055]} />
          <meshStandardMaterial {...mat} />
        </mesh>
        <mesh position={[0, -0.04, 0]} castShadow>
          <boxGeometry args={[0.36, 0.3, 0.065]} />
          <meshStandardMaterial {...mat} />
        </mesh>
        <mesh position={[0, -0.2, 0]}>
          <boxGeometry args={[0.38, 0.018, 0.04]} />
          <meshStandardMaterial color={emissive || color} roughness={0.3} metalness={0.1} emissive={emissive || color} emissiveIntensity={0.2} />
        </mesh>
      </group>
    )
  }

  if (shape === 'pants') {
    return (
      <group>
        {/* Waistband */}
        <mesh position={[0, 0.22, 0]} castShadow>
          <boxGeometry args={[0.38, 0.1, 0.065]} />
          <meshStandardMaterial {...mat} />
        </mesh>
        {/* Hip section */}
        <mesh position={[0, 0.08, 0]} castShadow>
          <boxGeometry args={[0.34, 0.1, 0.06]} />
          <meshStandardMaterial {...mat} />
        </mesh>
        {/* Left leg */}
        <mesh position={[-0.1, -0.18, 0]} castShadow>
          <boxGeometry args={[0.15, 0.46, 0.062]} />
          <meshStandardMaterial {...mat} />
        </mesh>
        {/* Right leg */}
        <mesh position={[0.1, -0.18, 0]} castShadow>
          <boxGeometry args={[0.15, 0.46, 0.062]} />
          <meshStandardMaterial {...mat} />
        </mesh>
        {/* Belt accent */}
        <mesh position={[0, 0.22, 0.038]}>
          <boxGeometry args={[0.32, 0.025, 0.01]} />
          <meshStandardMaterial color={emissive || '#C9A84C'} metalness={0.6} roughness={0.3} emissive={emissive || color} emissiveIntensity={0.2} />
        </mesh>
      </group>
    )
  }

  // jacket / outerwear (default)
  return (
    <group>
      <mesh position={[0, 0.23, 0]} castShadow>
        <boxGeometry args={[0.5, 0.12, 0.075]} />
        <meshStandardMaterial {...mat} />
      </mesh>
      <mesh position={[-0.3, 0.1, 0]} rotation={[0, 0, 0.2]} castShadow>
        <boxGeometry args={[0.13, 0.3, 0.065]} />
        <meshStandardMaterial {...mat} />
      </mesh>
      <mesh position={[0.3, 0.1, 0]} rotation={[0, 0, -0.2]} castShadow>
        <boxGeometry args={[0.13, 0.3, 0.065]} />
        <meshStandardMaterial {...mat} />
      </mesh>
      <mesh position={[0, -0.08, 0]} castShadow>
        <boxGeometry args={[0.37, 0.44, 0.075]} />
        <meshStandardMaterial {...mat} />
      </mesh>
      <mesh position={[-0.09, 0.12, 0.047]} rotation={[0, 0, 0.26]} castShadow>
        <boxGeometry args={[0.1, 0.23, 0.025]} />
        <meshStandardMaterial color={color} roughness={0.6} metalness={0.03} />
      </mesh>
      <mesh position={[0.09, 0.12, 0.047]} rotation={[0, 0, -0.26]} castShadow>
        <boxGeometry args={[0.1, 0.23, 0.025]} />
        <meshStandardMaterial color={color} roughness={0.6} metalness={0.03} />
      </mesh>
      {[0.08, -0.04, -0.16].map((y, i) => (
        <mesh key={i} position={[0, y, 0.047]}>
          <sphereGeometry args={[0.013, 7, 7]} />
          <meshStandardMaterial color="#C9A84C" metalness={0.88} roughness={0.12} />
        </mesh>
      ))}
    </group>
  )
}

export default function ClothingCard({ product, position }) {
  const ref = useRef()
  const [hovered, setHovered] = useState(false)
  const setSelectedProduct = useStore(s => s.setSelectedProduct)

  useFrame(() => {
    if (!ref.current) return
    const t = hovered ? 1.06 : 1
    ref.current.scale.x += (t - ref.current.scale.x) * 0.1
    ref.current.scale.y += (t - ref.current.scale.y) * 0.1
    ref.current.scale.z += (t - ref.current.scale.z) * 0.1
  })

  return (
    <group
      ref={ref}
      position={position}
      onClick={(e) => { e.stopPropagation(); setSelectedProduct(product) }}
      onPointerOver={() => { setHovered(true); document.body.style.cursor = 'pointer' }}
      onPointerOut={() => { setHovered(false); document.body.style.cursor = 'default' }}
    >
      <Hanger />
      <GarmentBody product={product} hovered={hovered} />

      {/* Price tag */}
      <Html position={[0, -0.58, 0.06]} center distanceFactor={6} zIndexRange={[49, 0]}>
        <div style={{
          background: 'rgba(26,26,46,0.88)',
          color: '#C9A84C',
          fontSize: '10px',
          fontFamily: 'Inter, sans-serif',
          fontWeight: 600,
          padding: '2px 8px',
          borderRadius: '3px',
          whiteSpace: 'nowrap',
          border: '1px solid rgba(201,168,76,0.3)',
          letterSpacing: '0.06em',
          backdropFilter: 'blur(4px)',
        }}>
          ${product.discountedPrice || product.price}
          {product.oldPrice && product.discountedPrice < product.price && (
            <span style={{ marginLeft: 4, textDecoration: 'line-through', color: '#666', fontSize: 9 }}>
              ${product.oldPrice}
            </span>
          )}
        </div>
      </Html>

      {/* Badge */}
      {product.badge && (
        <Html position={[0.25, 0.38, 0.06]} center distanceFactor={6} zIndexRange={[49, 0]}>
          <div style={{
            background: product.badge === 'Sale'
              ? '#dc2626'
              : product.badge === 'Exclusive'
              ? '#0d0d20'
              : '#C9A84C',
            color: product.badge === 'Exclusive' ? '#C9A84C' : '#fff',
            fontSize: '8px',
            fontFamily: 'Inter, sans-serif',
            fontWeight: 700,
            padding: '2px 5px',
            borderRadius: '2px',
            whiteSpace: 'nowrap',
            letterSpacing: '0.8px',
            textTransform: 'uppercase',
            border: product.badge === 'Exclusive' ? '1px solid rgba(201,168,76,0.6)' : 'none',
          }}>
            {product.badge}
          </div>
        </Html>
      )}

      {/* Hover tooltip */}
      {hovered && (
        <Html position={[0, -0.76, 0.06]} center distanceFactor={6} zIndexRange={[49, 0]}>
          <div style={{
            background: 'rgba(26,26,46,0.96)',
            color: '#FAF7F2',
            fontSize: '10px',
            fontFamily: 'Inter, sans-serif',
            padding: '4px 10px',
            borderRadius: '4px',
            whiteSpace: 'nowrap',
            border: '1px solid rgba(201,168,76,0.18)',
            letterSpacing: '0.05em',
            maxWidth: '140px',
            textAlign: 'center',
          }}>
            {product.name}
          </div>
        </Html>
      )}
    </group>
  )
}

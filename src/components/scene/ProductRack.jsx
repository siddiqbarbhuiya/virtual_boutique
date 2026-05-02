import ClothingCard from './ClothingCard'

function RackStructure({ length = 2.8 }) {
  return (
    <group>
      {/* Horizontal bar */}
      <mesh position={[0, 0.4, 0]} castShadow>
        <cylinderGeometry args={[0.025, 0.025, length, 10]} />
        <meshStandardMaterial color="#C9A84C" metalness={0.8} roughness={0.2} />
      </mesh>
      {/* Left stand */}
      <mesh position={[-(length / 2 - 0.05), 0.2, 0]} castShadow>
        <cylinderGeometry args={[0.03, 0.03, 0.4, 8]} />
        <meshStandardMaterial color="#C9A84C" metalness={0.8} roughness={0.2} />
      </mesh>
      {/* Right stand */}
      <mesh position={[(length / 2 - 0.05), 0.2, 0]} castShadow>
        <cylinderGeometry args={[0.03, 0.03, 0.4, 8]} />
        <meshStandardMaterial color="#C9A84C" metalness={0.8} roughness={0.2} />
      </mesh>
      {/* Left foot */}
      <mesh position={[-(length / 2 - 0.05), 0.025, 0]} castShadow>
        <boxGeometry args={[0.35, 0.05, 0.08]} />
        <meshStandardMaterial color="#C9A84C" metalness={0.8} roughness={0.2} />
      </mesh>
      {/* Right foot */}
      <mesh position={[(length / 2 - 0.05), 0.025, 0]} castShadow>
        <boxGeometry args={[0.35, 0.05, 0.08]} />
        <meshStandardMaterial color="#C9A84C" metalness={0.8} roughness={0.2} />
      </mesh>
      {/* End caps */}
      <mesh position={[-(length / 2 - 0.05), 0.41, 0]}>
        <sphereGeometry args={[0.032, 8, 8]} />
        <meshStandardMaterial color="#C9A84C" metalness={0.9} roughness={0.1} />
      </mesh>
      <mesh position={[(length / 2 - 0.05), 0.41, 0]}>
        <sphereGeometry args={[0.032, 8, 8]} />
        <meshStandardMaterial color="#C9A84C" metalness={0.9} roughness={0.1} />
      </mesh>
    </group>
  )
}

export default function ProductRack({ products, position, rotation = [0, 0, 0] }) {
  const count = products.length
  const rackLength = count * 0.48 + 0.2

  return (
    <group position={position} rotation={rotation}>
      <RackStructure length={rackLength} />
      {products.map((product, i) => {
        const x = -(rackLength / 2 - 0.24) + i * 0.48
        return (
          <ClothingCard
            key={product.id}
            product={product}
            position={[x, 0.4, 0]}
          />
        )
      })}
    </group>
  )
}

// Wall-mounted rack that attaches to a wall via two bracket arms
export function WallMountedRack({ products, position, rotation = [0, 0, 0] }) {
  const count = products.length
  const length = Math.max(count * 0.55 + 0.2, 0.9)

  return (
    <group position={position} rotation={rotation}>
      {/* Left wall bracket */}
      <mesh position={[-(length / 2), -0.18, -0.14]} castShadow>
        <boxGeometry args={[0.045, 0.38, 0.28]} />
        <meshStandardMaterial color="#C9A84C" metalness={0.8} roughness={0.2} />
      </mesh>
      {/* Right wall bracket */}
      <mesh position={[(length / 2), -0.18, -0.14]} castShadow>
        <boxGeometry args={[0.045, 0.38, 0.28]} />
        <meshStandardMaterial color="#C9A84C" metalness={0.8} roughness={0.2} />
      </mesh>
      {/* Horizontal bar */}
      <mesh castShadow>
        <cylinderGeometry args={[0.022, 0.022, length, 10]} />
        <meshStandardMaterial color="#C9A84C" metalness={0.85} roughness={0.15} />
      </mesh>
      {/* End caps */}
      <mesh position={[-(length / 2), 0, 0]}>
        <sphereGeometry args={[0.03, 8, 8]} />
        <meshStandardMaterial color="#C9A84C" metalness={0.9} roughness={0.1} />
      </mesh>
      <mesh position={[(length / 2), 0, 0]}>
        <sphereGeometry args={[0.03, 8, 8]} />
        <meshStandardMaterial color="#C9A84C" metalness={0.9} roughness={0.1} />
      </mesh>
      {/* Wall mounting plate (decorative back panel) */}
      <mesh position={[0, -0.05, -0.28]} castShadow>
        <boxGeometry args={[length + 0.15, 0.5, 0.04]} />
        <meshStandardMaterial color="#1a1a2e" roughness={0.5} metalness={0.1} />
      </mesh>
      <mesh position={[0, -0.05, -0.26]}>
        <boxGeometry args={[length + 0.18, 0.53, 0.02]} />
        <meshStandardMaterial color="#C9A84C" metalness={0.7} roughness={0.25} />
      </mesh>
      {/* Products */}
      {products.map((product, i) => {
        const x = count === 1 ? 0 : -(length / 2 - 0.275) + i * 0.55
        return (
          <ClothingCard key={product.id} product={product} position={[x, 0, 0]} />
        )
      })}
    </group>
  )
}

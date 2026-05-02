import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'

function MannequinBody({ outfitColor, outfitEmissive, scale = 1 }) {
  const bodyColor = '#E8DDD0'
  const jointColor = '#D4C9BC'

  return (
    <group scale={[scale, scale, scale]}>
      {/* Base/Stand */}
      <mesh position={[0, 0.05, 0]} castShadow>
        <cylinderGeometry args={[0.25, 0.3, 0.1, 16]} />
        <meshStandardMaterial color="#888" metalness={0.8} roughness={0.2} />
      </mesh>
      {/* Pole */}
      <mesh position={[0, 0.55, 0]} castShadow>
        <cylinderGeometry args={[0.03, 0.03, 1, 8]} />
        <meshStandardMaterial color="#999" metalness={0.8} roughness={0.2} />
      </mesh>
      {/* Hips */}
      <mesh position={[0, 1.1, 0]} castShadow>
        <cylinderGeometry args={[0.18, 0.2, 0.25, 16]} />
        <meshStandardMaterial color={bodyColor} roughness={0.6} />
      </mesh>
      {/* Waist */}
      <mesh position={[0, 1.4, 0]} castShadow>
        <cylinderGeometry args={[0.13, 0.18, 0.2, 16]} />
        <meshStandardMaterial color={bodyColor} roughness={0.6} />
      </mesh>
      {/* Torso */}
      <mesh position={[0, 1.75, 0]} castShadow>
        <cylinderGeometry args={[0.2, 0.14, 0.5, 16]} />
        <meshStandardMaterial color={outfitColor || bodyColor} emissive={outfitColor ? (outfitEmissive || '#000000') : '#000000'} emissiveIntensity={outfitColor ? 0.05 : 0} roughness={0.7} />
      </mesh>
      {/* Chest/Shoulders */}
      <mesh position={[0, 2.1, 0]} castShadow>
        <cylinderGeometry args={[0.22, 0.2, 0.3, 16]} />
        <meshStandardMaterial color={outfitColor || bodyColor} emissive={outfitColor ? (outfitEmissive || '#000000') : '#000000'} emissiveIntensity={outfitColor ? 0.05 : 0} roughness={0.7} />
      </mesh>
      {/* Neck */}
      <mesh position={[0, 2.35, 0]} castShadow>
        <cylinderGeometry args={[0.07, 0.1, 0.2, 8]} />
        <meshStandardMaterial color={bodyColor} roughness={0.6} />
      </mesh>
      {/* Head */}
      <mesh position={[0, 2.65, 0]} castShadow>
        <sphereGeometry args={[0.18, 16, 12]} />
        <meshStandardMaterial color={bodyColor} roughness={0.5} />
      </mesh>
      {/* Left shoulder joint */}
      <mesh position={[-0.27, 2.1, 0]} castShadow>
        <sphereGeometry args={[0.07, 8, 8]} />
        <meshStandardMaterial color={jointColor} roughness={0.5} />
      </mesh>
      {/* Right shoulder joint */}
      <mesh position={[0.27, 2.1, 0]} castShadow>
        <sphereGeometry args={[0.07, 8, 8]} />
        <meshStandardMaterial color={jointColor} roughness={0.5} />
      </mesh>
      {/* Left arm */}
      <mesh position={[-0.35, 1.8, 0]} rotation={[0, 0, 0.3]} castShadow>
        <cylinderGeometry args={[0.055, 0.045, 0.6, 8]} />
        <meshStandardMaterial color={bodyColor} roughness={0.6} />
      </mesh>
      {/* Right arm */}
      <mesh position={[0.35, 1.8, 0]} rotation={[0, 0, -0.3]} castShadow>
        <cylinderGeometry args={[0.055, 0.045, 0.6, 8]} />
        <meshStandardMaterial color={bodyColor} roughness={0.6} />
      </mesh>
      {/* Dress/skirt overlay if outfit */}
      {outfitColor && (
        <mesh position={[0, 1.15, 0]} castShadow>
          <cylinderGeometry args={[0.28, 0.38, 0.8, 16, 1, true]} />
          <meshStandardMaterial color={outfitColor} emissive={outfitEmissive || '#000000'} emissiveIntensity={0.05} roughness={0.8} side={2} />
        </mesh>
      )}
    </group>
  )
}

export function StaticMannequin({ position, rotation, outfitColor, outfitEmissive, scale = 1 }) {
  return (
    <group position={position} rotation={rotation}>
      <MannequinBody outfitColor={outfitColor} outfitEmissive={outfitEmissive} scale={scale} />
    </group>
  )
}

export function AnimatedMannequin({ position, outfitColor, outfitEmissive, scale = 1 }) {
  const ref = useRef()
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.15
    }
  })
  return (
    <group ref={ref} position={position}>
      <MannequinBody outfitColor={outfitColor} outfitEmissive={outfitEmissive} scale={scale} />
    </group>
  )
}

export default MannequinBody

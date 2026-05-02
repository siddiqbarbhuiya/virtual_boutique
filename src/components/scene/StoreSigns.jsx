import { Text } from '@react-three/drei'

// Large illuminated brand marquee on back wall — inspired by full-width brand watermark style
function BrandMarquee() {
  return (
    <group position={[0, 4.05, -8.72]}>
      {/* Dark backing panel */}
      <mesh>
        <boxGeometry args={[8.5, 1.05, 0.09]} />
        <meshStandardMaterial color="#0a0a1a" roughness={0.25} metalness={0.3} />
      </mesh>
      {/* Gold border — top */}
      <mesh position={[0, 0.525, 0]}>
        <boxGeometry args={[8.6, 0.022, 0.07]} />
        <meshStandardMaterial color="#C9A84C" roughness={0.1} metalness={0.95} emissive="#C9A84C" emissiveIntensity={0.8} />
      </mesh>
      {/* Gold border — bottom */}
      <mesh position={[0, -0.525, 0]}>
        <boxGeometry args={[8.6, 0.022, 0.07]} />
        <meshStandardMaterial color="#C9A84C" roughness={0.1} metalness={0.95} emissive="#C9A84C" emissiveIntensity={0.8} />
      </mesh>
      {/* Gold border — left */}
      <mesh position={[-4.3, 0, 0]}>
        <boxGeometry args={[0.022, 1.1, 0.07]} />
        <meshStandardMaterial color="#C9A84C" roughness={0.1} metalness={0.95} emissive="#C9A84C" emissiveIntensity={0.8} />
      </mesh>
      {/* Gold border — right */}
      <mesh position={[4.3, 0, 0]}>
        <boxGeometry args={[0.022, 1.1, 0.07]} />
        <meshStandardMaterial color="#C9A84C" roughness={0.1} metalness={0.95} emissive="#C9A84C" emissiveIntensity={0.8} />
      </mesh>
      {/* Main brand name */}
      <Text
        position={[0, 0.14, 0.06]}
        fontSize={0.48}
        color="#C9A84C"
        fontWeight="bold"
        anchorX="center"
        anchorY="middle"
        letterSpacing={0.22}
      >
        MAISON ÉLITE
      </Text>
      {/* Tagline */}
      <Text
        position={[0, -0.2, 0.06]}
        fontSize={0.095}
        color="#7a7a9a"
        anchorX="center"
        anchorY="middle"
        letterSpacing={0.38}
      >
        PARIS  ·  LUXURY FASHION  ·  EST. 2024
      </Text>
    </group>
  )
}

// Section label with glowing underline
function SectionLabel({ position, rotation = [0, 0, 0], text, lineWidth = 1.0 }) {
  return (
    <group position={position} rotation={rotation}>
      <Text
        fontSize={0.2}
        color="#C9A84C"
        anchorX="center"
        anchorY="middle"
        letterSpacing={0.14}
      >
        {text}
      </Text>
      <mesh position={[0, -0.17, 0]}>
        <boxGeometry args={[lineWidth, 0.016, 0.01]} />
        <meshStandardMaterial color="#C9A84C" emissive="#C9A84C" emissiveIntensity={1.2} />
      </mesh>
    </group>
  )
}

export default function StoreSigns() {
  return (
    <group>
      <BrandMarquee />

      {/* Category section signs */}
      <SectionLabel position={[-5.5, 2.85, -5.25]} rotation={[0, 0.3, 0]} text="DRESSES"   lineWidth={0.95} />
      <SectionLabel position={[0,    2.85, -8.15]}                          text="TOPS"      lineWidth={0.52} />
      <SectionLabel position={[-5.5, 2.85,  1.2]}  rotation={[0, 0.3, 0]} text="OUTERWEAR" lineWidth={1.32} />

      {/* NEW IN plaque */}
      <group position={[7.5, 2.5, -3]}>
        <mesh>
          <boxGeometry args={[1.05, 0.33, 0.045]} />
          <meshStandardMaterial color="#1a1a2e" />
        </mesh>
        <mesh position={[0, 0, 0.025]}>
          <boxGeometry args={[1.08, 0.36, 0.015]} />
          <meshStandardMaterial color="#C9A84C" roughness={0.2} metalness={0.9} />
        </mesh>
        <mesh position={[0, 0, 0.035]}>
          <boxGeometry args={[1.0, 0.29, 0.015]} />
          <meshStandardMaterial color="#1a1a2e" />
        </mesh>
        <Text position={[0, 0, 0.05]} fontSize={0.14} color="#C9A84C" anchorX="center" anchorY="middle" letterSpacing={0.16}>
          NEW IN
        </Text>
      </group>

      {/* SALE plaque */}
      <group position={[7.5, 2.5, 1]}>
        <mesh>
          <boxGeometry args={[0.88, 0.33, 0.045]} />
          <meshStandardMaterial color="#8B0000" />
        </mesh>
        <mesh position={[0, 0, 0.025]}>
          <boxGeometry args={[0.91, 0.36, 0.015]} />
          <meshStandardMaterial color="#ff4444" roughness={0.2} metalness={0.3} />
        </mesh>
        <mesh position={[0, 0, 0.035]}>
          <boxGeometry args={[0.84, 0.29, 0.015]} />
          <meshStandardMaterial color="#8B0000" />
        </mesh>
        <Text position={[0, 0, 0.05]} fontSize={0.14} color="#FFFFFF" anchorX="center" anchorY="middle" letterSpacing={0.16}>
          SALE
        </Text>
      </group>

      {/* FITTING ROOM plaque */}
      <group position={[-9.5, 2.6, 3.5]}>
        <mesh>
          <boxGeometry args={[1.45, 0.33, 0.045]} />
          <meshStandardMaterial color="#1a1a2e" />
        </mesh>
        <mesh position={[0, 0, 0.025]}>
          <boxGeometry args={[1.48, 0.36, 0.015]} />
          <meshStandardMaterial color="#C9A84C" roughness={0.2} metalness={0.9} />
        </mesh>
        <mesh position={[0, 0, 0.035]}>
          <boxGeometry args={[1.41, 0.29, 0.015]} />
          <meshStandardMaterial color="#1a1a2e" />
        </mesh>
        <Text position={[0, 0, 0.05]} fontSize={0.12} color="#C9A84C" anchorX="center" anchorY="middle" letterSpacing={0.12}>
          FITTING ROOM
        </Text>
      </group>
    </group>
  )
}

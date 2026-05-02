import { useRef } from 'react'
import { MeshPhysicalMaterial } from 'three'

function WoodFloor() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
      <planeGeometry args={[22, 18]} />
      <meshStandardMaterial color="#C8A878" roughness={0.3} metalness={0.05} />
    </mesh>
  )
}

function Rug() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]} receiveShadow>
      <planeGeometry args={[7, 5]} />
      <meshStandardMaterial color="#4A1942" roughness={0.9} />
    </mesh>
  )
}

function Ceiling() {
  return (
    <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 5, 0]}>
      <planeGeometry args={[22, 18]} />
      <meshStandardMaterial color="#F7F3EE" roughness={0.8} />
    </mesh>
  )
}

function BackWall() {
  return (
    <group position={[0, 2.5, -9]}>
      <mesh receiveShadow>
        <boxGeometry args={[22, 5, 0.15]} />
        <meshStandardMaterial color="#1a1a2e" roughness={0.6} />
      </mesh>
      {/* Decorative panels */}
      {[-4, -1.5, 1, 3.5].map((x, i) => (
        <mesh key={i} position={[x, 0, 0.1]}>
          <boxGeometry args={[2, 4, 0.05]} />
          <meshStandardMaterial color="#24244e" roughness={0.4} metalness={0.1} />
        </mesh>
      ))}
      {/* Gold trim lines */}
      {[-4, -1.5, 1, 3.5].map((x, i) => (
        <mesh key={`trim-${i}`} position={[x, 0, 0.16]}>
          <boxGeometry args={[2.05, 4.05, 0.02]} />
          <meshStandardMaterial color="#C9A84C" roughness={0.2} metalness={0.8} />
        </mesh>
      ))}
    </group>
  )
}

function LeftWall() {
  return (
    <group position={[-11, 2.5, 0]}>
      <mesh receiveShadow>
        <boxGeometry args={[0.15, 5, 18]} />
        <meshStandardMaterial color="#F5F0EB" roughness={0.7} />
      </mesh>
      {/* Mirror panel */}
      <mesh position={[0.1, 0.5, -2]}>
        <boxGeometry args={[0.05, 3.5, 2.5]} />
        <meshPhysicalMaterial
          color="#E8E0D8"
          roughness={0}
          metalness={1}
          reflectivity={1}
        />
      </mesh>
      {/* Mirror frame */}
      <mesh position={[0.08, 0.5, -2]}>
        <boxGeometry args={[0.08, 3.7, 2.7]} />
        <meshStandardMaterial color="#C9A84C" roughness={0.2} metalness={0.9} />
      </mesh>
    </group>
  )
}

function RightWall() {
  return (
    <group position={[11, 2.5, 0]}>
      <mesh receiveShadow>
        <boxGeometry args={[0.15, 5, 18]} />
        <meshStandardMaterial color="#F5F0EB" roughness={0.7} />
      </mesh>
      {/* Window glow */}
      <mesh position={[-0.1, 0.3, 1]}>
        <boxGeometry args={[0.08, 3, 3.5]} />
        <meshStandardMaterial color="#FFF8E7" emissive="#FFF8E7" emissiveIntensity={0.6} roughness={1} />
      </mesh>
      {/* Window frame */}
      <mesh position={[-0.12, 0.3, 1]}>
        <boxGeometry args={[0.1, 3.2, 3.7]} />
        <meshStandardMaterial color="#FFFFFF" roughness={0.5} />
      </mesh>
    </group>
  )
}

function FrontWall() {
  return (
    <group position={[0, 2.5, 9]}>
      <mesh>
        <boxGeometry args={[22, 5, 0.15]} />
        <meshStandardMaterial color="#F5F0EB" roughness={0.7} />
      </mesh>
    </group>
  )
}

function BaseMolding() {
  const positions = [
    [0, 0.1, -8.95, 22, 0.2, 0.1, 0],
    [0, 0.1, 8.95, 22, 0.2, 0.1, 0],
    [-10.95, 0.1, 0, 0.1, 0.2, 18, 0],
    [10.95, 0.1, 0, 0.1, 0.2, 18, 0],
  ]
  return (
    <group>
      {positions.map(([x, y, z, w, h, d], i) => (
        <mesh key={i} position={[x, y, z]}>
          <boxGeometry args={[w, h, d]} />
          <meshStandardMaterial color="#C9A84C" roughness={0.2} metalness={0.7} />
        </mesh>
      ))}
    </group>
  )
}

// Ceiling track rails above each product section
function CeilingTracks() {
  const trackMat = { color: '#111120', metalness: 0.85, roughness: 0.15 }
  return (
    <group>
      {/* Dresses section rail */}
      <mesh position={[-5.2, 4.92, -4]} rotation={[0, 0.3, 0]}>
        <boxGeometry args={[2.2, 0.055, 0.055]} />
        <meshStandardMaterial {...trackMat} />
      </mesh>
      {/* Tops section rail */}
      <mesh position={[0.5, 4.92, -7.9]}>
        <boxGeometry args={[2.8, 0.055, 0.055]} />
        <meshStandardMaterial {...trackMat} />
      </mesh>
      {/* Outerwear section rail */}
      <mesh position={[-5.2, 4.92, 1.2]} rotation={[0, 0.3, 0]}>
        <boxGeometry args={[2.2, 0.055, 0.055]} />
        <meshStandardMaterial {...trackMat} />
      </mesh>
      {/* Mannequin area rail */}
      <mesh position={[6.2, 4.92, -1.5]}>
        <boxGeometry args={[3.2, 0.055, 0.055]} />
        <meshStandardMaterial {...trackMat} />
      </mesh>
    </group>
  )
}

export default function StoreRoom() {
  return (
    <group>
      <WoodFloor />
      <Rug />
      <Ceiling />
      <CeilingTracks />
      <BackWall />
      <LeftWall />
      <RightWall />
      <FrontWall />
      <BaseMolding />
    </group>
  )
}

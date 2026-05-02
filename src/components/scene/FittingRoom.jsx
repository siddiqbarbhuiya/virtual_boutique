import { StaticMannequin } from './Mannequin'
import useStore from '../../store/useStore'

function Curtain({ position, color = '#2a1a3a' }) {
  return (
    <group position={position}>
      <mesh castShadow>
        <boxGeometry args={[0.08, 3.2, 1.5]} />
        <meshStandardMaterial color={color} roughness={0.9} side={2} />
      </mesh>
      {/* Curtain rod */}
      <mesh position={[0, 1.65, 0]}>
        <cylinderGeometry args={[0.02, 0.02, 1.6, 8]} />
        <meshStandardMaterial color="#888" metalness={0.8} roughness={0.2} />
      </mesh>
      {/* Rod finial */}
      <mesh position={[0, 1.65, 0.82]}>
        <sphereGeometry args={[0.035, 8, 8]} />
        <meshStandardMaterial color="#C9A84C" metalness={0.9} roughness={0.1} />
      </mesh>
      <mesh position={[0, 1.65, -0.82]}>
        <sphereGeometry args={[0.035, 8, 8]} />
        <meshStandardMaterial color="#C9A84C" metalness={0.9} roughness={0.1} />
      </mesh>
    </group>
  )
}

export default function FittingRoom() {
  const tryOnOutfit = useStore(s => s.tryOnOutfit)

  return (
    <group position={[-8, 0, 4]}>
      {/* Back wall of fitting room */}
      <mesh position={[0, 2.5, -1.8]}>
        <boxGeometry args={[3.5, 5, 0.1]} />
        <meshStandardMaterial color="#F0EBE3" roughness={0.7} />
      </mesh>
      {/* Side walls */}
      <mesh position={[-1.75, 2.5, 0]}>
        <boxGeometry args={[0.1, 5, 3.5]} />
        <meshStandardMaterial color="#F0EBE3" roughness={0.7} />
      </mesh>
      <mesh position={[1.75, 2.5, 0]}>
        <boxGeometry args={[0.1, 5, 3.5]} />
        <meshStandardMaterial color="#F0EBE3" roughness={0.7} />
      </mesh>
      {/* Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
        <planeGeometry args={[3.5, 3.5]} />
        <meshStandardMaterial color="#EAE0D5" roughness={0.4} />
      </mesh>
      {/* Small mirror on back wall */}
      <mesh position={[0, 2.2, -1.74]}>
        <boxGeometry args={[1.2, 2.8, 0.04]} />
        <meshPhysicalMaterial color="#E0D8D0" roughness={0} metalness={1} reflectivity={1} />
      </mesh>
      {/* Mirror frame */}
      <mesh position={[0, 2.2, -1.72]}>
        <boxGeometry args={[1.35, 2.95, 0.05]} />
        <meshStandardMaterial color="#C9A84C" roughness={0.2} metalness={0.9} />
      </mesh>
      {/* Curtains */}
      <Curtain position={[-1.6, 1.6, 1.7]} />
      <Curtain position={[1.6, 1.6, 1.7]} />
      {/* Seat bench */}
      <mesh position={[0, 0.25, -1.2]} castShadow>
        <boxGeometry args={[1.8, 0.12, 0.45]} />
        <meshStandardMaterial color="#8B6F5E" roughness={0.8} />
      </mesh>
      <mesh position={[-0.85, 0.12, -1.2]} castShadow>
        <boxGeometry args={[0.08, 0.22, 0.4]} />
        <meshStandardMaterial color="#6A5044" roughness={0.7} />
      </mesh>
      <mesh position={[0.85, 0.12, -1.2]} castShadow>
        <boxGeometry args={[0.08, 0.22, 0.4]} />
        <meshStandardMaterial color="#6A5044" roughness={0.7} />
      </mesh>
      {/* Mannequin showing outfit */}
      <StaticMannequin
        position={[0.6, 0, -0.8]}
        rotation={[0, -0.3, 0]}
        outfitColor={tryOnOutfit?.color}
        outfitEmissive={tryOnOutfit?.emissive}
        scale={0.9}
      />
    </group>
  )
}

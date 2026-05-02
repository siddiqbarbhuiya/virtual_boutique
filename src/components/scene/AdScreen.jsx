import { useState, useEffect } from 'react'
import { useVideoTexture, Html } from '@react-three/drei'
import { RepeatWrapping } from 'three'

const VIDEO_URL = 'https://resource.flexclip.com/templates/video/720p/ai-fashion-clothing-business-product-ad-tvc.mp4?v=1.1.4.3.7'

// Right wall: group at [11, 2.5, 0], box [0.15, 5, 18] → inner face x≈10.925
// Wall full span: z=-9 to z=9 (18 units), y=0 to y=5
// Screen fills wall: 17.6 wide (z, ±8.8 from center) × 4.7 tall (y, 0.2 to 4.9)
// Rotation [0, -π/2, 0]: local +Z → world -X (faces store interior)
const SCREEN_W = 17.6
const SCREEN_H = 4.7
const CENTER_Y = 2.55  // (0.2 + 4.9) / 2, clears base molding at y≈0.2

function AdScreenContent() {
  const [muted, setMuted] = useState(true)
  const [hovered, setHovered] = useState(false)

  const texture = useVideoTexture(VIDEO_URL, {
    muted: true,
    loop: true,
    start: true,
    crossOrigin: 'anonymous',
  })

  // Horizontal flip: plane facing -X inverts left-right UV mapping
  useEffect(() => {
    if (texture) {
      texture.wrapS = RepeatWrapping
      texture.repeat.x = -1
      texture.offset.x = 1
    }
  }, [texture])

  const toggleMute = () => {
    if (texture.image) {
      texture.image.muted = !texture.image.muted
      setMuted(texture.image.muted)
    }
  }

  return (
    <group position={[10.88, CENTER_Y, 0]} rotation={[0, -Math.PI / 2, 0]}>
      {/* Thin dark bezel — 0.05 border on each edge */}
      <mesh>
        <boxGeometry args={[SCREEN_W + 0.1, SCREEN_H + 0.1, 0.1]} />
        <meshStandardMaterial color="#0a0a18" metalness={0.9} roughness={0.1} />
      </mesh>
      {/* Full-wall video screen */}
      <mesh
        position={[0, 0, 0.06]}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <planeGeometry args={[SCREEN_W, SCREEN_H]} />
        <meshBasicMaterial map={texture} />
      </mesh>
      {/* Mute toggle — bottom-right, visible on hover */}
      {hovered && (
        <Html position={[SCREEN_W / 2 - 0.5, -SCREEN_H / 2 + 0.3, 0.07]} transform occlude>
          <button
            onClick={toggleMute}
            style={{
              background: 'rgba(10,10,26,0.9)',
              border: '1px solid rgba(201,168,76,0.6)',
              color: '#C9A84C',
              padding: '5px 14px',
              borderRadius: '4px',
              cursor: 'pointer',
              fontFamily: 'Inter, sans-serif',
              fontSize: '12px',
              letterSpacing: '0.06em',
              whiteSpace: 'nowrap',
            }}
          >
            {muted ? '🔇 Unmute' : '🔊 Mute'}
          </button>
        </Html>
      )}
    </group>
  )
}

export default function AdScreen() {
  return <AdScreenContent />
}

import { useRef, useEffect, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { OrbitControls, Environment, Html } from '@react-three/drei'
import { Vector3, Object3D } from 'three'
import StoreRoom from './StoreRoom'
import ProductRack, { WallMountedRack } from './ProductRack'
import { StaticMannequin, AnimatedMannequin } from './Mannequin'
import FittingRoom from './FittingRoom'
import StoreSigns from './StoreSigns'
import AdScreen from './AdScreen'
import useStore from '../../store/useStore'
import { products } from '../../data/products'

const womenProducts = products.filter(p => p.category === 'Women')
const menProducts   = products.filter(p => p.category === 'Men')
const kidsProducts  = products.filter(p => p.category === 'Kids')

// Split women's 14 items across two racks
const womenRack1 = womenProducts.slice(0, 7)
const womenRack2 = womenProducts.slice(7)

const CAM_PRESETS = {
  All:    { pos: [2,   2.5,  6],   look: [0,    1.5,  0]    },
  Women:  { pos: [-3,  2.4, -1],   look: [-5.5, 1.5, -1]    },
  Men:    { pos: [2,   2.4, -5],   look: [0,    1.5, -7.5]   },
  Kids:   { pos: [5.5, 2.4, -6],   look: [5.5,  1.5, -8.5]  },
}

const BOUNDS = { xMin: -9.8, xMax: 9.8, yMin: 0.5, yMax: 4.6, zMin: -8.0, zMax: 8.2 }

function BoundsEnforcer() {
  const { camera } = useThree()
  const controls = useThree(s => s.controls)

  useFrame(() => {
    if (!controls) return
    const p = camera.position
    const cx = Math.max(BOUNDS.xMin, Math.min(BOUNDS.xMax, p.x))
    const cy = Math.max(BOUNDS.yMin, Math.min(BOUNDS.yMax, p.y))
    const cz = Math.max(BOUNDS.zMin, Math.min(BOUNDS.zMax, p.z))
    let dirty = cx !== p.x || cy !== p.y || cz !== p.z
    if (dirty) camera.position.set(cx, cy, cz)

    const t = controls.target
    const tx = Math.max(-9,  Math.min(9,  t.x))
    const ty = Math.max(0,   Math.min(3,  t.y))
    const tz = Math.max(-8,  Math.min(8,  t.z))
    if (tx !== t.x || ty !== t.y || tz !== t.z) {
      controls.target.set(tx, ty, tz)
      dirty = true
    }
    if (dirty) controls.update()
  })

  return null
}

function CameraNavigator() {
  const { camera } = useThree()
  const controls = useThree(s => s.controls)
  const selectedProduct = useStore(s => s.selectedProduct)
  const categoryFilter  = useStore(s => s.categoryFilter)
  const cameraTarget    = useStore(s => s.cameraTarget)

  const navigating  = useRef(false)
  const targetPos   = useRef(new Vector3(2, 2.5, 6))
  const targetLook  = useRef(new Vector3(0, 1.5, 0))

  // Respond to category filter / product selection
  useEffect(() => {
    const preset = selectedProduct
      ? CAM_PRESETS[selectedProduct.category]
      : (CAM_PRESETS[categoryFilter] || CAM_PRESETS.All)
    if (!preset) return
    targetPos.current.set(...preset.pos)
    targetLook.current.set(...preset.look)
    navigating.current = true
  }, [selectedProduct, categoryFilter])

  // Respond to explicit navigation hotspot clicks
  useEffect(() => {
    if (!cameraTarget) return
    targetPos.current.set(...cameraTarget.pos)
    targetLook.current.set(...cameraTarget.look)
    navigating.current = true
  }, [cameraTarget])

  useFrame(() => {
    if (!navigating.current || !controls) return
    camera.position.lerp(targetPos.current, 0.07)
    controls.target.lerp(targetLook.current, 0.07)
    controls.update()
    if (camera.position.distanceTo(targetPos.current) < 0.08) {
      navigating.current = false
    }
  })

  return null
}

// Ceiling spotlight with explicit scene-graph target
function CeilingSpot({ position, targetPosition, intensity = 55, angle = 0.38, color = '#FFF5E0' }) {
  const lightRef  = useRef()
  const targetObj = useRef(new Object3D())

  useEffect(() => {
    targetObj.current.position.set(...targetPosition)
    targetObj.current.updateMatrixWorld()
    if (lightRef.current) lightRef.current.target = targetObj.current
  })

  return (
    <>
      <spotLight
        ref={lightRef}
        position={position}
        angle={angle}
        penumbra={0.45}
        intensity={intensity}
        color={color}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      <primitive object={targetObj.current} />
    </>
  )
}

function LightFixture({ position }) {
  return (
    <group position={position}>
      <mesh>
        <cylinderGeometry args={[0.055, 0.09, 0.1, 8]} />
        <meshStandardMaterial color="#1c1c2e" metalness={0.85} roughness={0.15} />
      </mesh>
      <mesh position={[0, -0.055, 0]}>
        <circleGeometry args={[0.06, 8]} />
        <meshStandardMaterial color="#FFF5C8" emissive="#FFF5C8" emissiveIntensity={5} />
      </mesh>
    </group>
  )
}

function Lights() {
  return (
    <>
      <ambientLight intensity={0.3} color="#FFF5E8" />
      <directionalLight
        position={[5, 8, 2]}
        intensity={0.7}
        color="#FFF8F0"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-far={35}
        shadow-camera-left={-14}
        shadow-camera-right={14}
        shadow-camera-top={12}
        shadow-camera-bottom={-12}
      />
      <pointLight position={[9, 3, 1]} intensity={1.2} color="#FFFAF0" distance={10} decay={1.5} />

      {/* Women Rack 1 (left wall, back) */}
      <CeilingSpot position={[-5.5, 4.9, -4]}   targetPosition={[-5.5, 0, -4]}   intensity={65} />
      <CeilingSpot position={[-4.5, 4.9, -3.5]} targetPosition={[-4.5, 0, -3.5]} intensity={45} />
      {/* Women Rack 2 (left wall, front) */}
      <CeilingSpot position={[-5.5, 4.9,  1]}   targetPosition={[-5.5, 0,  1]}   intensity={65} />
      <CeilingSpot position={[-4.5, 4.9,  1.5]} targetPosition={[-4.5, 0,  1.5]} intensity={40} />
      {/* Men Rack (back center) */}
      <CeilingSpot position={[0,    4.9, -8]}   targetPosition={[0,    0, -7.5]} intensity={65} />
      <CeilingSpot position={[1,    4.9, -7.5]} targetPosition={[1,    0, -7.5]} intensity={40} />
      {/* Kids wall shelf (back right) */}
      <CeilingSpot position={[5.5,  4.9, -7.5]} targetPosition={[5.5,  0, -8.5]} intensity={50} />
      {/* Mannequin area */}
      <CeilingSpot position={[5.5,  4.9, -2]}   targetPosition={[5.5,  0, -2]}   intensity={55} color="#FFF8F0" />
      <CeilingSpot position={[7,    4.9, -4]}    targetPosition={[7,    0, -4]}   intensity={45} color="#FFF8F0" />

      {/* Visible fixtures */}
      <LightFixture position={[-5.5, 4.92, -4]}   />
      <LightFixture position={[-4.5, 4.92, -3.5]} />
      <LightFixture position={[-5.5, 4.92,  1]}   />
      <LightFixture position={[-4.5, 4.92,  1.5]} />
      <LightFixture position={[0,    4.92, -8]}   />
      <LightFixture position={[1,    4.92, -7.5]} />
      <LightFixture position={[5.5,  4.92, -7.5]} />
      <LightFixture position={[5.5,  4.92, -2]}   />
      <LightFixture position={[7,    4.92, -4]}   />
    </>
  )
}

// Glowing floor disc — click to fly camera to a rack zone
function NavigationHotspot({ position, label, cameraPos, lookAt }) {
  const [hovered, setHovered] = useState(false)
  const setCameraTarget = useStore(s => s.setCameraTarget)
  const outerRef = useRef()
  const innerRef = useRef()

  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    const pulse = 0.35 + 0.25 * Math.sin(t * 2.2)
    if (outerRef.current) {
      outerRef.current.material.emissiveIntensity = hovered ? 1.4 : pulse
      outerRef.current.material.opacity = hovered ? 0.95 : 0.45 + 0.15 * Math.sin(t * 2.2)
    }
    if (innerRef.current) {
      innerRef.current.material.emissiveIntensity = hovered ? 1.8 : pulse * 1.4
      innerRef.current.material.opacity = hovered ? 0.9 : 0.4 + 0.2 * Math.sin(t * 2.6)
    }
  })

  const handleClick = (e) => {
    e.stopPropagation()
    setCameraTarget({ pos: cameraPos, look: lookAt })
  }

  return (
    <group position={position}>
      {/* Outer pulsing ring */}
      <mesh
        ref={outerRef}
        rotation={[-Math.PI / 2, 0, 0]}
        onClick={handleClick}
        onPointerOver={() => { setHovered(true); document.body.style.cursor = 'pointer' }}
        onPointerOut={() => { setHovered(false); document.body.style.cursor = 'default' }}
      >
        <ringGeometry args={[0.26, 0.42, 32]} />
        <meshStandardMaterial
          color="#C9A84C"
          emissive="#C9A84C"
          emissiveIntensity={0.5}
          transparent
          opacity={0.6}
          depthWrite={false}
        />
      </mesh>
      {/* Inner filled circle */}
      <mesh
        ref={innerRef}
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0.001, 0]}
        onClick={handleClick}
        onPointerOver={() => { setHovered(true); document.body.style.cursor = 'pointer' }}
        onPointerOut={() => { setHovered(false); document.body.style.cursor = 'default' }}
      >
        <circleGeometry args={[0.14, 24]} />
        <meshStandardMaterial
          color="#C9A84C"
          emissive="#C9A84C"
          emissiveIntensity={0.9}
          transparent
          opacity={0.55}
          depthWrite={false}
        />
      </mesh>
      {/* Label on hover */}
      {hovered && (
        <Html position={[0, 0.55, 0]} center zIndexRange={[50, 0]}>
          <div style={{
            color: '#C9A84C',
            fontSize: '10px',
            fontFamily: 'Inter, sans-serif',
            fontWeight: 700,
            whiteSpace: 'nowrap',
            background: 'rgba(8,8,22,0.88)',
            padding: '4px 12px',
            borderRadius: '20px',
            border: '1px solid rgba(201,168,76,0.4)',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            pointerEvents: 'none',
            boxShadow: '0 0 12px rgba(201,168,76,0.25)',
          }}>
            ↑ {label}
          </div>
        </Html>
      )}
    </group>
  )
}

function SceneContent() {
  return (
    <>
      <Lights />
      <CameraNavigator />
      <BoundsEnforcer />
      <StoreRoom />
      <StoreSigns />
      <AdScreen />

      {/* ── Women — two racks on left wall ─────────────────────── */}
      <ProductRack products={womenRack1} position={[-5.5, 1.35, -4]}  rotation={[0, 0.3, 0]} />
      <ProductRack products={womenRack2} position={[-5.5, 1.35,  2]}  rotation={[0, 0.3, 0]} />

      {/* ── Men — rack at back center ───────────────────────────── */}
      <ProductRack products={menProducts} position={[0, 1.35, -7.5]} />

      {/* ── Kids — wall-mounted shelf on back wall right side ────── */}
      <WallMountedRack products={kidsProducts} position={[5.5, 2.5, -8.55]} rotation={[0, 0, 0]} />

      {/* ── Mannequins ──────────────────────────────────────────── */}
      <AnimatedMannequin
        position={[5, 0, -2]}
        outfitColor={womenProducts[6].color}
        outfitEmissive={womenProducts[6].emissive}
        scale={1}
      />
      <StaticMannequin
        position={[7, 0, -4]}
        rotation={[0, -0.5, 0]}
        outfitColor={womenProducts[4].color}
        outfitEmissive={womenProducts[4].emissive}
        scale={1}
      />
      <StaticMannequin
        position={[6.5, 0, 1]}
        rotation={[0, 0.4, 0]}
        outfitColor={menProducts[0].color}
        outfitEmissive={menProducts[0].emissive}
        scale={1}
      />

      {/* ── Navigation Hotspots ─────────────────────────────────── */}
      {/* Women Rack 1 */}
      <NavigationHotspot
        position={[-4, 0.02, -3.5]}
        label="Women · Rack 1"
        cameraPos={[-3.2, 1.75, -2.2]}
        lookAt={[-5.5, 1.5, -4]}
      />
      {/* Women Rack 2 */}
      <NavigationHotspot
        position={[-4, 0.02, 2.5]}
        label="Women · Rack 2"
        cameraPos={[-3.2, 1.75, 3.8]}
        lookAt={[-5.5, 1.5, 2]}
      />
      {/* Men Rack */}
      <NavigationHotspot
        position={[0.5, 0.02, -6.2]}
        label="Men's Collection"
        cameraPos={[1.5, 1.75, -5.0]}
        lookAt={[0, 1.5, -7.5]}
      />
      {/* Kids Shelf */}
      <NavigationHotspot
        position={[4.5, 0.02, -7.0]}
        label="Kids"
        cameraPos={[4.5, 2.0, -6.2]}
        lookAt={[5.5, 1.8, -8.5]}
      />
      {/* Return to entrance */}
      <NavigationHotspot
        position={[1, 0.02, 3.5]}
        label="Entrance View"
        cameraPos={[2, 2.5, 6]}
        lookAt={[0, 1.5, 0]}
      />

      <FittingRoom />
    </>
  )
}

export default function BoutiqueScene() {
  return (
    <Canvas
      shadows
      camera={{ position: [2, 2.5, 6], fov: 60, near: 0.1, far: 100 }}
      style={{ width: '100%', height: '100%' }}
      gl={{ antialias: true, toneMapping: 4, toneMappingExposure: 1.0 }}
    >
      <Environment preset="city" />
      <SceneContent />
      <OrbitControls
        makeDefault
        target={[0, 1.5, 0]}
        minPolarAngle={0.15}
        maxPolarAngle={Math.PI / 2.05}
        minDistance={1.5}
        maxDistance={10}
        minAzimuthAngle={-Math.PI * 0.7}
        maxAzimuthAngle={Math.PI * 0.7}
        enablePan={false}
        rotateSpeed={0.6}
        zoomSpeed={0.8}
      />
    </Canvas>
  )
}

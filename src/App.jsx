import { Suspense, useEffect, useRef, useState } from 'react'
import BoutiqueScene from './components/scene/BoutiqueScene'
import Header from './components/ui/Header'
import ProductPanel from './components/ui/ProductPanel'
import TryOnModal from './components/ui/TryOnModal'
import CartDrawer from './components/ui/CartDrawer'
import CheckoutModal from './components/ui/CheckoutModal'

function LoadingScreen() {
  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      background: '#1a1a2e',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '20px',
      zIndex: 999,
    }}>
      <div style={{
        fontFamily: 'Playfair Display, serif',
        fontSize: '28px',
        fontWeight: 700,
        color: '#C9A84C',
        letterSpacing: '0.15em',
      }}>
        MAISON ÉLITE
      </div>
      <div style={{
        width: '200px',
        height: '1px',
        background: 'rgba(201,168,76,0.2)',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute',
          left: '-100%',
          top: 0,
          width: '100%',
          height: '100%',
          background: 'linear-gradient(90deg, transparent, #C9A84C, transparent)',
          animation: 'shimmer 1.2s ease-in-out infinite',
        }} />
      </div>
      <p style={{
        fontFamily: 'Inter, sans-serif',
        fontSize: '11px',
        color: '#555',
        letterSpacing: '0.2em',
        textTransform: 'uppercase',
      }}>
        Preparing your boutique...
      </p>
      <style>{`
        @keyframes shimmer {
          0% { left: -100%; }
          100% { left: 100%; }
        }
      `}</style>
    </div>
  )
}

// Large brand watermark — like the together.ai footer style
function BrandWatermark() {
  return (
    <div style={{
      position: 'absolute',
      bottom: 0,
      left: '50%',
      transform: 'translateX(-50%)',
      zIndex: 5,
      pointerEvents: 'none',
      userSelect: 'none',
      fontFamily: 'Playfair Display, serif',
      fontSize: 'clamp(56px, 11vw, 185px)',
      fontWeight: 700,
      color: 'rgba(201,168,76,0.048)',
      letterSpacing: '0.13em',
      whiteSpace: 'nowrap',
      lineHeight: 0.85,
      overflow: 'hidden',
    }}>
      MAISON ÉLITE
    </div>
  )
}

function HintOverlay() {
  return (
    <div style={{
      position: 'absolute',
      bottom: '28px',
      left: '50%',
      transform: 'translateX(-50%)',
      display: 'flex',
      gap: '16px',
      zIndex: 50,
      pointerEvents: 'none',
    }}>
      {[
        { icon: '⊙', text: 'Drag to orbit' },
        { icon: '+', text: 'Scroll to zoom' },
        { icon: '◈', text: 'Click to select' },
        { icon: '⬡', text: 'Tap markers to navigate' },
      ].map(({ icon, text }) => (
        <div key={text} style={{
          display: 'flex',
          alignItems: 'center',
          gap: '7px',
          padding: '5px 13px',
          background: 'rgba(10,10,26,0.65)',
          border: '1px solid rgba(201,168,76,0.18)',
          borderRadius: '24px',
          backdropFilter: 'blur(12px)',
        }}>
          <span style={{ fontSize: '11px', color: '#C9A84C', fontFamily: 'monospace' }}>{icon}</span>
          <span style={{ color: '#9090b0', fontFamily: 'Inter, sans-serif', fontSize: '10px', letterSpacing: '0.1em', whiteSpace: 'nowrap' }}>{text}</span>
        </div>
      ))}
    </div>
  )
}

const TRACKS = [
  '/music/the_mountain-relaxing-492810.mp3',
  '/music/atlasaudio-piano-relaxing-510242.mp3',
]

function MusicControl({ playing, onToggle }) {
  return (
    <button
      onClick={onToggle}
      title={playing ? 'Pause music' : 'Play music'}
      style={{
        position: 'fixed',
        bottom: '28px',
        left: '28px',
        zIndex: 100,
        display: 'flex',
        alignItems: 'center',
        gap: '7px',
        padding: '5px 14px',
        background: 'rgba(10,10,26,0.72)',
        border: `1px solid rgba(201,168,76,${playing ? '0.55' : '0.2'})`,
        borderRadius: '24px',
        backdropFilter: 'blur(12px)',
        cursor: 'pointer',
        outline: 'none',
        transition: 'border-color 0.25s',
      }}
    >
      <span style={{ fontSize: '13px', color: playing ? '#C9A84C' : '#555', lineHeight: 1 }}>
        {playing ? '♫' : '♪'}
      </span>
      <span style={{
        fontFamily: 'Inter, sans-serif',
        fontSize: '10px',
        letterSpacing: '0.12em',
        textTransform: 'uppercase',
        color: playing ? '#C9A84C' : '#555',
        whiteSpace: 'nowrap',
      }}>
        {playing ? 'Music On' : 'Music Off'}
      </span>
    </button>
  )
}

export default function App() {
  const audioRef      = useRef(null)
  const trackIndexRef = useRef(0)
  const firstPlayRef  = useRef(null)
  const [musicPlaying, setMusicPlaying] = useState(false)

  useEffect(() => {
    const audio = new Audio(TRACKS[0])
    audio.volume = 0.15
    audioRef.current = audio

    const playNext = () => {
      trackIndexRef.current = (trackIndexRef.current + 1) % TRACKS.length
      audio.src = TRACKS[trackIndexRef.current]
      audio.play().catch(() => {})
    }
    audio.addEventListener('ended', playNext)

    const firstPlay = () => {
      audio.play().then(() => setMusicPlaying(true)).catch(() => {})
      window.removeEventListener('pointerdown', firstPlay)
      firstPlayRef.current = null
    }
    firstPlayRef.current = firstPlay
    window.addEventListener('pointerdown', firstPlay)

    return () => {
      audio.removeEventListener('ended', playNext)
      if (firstPlayRef.current) window.removeEventListener('pointerdown', firstPlayRef.current)
      audio.pause()
    }
  }, [])

  const toggleMusic = () => {
    const audio = audioRef.current
    if (!audio) return
    // Cancel the auto-start listener — user is taking manual control
    if (firstPlayRef.current) {
      window.removeEventListener('pointerdown', firstPlayRef.current)
      firstPlayRef.current = null
    }
    if (audio.paused) {
      audio.play().then(() => setMusicPlaying(true)).catch(() => {})
    } else {
      audio.pause()
      setMusicPlaying(false)
    }
  }

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', overflow: 'hidden', background: '#0d0d1a' }}>
      <BrandWatermark />
      <Suspense fallback={<LoadingScreen />}>
        <BoutiqueScene />
      </Suspense>
      <Header />
      <ProductPanel />
      <HintOverlay />
      <TryOnModal />
      <CartDrawer />
      <CheckoutModal />
      <MusicControl playing={musicPlaying} onToggle={toggleMusic} />
    </div>
  )
}

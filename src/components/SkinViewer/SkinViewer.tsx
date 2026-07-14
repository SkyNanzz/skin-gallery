import { useEffect, useRef } from 'react'
import { SkinViewer as SkinViewer3D } from 'skinview3d'
import { WalkingAnimation } from 'skinview3d'
import type { SkinData } from '../../data/skins'
import './SkinViewer.css'

interface SkinViewerProps {
  /** Data skin yang akan ditampilkan di viewer 3D */
  skin: SkinData
}

/**
 * SkinViewer.tsx
 *
 * Komponen React wrapper untuk library skinview3d.
 * Menampilkan karakter Minecraft 3D dengan:
 * - Orbit controls
 * - Auto-rotate
 * - Walking animation
 * - Responsive resize
 *
 * Lifecycle:
 * - Mount: inisialisasi SkinViewer
 * - Update: ganti skin via loadSkin()
 * - Unmount: dispose viewer
 */
export default function SkinViewer({ skin }: SkinViewerProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const viewerRef = useRef<SkinViewer3D | null>(null)
  const hasSkin = skin.skin && skin.skin.trim() !== ''

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    // Inisialisasi SkinViewer3D — selalu buat viewer meskipun skin kosong
    const viewer = new SkinViewer3D({
      canvas,
      width: 300,
      height: 400,
      skin: hasSkin ? skin.skin : undefined,
    })

    // Konfigurasi camera & controls
    viewer.camera.position.set(-8, 6, 12)
    viewer.controls.enableRotate = true
    viewer.controls.enableZoom = true
    viewer.controls.enablePan = false
    viewer.controls.target.set(0, 3, 0)
    viewer.controls.update()

    // Auto-rotate
    viewer.autoRotate = true
    viewer.autoRotateSpeed = 2

    // Animasi idle (walking in place)
    viewer.animation = new WalkingAnimation()

    viewerRef.current = viewer

    // Handler resize
    const handleResize = () => {
      const parent = canvas.parentElement
      if (!parent) return
      const width = parent.clientWidth
      const height = parent.clientHeight
      viewer.width = width
      viewer.height = height
    }

    handleResize()
    window.addEventListener('resize', handleResize)

    // Cleanup
    return () => {
      window.removeEventListener('resize', handleResize)
      viewer.dispose()
      viewerRef.current = null
    }
    // Hanya inisialisasi sekali
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Update skin ketika prop berubah
  useEffect(() => {
    const viewer = viewerRef.current
    if (!viewer) return

    if (hasSkin) {
      viewer.loadSkin(skin.skin)
    }
    // Jika skin kosong, biarkan viewer menampilkan model tanpa texture
    // (skinview3d akan render model putih/default)
  }, [skin, hasSkin])

  return (
    <div className="skin-viewer-container">
      <canvas
        ref={canvasRef}
        className="skin-viewer-canvas"
        aria-label={`3D preview of ${skin.name} skin`}
      />
      {/* Label skin name + status */}
      <div className="skin-viewer-label">
        <span className="skin-viewer-name">{skin.name}</span>
        {!hasSkin && (
          <span className="skin-viewer-status">Belum ada skin</span>
        )}
        <span className="skin-viewer-hint">Click to interact • Scroll to zoom</span>
      </div>
    </div>
  )
}

import { useState, useCallback } from 'react'
import Navbar from '../components/Navbar/Navbar'
import Hero from '../components/Hero/Hero'
import SkinViewer from '../components/SkinViewer/SkinViewer'
import SkinGrid from '../components/SkinGrid/SkinGrid'
import skinsData from '../data/skins'
import type { SkinData } from '../data/skins'
import './Home.css'

/**
 * Home.tsx
 *
 * Halaman utama yang menggabungkan semua komponen:
 * - Navbar (navigation)
 * - Hero (header section)
 * - SkinViewer (3D preview)
 * - SkinGrid (gallery cards)
 *
 * State management untuk skin yang dipilih ada di sini.
 */
export default function Home() {
  // Skin default adalah skin pertama (Steve)
  const [selectedSkin, setSelectedSkin] = useState<SkinData>(skinsData[0])

  // Handler untuk memilih skin dari gallery
  const handleSelectSkin = useCallback((skin: SkinData) => {
    setSelectedSkin(skin)
  }, [])

  return (
    <div className="home">
      <Navbar />

      <main className="home-main">
        <Hero />

        {/* Skin Viewer 3D section */}
        <section className="viewer-section">
          <div className="viewer-wrapper">
            <SkinViewer skin={selectedSkin} />
          </div>
        </section>

        {/* Skin Gallery Grid */}
        <SkinGrid
          skins={skinsData}
          selectedId={selectedSkin.id}
          onSelectSkin={handleSelectSkin}
        />
      </main>
    </div>
  )
}

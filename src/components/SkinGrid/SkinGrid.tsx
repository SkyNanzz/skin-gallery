import type { SkinData } from '../../data/skins'
import SkinCard from '../SkinCard/SkinCard'
import './SkinGrid.css'

interface SkinGridProps {
  /** Array data skin yang akan ditampilkan */
  skins: SkinData[]
  /** ID skin yang sedang dipilih */
  selectedId: number
  /** Callback ketika skin dipilih */
  onSelectSkin: (skin: SkinData) => void
}

/**
 * SkinGrid.tsx
 *
 * Grid container untuk menampilkan semua skin card.
 * Menggunakan CSS Grid untuk layout responsive.
 * - Desktop: 5 kolom
 * - Tablet: 3 kolom
 * - Mobile: 2 kolom
 */
export default function SkinGrid({ skins, selectedId, onSelectSkin }: SkinGridProps) {
  return (
    <section className="skin-grid-section">
      <div className="skin-grid-header">
        <h2 className="skin-grid-title">Skin Gallery</h2>
        <span className="skin-grid-count">{skins.length} skins</span>
      </div>

      <div className="skin-grid">
        {skins.map((skin) => (
          <SkinCard
            key={skin.id}
            skin={skin}
            isSelected={skin.id === selectedId}
            onSelect={onSelectSkin}
          />
        ))}
      </div>
    </section>
  )
}

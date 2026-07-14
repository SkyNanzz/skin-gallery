import type { SkinData } from '../../data/skins'
import './SkinCard.css'

interface SkinCardProps {
  /** Data skin yang akan ditampilkan */
  skin: SkinData
  /** Apakah card ini sedang dipilih */
  isSelected: boolean
  /** Callback ketika card diklik */
  onSelect: (skin: SkinData) => void
}

/**
 * SkinCard.tsx
 *
 * Card untuk setiap skin di gallery.
 * Menampilkan preview gambar dan nama skin.
 * Efek hover dengan scale dan glow.
 */
export default function SkinCard({ skin, isSelected, onSelect }: SkinCardProps) {
  return (
    <button
      className={`skin-card ${isSelected ? 'skin-card--selected' : ''}`}
      onClick={() => onSelect(skin)}
      type="button"
      aria-label={`Select ${skin.name} skin`}
      aria-pressed={isSelected}
    >
      {/* Container gambar */}
      <div className="skin-card-image-wrapper">
        <img
          src={skin.image}
          alt={skin.name}
          className="skin-card-image"
          loading="lazy"
          onError={(e) => {
            // Fallback jika gambar tidak ditemukan
            const target = e.target as HTMLImageElement
            target.style.display = 'none'
          }}
        />
      </div>

      {/* Nama skin */}
      <div className="skin-card-name">
        {skin.name}
      </div>
    </button>
  )
}

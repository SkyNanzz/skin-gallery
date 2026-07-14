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
 * Jika image kosong, tampilkan placeholder siluet.
 */
export default function SkinCard({ skin, isSelected, onSelect }: SkinCardProps) {
  const hasImage = skin.image && skin.image.trim() !== ''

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
        {hasImage ? (
          <img
            src={skin.image}
            alt={skin.name}
            className="skin-card-image"
            loading="lazy"
            onError={(e) => {
              // Fallback jika gambar tidak ditemukan — tampilkan placeholder
              const target = e.target as HTMLImageElement
              target.style.display = 'none'
              // Tampilkan placeholder di parent
              const parent = target.parentElement
              if (parent) {
                parent.classList.add('skin-card-image--broken')
              }
            }}
          />
        ) : (
          // Placeholder siluet saat image belum diisi
          <div className="skin-card-placeholder">
            <svg
              width="32"
              height="32"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {/* Icon person siluet */}
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
          </div>
        )}
      </div>

      {/* Nama skin */}
      <div className="skin-card-name">
        {skin.name}
      </div>
    </button>
  )
}

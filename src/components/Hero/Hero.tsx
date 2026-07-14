import './Hero.css'

/**
 * Hero.tsx
 *
 * Bagian hero di atas halaman.
 * Menampilkan judul besar dan deskripsi.
 */
export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        {/* Decorative glow */}
        <div className="hero-glow" aria-hidden="true" />

        <h1 className="hero-title">
          Minecraft
          <span className="hero-title-accent"> Skin Gallery</span>
        </h1>

        <p className="hero-description">
          Browse and preview your favorite Minecraft skins.
        </p>
      </div>
    </section>
  )
}

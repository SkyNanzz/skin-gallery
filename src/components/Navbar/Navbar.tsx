import './Navbar.css'

/**
 * Navbar.tsx
 *
 * Komponen navigasi utama.
 * Berisi logo Minecraft dan nama website.
 */
export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-inner">
        {/* Logo + Nama Website */}
        <a href="/" className="navbar-brand">
          <svg
            className="navbar-logo"
            width="28"
            height="28"
            viewBox="0 0 64 64"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            {/* Pixel art Minecraft grass block icon */}
            <rect x="0" y="0" width="64" height="64" rx="8" fill="#1a1a2e" />
            <rect x="4" y="24" width="56" height="16" fill="#55ff55" />
            <rect x="4" y="40" width="56" height="20" fill="#8b6914" />
            <rect x="8" y="0" width="48" height="24" fill="#55ff55" />
            <rect x="12" y="4" width="8" height="8" fill="#3cc43c" />
            <rect x="28" y="8" width="8" height="8" fill="#3cc43c" />
            <rect x="44" y="4" width="8" height="8" fill="#3cc43c" />
            <rect x="4" y="24" width="56" height="2" fill="#3cc43c" />
          </svg>
          <span className="navbar-title">Skin Gallery</span>
        </a>

        {/* Spacer - untuk future nav items */}
        <div className="navbar-spacer" />
      </div>
    </nav>
  )
}

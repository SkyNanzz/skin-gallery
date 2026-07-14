/**
 * generate-skins.mjs
 *
 * Script untuk menghasilkan placeholder skin PNG (64x64px)
 * dengan warna acak. Setiap skin akan memiliki variasi warna
 * untuk tubuh dan pakaian agar terlihat seperti skin Minecraft.
 *
 * Cara pakai: node scripts/generate-skins.mjs
 */

import { writeFileSync, mkdirSync, existsSync } from 'fs'
import { PNG } from 'pngjs'
import { resolve, dirname } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const SKINS_DIR = resolve(__dirname, '..', 'public', 'skins')

// Pastikan folder skins ada
if (!existsSync(SKINS_DIR)) {
  mkdirSync(SKINS_DIR, { recursive: true })
}

// Daftar skin dengan nama dan palet warna
const SKIN_COLORS = [
  { name: 'steve', skin: '#c4956a', shirt: '#4c6eb5', pants: '#3b3b3b', hair: '#6b3a1f', shoes: '#2c2c2c' },
  { name: 'alex', skin: '#dbb88c', shirt: '#3ea33e', pants: '#474747', hair: '#c47e2e', shoes: '#333333' },
  { name: 'knight', skin: '#c4956a', shirt: '#888888', pants: '#666666', hair: '#4a2800', shoes: '#444444' },
  { name: 'samurai', skin: '#d4a574', shirt: '#8b0000', pants: '#2c2c2c', hair: '#1a1a1a', shoes: '#222222' },
  { name: 'assassin', skin: '#c4956a', shirt: '#1a1a2e', pants: '#16213e', hair: '#0f0f0f', shoes: '#111111' },
  { name: 'mage', skin: '#dbb88c', shirt: '#6a0dad', pants: '#4a0080', hair: '#2d004f', shoes: '#1a0033' },
  { name: 'warrior', skin: '#c4956a', shirt: '#b8860b', pants: '#8b6914', hair: '#4a3000', shoes: '#3b2000' },
  { name: 'hunter', skin: '#c4956a', shirt: '#228b22', pants: '#2f4f2f', hair: '#3b2f1a', shoes: '#1a1a1a' },
  { name: 'wizard', skin: '#dbb88c', shirt: '#191970', pants: '#0d0d4a', hair: '#c0c0c0', shoes: '#333333' },
  { name: 'ninja', skin: '#c4956a', shirt: '#1a1a1a', pants: '#111111', hair: '#000000', shoes: '#000000' },
  { name: 'pirate', skin: '#c4956a', shirt: '#8b4513', pants: '#5c3a11', hair: '#2c1810', shoes: '#1a0f0a' },
  { name: 'viking', skin: '#d4a574', shirt: '#cd853f', pants: '#5c4033', hair: '#d2691e', shoes: '#3b2000' },
  { name: 'angel', skin: '#f5deb3', shirt: '#ffffff', pants: '#f0f0f0', hair: '#ffd700', shoes: '#e8e8e8' },
  { name: 'demon', skin: '#cc6666', shirt: '#8b0000', pants: '#4a0000', hair: '#ff4500', shoes: '#2a0000' },
  { name: 'cyborg', skin: '#a0a0a0', shirt: '#ff4500', pants: '#444444', hair: '#00ff00', shoes: '#333333' },
  { name: 'zombie', skin: '#6b8e23', shirt: '#556b2f', pants: '#3b4a1f', hair: '#2a3010', shoes: '#1a2000' },
  { name: 'skeleton', skin: '#e8e8e8', shirt: '#cccccc', pants: '#aaaaaa', hair: '#ffffff', shoes: '#888888' },
  { name: 'ender', skin: '#1a1a3a', shirt: '#0a0a2a', pants: '#050520', hair: '#3a3a6a', shoes: '#000010' },
  { name: 'herobrine', skin: '#c4956a', shirt: '#4c6eb5', pants: '#3b3b3b', hair: '#000000', shoes: '#2c2c2c' },
  { name: 'notch', skin: '#c4956a', shirt: '#888888', pants: '#555555', hair: '#654321', shoes: '#333333' },
  { name: 'builder', skin: '#c4956a', shirt: '#ff8c00', pants: '#8b6914', hair: '#4a3000', shoes: '#3b2000' },
  { name: 'farmer', skin: '#d4a574', shirt: '#228b22', pants: '#8b4513', hair: '#d2691e', shoes: '#3b2000' },
  { name: 'miner', skin: '#c4956a', shirt: '#696969', pants: '#505050', hair: '#3a3a3a', shoes: '#2a2a2a' },
  { name: 'lumberjack', skin: '#c4956a', shirt: '#8b4513', pants: '#654321', hair: '#4a2800', shoes: '#3b2000' },
  { name: 'fisherman', skin: '#d4a574', shirt: '#4682b4', pants: '#3b5f7a', hair: '#6b3a1f', shoes: '#2c3a4a' },
  { name: 'chef', skin: '#c4956a', shirt: '#ffffff', pants: '#333333', hair: '#4a2800', shoes: '#222222' },
  { name: 'doctor', skin: '#c4956a', shirt: '#ffffff', pants: '#666666', hair: '#3b2a1a', shoes: '#444444' },
  { name: 'scientist', skin: '#d4a574', shirt: '#ffffff', pants: '#888888', hair: '#6b6b6b', shoes: '#555555' },
  { name: 'astronaut', skin: '#c4956a', shirt: '#ffffff', pants: '#dddddd', hair: '#333333', shoes: '#222222' },
  { name: 'firefighter', skin: '#c4956a', shirt: '#cc0000', pants: '#222222', hair: '#4a2800', shoes: '#111111' },
  { name: 'police', skin: '#c4956a', shirt: '#0000cc', pants: '#222244', hair: '#3b2a1a', shoes: '#111122' },
  { name: 'clown', skin: '#ffffff', shirt: '#ff1493', pants: '#ffd700', hair: '#00ff00', shoes: '#ff4500' },
  { name: 'jester', skin: '#dbb88c', shirt: '#ff0000', pants: '#00ff00', hair: '#ffff00', shoes: '#ff00ff' },
  { name: 'king', skin: '#c4956a', shirt: '#ff0000', pants: '#ffd700', hair: '#ffffff', shoes: '#8b4513' },
  { name: 'queen', skin: '#f5deb3', shirt: '#ff69b4', pants: '#ffd700', hair: '#ffdead', shoes: '#c0c0c0' },
  { name: 'prince', skin: '#d4a574', shirt: '#4169e1', pants: '#ffd700', hair: '#8b4513', shoes: '#8b4513' },
  { name: 'princess', skin: '#f5deb3', shirt: '#ffb6c1', pants: '#ff1493', hair: '#ffd700', shoes: '#c0c0c0' },
  { name: 'elf', skin: '#dbb88c', shirt: '#228b22', pants: '#8b4513', hair: '#ffd700', shoes: '#5c3a11' },
  { name: 'dwarf', skin: '#c4956a', shirt: '#8b4513', pants: '#5c4033', hair: '#4a2800', shoes: '#3b2000' },
  { name: 'ghost', skin: '#f0f0f0', shirt: '#e0e0e0', pants: '#d0d0d0', hair: '#ffffff', shoes: '#c0c0c0' },
]

/**
 * Buat skin PNG 64x64 dengan warna yang ditentukan
 * Struktur sederhana seperti skin Minecraft:
 * - Kepala (head) di bagian atas
 * - Badan (body) di tengah
 * - Lengan (arms) di samping
 * - Kaki (legs) di bawah
 */
function createSkinPNG({ skin, shirt, pants, hair, shoes }) {
  const width = 64
  const height = 64
  const png = new PNG({ width, height })

  // Helper untuk set pixel RGBA
  const setPixel = (x, y, hexColor) => {
    const idx = (y * width + x) * 4
    const r = parseInt(hexColor.slice(1, 3), 16)
    const g = parseInt(hexColor.slice(3, 5), 16)
    const b = parseInt(hexColor.slice(5, 7), 16)
    png.data[idx] = r
    png.data[idx + 1] = g
    png.data[idx + 2] = b
    png.data[idx + 3] = 255
  }

  // Helper untuk fill rectangle
  const fillRect = (x1, y1, x2, y2, color) => {
    for (let y = y1; y <= y2; y++) {
      for (let x = x1; x <= x2; x++) {
        setPixel(x, y, color)
      }
    }
  }

  // Head (8x8 di pixel coordinate skin, tapi kita skala 2x agar lebih terlihat)
  fillRect(20, 0, 27, 7, skin)    // face
  fillRect(20, 0, 27, 7, hair)    // hair top
  fillRect(20, 0, 23, 1, hair)    // hair bangs

  // Hat layer
  fillRect(18, -2, 29, 9, '#00000000') // transparent (skip)

  // Body / shirt
  fillRect(20, 12, 27, 23, shirt)

  // Arms
  fillRect(12, 12, 15, 23, skin)  // left arm
  fillRect(32, 12, 35, 23, skin)  // right arm
  fillRect(12, 12, 15, 15, shirt) // left sleeve
  fillRect(32, 12, 35, 15, shirt) // right sleeve

  // Legs
  fillRect(20, 24, 23, 31, pants) // left leg
  fillRect(24, 24, 27, 31, pants) // right leg
  fillRect(20, 28, 27, 31, shoes) // shoes

  return PNG.sync.write(png)
}

// Generate semua skin
console.log('🎨 Generating 40 Minecraft skin placeholders...\n')

SKIN_COLORS.forEach((skinData, index) => {
  const filename = `${skinData.name}.png`
  const filepath = resolve(SKINS_DIR, filename)

  try {
    const buffer = createSkinPNG(skinData)
    writeFileSync(filepath, buffer)
    console.log(`  [${index + 1}/40] ✓ ${filename}`)
  } catch (err) {
    console.error(`  [${index + 1}/40] ✗ ${filename}: ${err.message}`)
  }
})

console.log('\n✅ Done! All skins generated in public/skins/')

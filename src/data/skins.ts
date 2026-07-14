/**
 * skins.ts
 *
 * Data skin Minecraft.
 * Untuk menambah skin baru:
 * 1. Taruh file PNG di public/skins/
 * 2. Tambah satu objek baru di array ini
 * Tanpa perlu mengubah komponen lain.
 */

export interface SkinData {
  /** ID unik untuk setiap skin */
  id: number
  /** Nama skin yang ditampilkan di card */
  name: string
  /** Path ke file gambar preview PNG */
  image: string
  /** Path ke file skin PNG untuk 3D viewer */
  skin: string
}

const skins: SkinData[] = [
  { id: 1,  name: 'Medieval 1',      image: 'medieval (1).png', skin: 'medieval (1).png' },
  { id: 2,  name: 'Medieval 2',       image: 'medieval (2).png', skin: 'medieval (2).png' },
  { id: 3,  name: 'Medieval 3',     image: 'medieval (3).png', skin: 'medieval (3).png' },
  { id: 4,  name: 'Medieval 4',    image: 'medieval (4).png', skin: 'medieval (4).png' },
  { id: 5,  name: 'Medieval 5',   image: 'medieval (5).png', skin: 'medieval (5).png' },
  { id: 6,  name: 'Desert 1',       image: 'desert (1).png', skin: 'desert (1).png' },
  { id: 7,  name: 'Desert 2',    image: 'desert (2).png', skin: 'desert (2).png' },
  { id: 8,  name: 'Desert 3',     image: 'desert (3).png', skin: 'desert (3).png' },
  { id: 9,  name: 'Desert 4',     image: 'desert (4).png', skin: 'desert (4).png' },
  { id: 10, name: 'Desert 5',      image: 'desert (5).png', skin: 'desert (5).png' },
  { id: 11, name: 'Orang Purba 1', image: 'purba (1).png', skin: 'purba (1).png' },
  { id: 12, name: 'Orang Purba 2', image: 'purba (2).png', skin: 'purba (2).png' },
  { id: 13, name: 'Orang Purba 3', image: 'purba (3).png', skin: 'purba (3).png' },
  { id: 14, name: 'Orang Purba 4', image: 'purba (4).png', skin: 'purba (4).png' },
  { id: 15, name: 'Orang Purba 5', image: 'purba (5).png', skin: 'purba (5).png' },
  { id: 16, name: 'Merchant 1',     image: 'merchant (1).png', skin: 'merchant (1).png' },
  { id: 17, name: 'Merchant 2',   image: 'merchant (2).png', skin: 'merchant (2).png' },
  { id: 18, name: 'Postman 1',      image: 'surat (1).png', skin: 'surat (1).png' },
  { id: 19, name: 'Postman 2',  image: 'surat (2).png', skin: 'surat (2).png' },
  { id: 20, name: 'Postman 3',      image: 'surat (3).png', skin: 'surat (3).png' },
  { id: 21, name: 'Builder',    image: '', skin: '' },
  { id: 22, name: 'Farmer',     image: '', skin: '' },
  { id: 23, name: 'Miner',      image: '', skin: '' },
  { id: 24, name: 'Lumberjack', image: '', skin: '' },
  { id: 25, name: 'Fisherman',  image: '', skin: '' },
  { id: 26, name: 'Chef',       image: '', skin: '' },
  { id: 27, name: 'Doctor',     image: '', skin: '' },
  { id: 28, name: 'Scientist',  image: '', skin: '' },
  { id: 29, name: 'Astronaut',  image: '', skin: '' },
  { id: 30, name: 'Firefighter',image: '', skin: '' },
  { id: 31, name: 'Police',     image: '', skin: '' },
  { id: 32, name: 'Clown',      image: '', skin: '' },
  { id: 33, name: 'Jester',     image: '', skin: '' },
  { id: 34, name: 'King',       image: '', skin: '' },
  { id: 35, name: 'Queen',      image: '', skin: '' },
  { id: 36, name: 'Prince',     image: '', skin: '' },
  { id: 37, name: 'Princess',   image: '', skin: '' },
  { id: 38, name: 'Elf',        image: '', skin: '' },
  { id: 39, name: 'Dwarf',      image: '', skin: '' },
  { id: 40, name: 'Ghost',      image: '', skin: '' },
]

export default skins

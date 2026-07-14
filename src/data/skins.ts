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
  { id: 1,  name: 'Medieval 1',      image: '/skins/medieval (1).png', skin: '/skins/medieval (1).png' },
  { id: 2,  name: 'Medieval 2',       image: '/skins/medieval (2).png', skin: '/skins/medieval (2).png' },
  { id: 3,  name: 'Medieval 3',     image: '/skins/medieval (3).png', skin: '/skins/medieval (3).png' },
  { id: 4,  name: 'Medieval 4',    image: '/skins/medieval (4).png', skin: '/skins/medieval (4).png' },
  { id: 5,  name: 'Medieval 5',   image: '/skins/medieval (5).png', skin: '/skins/medieval (5).png' },
  { id: 6,  name: 'Desert 1',       image: '/skins/desert (1).png', skin: '/skins/desert (1).png' },
  { id: 7,  name: 'Desert 2',    image: '/skins/desert (2).png', skin: '/skins/desert (2).png' },
  { id: 8,  name: 'Desert 3',     image: '/skins/desert (3).png', skin: '/skins/desert (3).png' },
  { id: 9,  name: 'Desert 4',     image: '/skins/desert (4).png', skin: '/skins/desert (4).png' },
  { id: 10, name: 'Desert 5',      image: '/skins/desert (5).png', skin: '/skins/desert (5).png' },
  { id: 11, name: 'Orang Purba 1', image: '/skins/purba (1).png', skin: '/skins/purba (1).png' },
  { id: 12, name: 'Orang Purba 2', image: '/skins/purba (2).png', skin: '/skins/purba (2).png' },
  { id: 13, name: 'Orang Purba 3', image: '/skins/purba (3).png', skin: '/skins/purba (3).png' },
  { id: 14, name: 'Orang Purba 4', image: '/skins/purba (4).png', skin: '/skins/purba (4).png' },
  { id: 15, name: 'Orang Purba 5', image: '/skins/purba (5).png', skin: '/skins/purba (5).png' },
  { id: 16, name: 'Merchant 1',     image: '/skins/merchant (1).png', skin: '/skins/merchant (1).png' },
  { id: 17, name: 'Merchant 2',   image: '/skins/merchant (2).png', skin: '/skins/merchant (2).png' },
  { id: 18, name: 'Postman 1',      image: '/skins/surat (1).png', skin: '/skins/surat (1).png' },
  { id: 19, name: 'Postman 2',  image: '/skins/surat (2).png', skin: '/skins/surat (2).png' },
  { id: 20, name: 'Postman 3',      image: '/skins/surat (3).png', skin: '/skins/surat (3).png' },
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

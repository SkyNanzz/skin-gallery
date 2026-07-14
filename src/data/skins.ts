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
  { id: 1,  name: 'Steve',       image: '/skins/steve.png',       skin: '/skins/steve.png' },
  { id: 2,  name: 'Alex',        image: '/skins/alex.png',        skin: '/skins/alex.png' },
  { id: 3,  name: 'Knight',      image: '/skins/knight.png',      skin: '/skins/knight.png' },
  { id: 4,  name: 'Samurai',     image: '/skins/samurai.png',     skin: '/skins/samurai.png' },
  { id: 5,  name: 'Assassin',    image: '/skins/assassin.png',    skin: '/skins/assassin.png' },
  { id: 6,  name: 'Mage',        image: '/skins/mage.png',        skin: '/skins/mage.png' },
  { id: 7,  name: 'Warrior',     image: '/skins/warrior.png',     skin: '/skins/warrior.png' },
  { id: 8,  name: 'Hunter',      image: '/skins/hunter.png',      skin: '/skins/hunter.png' },
  { id: 9,  name: 'Wizard',      image: '/skins/wizard.png',      skin: '/skins/wizard.png' },
  { id: 10, name: 'Ninja',       image: '/skins/ninja.png',       skin: '/skins/ninja.png' },
  { id: 11, name: 'Pirate',      image: '/skins/pirate.png',      skin: '/skins/pirate.png' },
  { id: 12, name: 'Viking',      image: '/skins/viking.png',      skin: '/skins/viking.png' },
  { id: 13, name: 'Angel',       image: '/skins/angel.png',       skin: '/skins/angel.png' },
  { id: 14, name: 'Demon',       image: '/skins/demon.png',       skin: '/skins/demon.png' },
  { id: 15, name: 'Cyborg',      image: '/skins/cyborg.png',      skin: '/skins/cyborg.png' },
  { id: 16, name: 'Zombie',      image: '/skins/zombie.png',      skin: '/skins/zombie.png' },
  { id: 17, name: 'Skeleton',    image: '/skins/skeleton.png',    skin: '/skins/skeleton.png' },
  { id: 18, name: 'Ender',       image: '/skins/ender.png',       skin: '/skins/ender.png' },
  { id: 19, name: 'Herobrine',   image: '/skins/herobrine.png',   skin: '/skins/herobrine.png' },
  { id: 20, name: 'Notch',       image: '/skins/notch.png',       skin: '/skins/notch.png' },
  { id: 21, name: 'Builder',     image: '/skins/builder.png',     skin: '/skins/builder.png' },
  { id: 22, name: 'Farmer',      image: '/skins/farmer.png',      skin: '/skins/farmer.png' },
  { id: 23, name: 'Miner',       image: '/skins/miner.png',       skin: '/skins/miner.png' },
  { id: 24, name: 'Lumberjack',  image: '/skins/lumberjack.png',  skin: '/skins/lumberjack.png' },
  { id: 25, name: 'Fisherman',   image: '/skins/fisherman.png',   skin: '/skins/fisherman.png' },
  { id: 26, name: 'Chef',        image: '/skins/chef.png',        skin: '/skins/chef.png' },
  { id: 27, name: 'Doctor',      image: '/skins/doctor.png',      skin: '/skins/doctor.png' },
  { id: 28, name: 'Scientist',   image: '/skins/scientist.png',   skin: '/skins/scientist.png' },
  { id: 29, name: 'Astronaut',   image: '/skins/astronaut.png',   skin: '/skins/astronaut.png' },
  { id: 30, name: 'Firefighter', image: '/skins/firefighter.png', skin: '/skins/firefighter.png' },
  { id: 31, name: 'Police',      image: '/skins/police.png',      skin: '/skins/police.png' },
  { id: 32, name: 'Clown',       image: '/skins/clown.png',       skin: '/skins/clown.png' },
  { id: 33, name: 'Jester',      image: '/skins/jester.png',      skin: '/skins/jester.png' },
  { id: 34, name: 'King',        image: '/skins/king.png',        skin: '/skins/king.png' },
  { id: 35, name: 'Queen',       image: '/skins/queen.png',       skin: '/skins/queen.png' },
  { id: 36, name: 'Prince',      image: '/skins/prince.png',      skin: '/skins/prince.png' },
  { id: 37, name: 'Princess',    image: '/skins/princess.png',    skin: '/skins/princess.png' },
  { id: 38, name: 'Elf',         image: '/skins/elf.png',         skin: '/skins/elf.png' },
  { id: 39, name: 'Dwarf',       image: '/skins/dwarf.png',       skin: '/skins/dwarf.png' },
  { id: 40, name: 'Ghost',       image: '/skins/ghost.png',       skin: '/skins/ghost.png' },
]

export default skins

import type { Item, Level, Scene } from '../game/types';

/** [label, nama ikon] */
type Entry = [string, string];

// Draf materi dari PRD. Cek ke panduan resmi BNPB/BMKG sebelum dipublikasikan.
// Pilihan pertama selalu yang benar; urutan kartu diacak saat tampil.
function scene(id: string, prompt: string, effect: Scene['effect'], feedback: string, entries: Entry[]): Scene {
  const choices = entries.map(([label, icon], index) => ({ id: icon, label, icon, feedback, correct: index === 0 }));
  return { id, prompt, effect, choices };
}

function bagItems(essential: Entry[], others: Entry[]): Item[] {
  const toItem = (isEssential: boolean) => ([label, icon]: Entry) => ({ id: icon, label, icon, essential: isEssential });
  return [...essential.map(toItem(true)), ...others.map(toItem(false))];
}

export const levels: Level[] = [
  {
    id: 1,
    name: 'Pulau Goyang',
    sticker: 'StickerQuake',
    scenes: [
      scene('bedroom', 'Gempa! Komo di kamar.', 'shake', 'Lindungi diri dari benda jatuh dan kaca.', [
        ['Berlindung di bawah meja', 'UnderTable'],
        ['Lari ke lift', 'RunToLift'],
        ['Berdiri dekat jendela', 'NearWindow'],
      ]),
      scene('exit', 'Goyangan berhenti. Keluar lewat mana?', 'shake', 'Lift bisa macet.', [
        ['Lewat tangga darurat', 'EmergencyStairs'],
        ['Naik lift saja', 'UseLift'],
        ['Lompat dari balkon', 'JumpBalcony'],
      ]),
      scene('beach', 'Gempa kuat di pantai!', 'shake', 'Jangan menunggu tanda lain.', [
        ['Segera ke tempat tinggi', 'HighGround'],
        ['Menonton laut', 'WatchSea'],
        ['Menunggu sirene', 'WaitSiren'],
      ]),
    ],
    items: bagItems(
      [['Air minum', 'Water'], ['Senter', 'Torch'], ['Kotak P3K', 'FirstAid'], ['Peluit', 'Whistle']],
      [['Bantal guling', 'Bolster'], ['Konsol gim', 'GameConsole'], ['Setrika', 'Iron'], ['Pot bunga', 'FlowerPot']],
    ),
  },
  {
    id: 2,
    name: 'Rawa Basah',
    sticker: 'StickerFlood',
    scenes: [
      scene('floodRoad', 'Jalan banjir berarus deras.', 'water', 'Arus bisa menyeret.', [
        ['Putar balik', 'TurnBack'],
        ['Terobos arusnya', 'PushThrough'],
        ['Berenang ke seberang', 'SwimAcross'],
      ]),
      scene('floodHouse', 'Air mulai masuk rumah. Komo masih kering.', 'water', 'Air menghantarkan listrik.', [
        ['Matikan listrik lalu naik', 'PowerOff'],
        ['Cabut kabel di air', 'UnplugInWater'],
        ['Biarkan menyala', 'LeaveOn'],
      ]),
      scene('slope', 'Lereng bergemuruh!', 'shake', 'Keluar dari jalur longsor.', [
        ['Menjauh ke samping', 'RunSideways'],
        ['Lari lurus ke bawah', 'RunDownhill'],
        ['Mendekat melihat', 'GoLook'],
      ]),
    ],
    items: bagItems(
      [['Jas hujan', 'Raincoat'], ['Dokumen dalam plastik', 'Documents'], ['Makanan tahan lama', 'Food'], ['Obat pribadi', 'Medicine']],
      [['Televisi', 'Television'], ['Sepatu roda', 'RollerSkate'], ['Akuarium', 'Aquarium'], ['Gitar', 'Guitar']],
    ),
  },
  {
    id: 3,
    name: 'Gunung Bara',
    sticker: 'StickerVolcano',
    scenes: [
      scene('ashStreet', 'Hujan abu! Komo harus keluar.', 'ash', 'Abu mengiritasi mata dan napas.', [
        ['Pakai masker dan kacamata', 'MaskGoggles'],
        ['Pakai lensa kontak', 'ContactLens'],
        ['Tanpa pelindung', 'NoProtection'],
      ]),
      scene('ashHouse', 'Abu masuk ke rumah.', 'ash', 'Cegah abu masuk.', [
        ['Tutup pintu dan jendela', 'CloseUp'],
        ['Buka semuanya', 'OpenAll'],
        ['Kipas-kipas abu', 'FanAsh'],
      ]),
      scene('evacuate', 'Mau mengungsi. Lewat mana?', 'ash', 'Lahar mengalir lewat lembah sungai.', [
        ['Jalur evakuasi resmi', 'EvacRoute'],
        ['Lewat tepi sungai', 'Riverside'],
        ['Ke arah kawah', 'ToCrater'],
      ]),
    ],
    items: bagItems(
      [['Masker N95', 'Mask'], ['Kacamata pelindung', 'Goggles'], ['Air minum', 'Water'], ['Radio', 'Radio']],
      [['Layang-layang', 'Kite'], ['Es krim', 'IceCream'], ['Kamera mainan', 'ToyCamera'], ['Sandal sebelah', 'Sandal']],
    ),
  },
  {
    id: 4,
    name: 'Hutan Asap',
    sticker: 'StickerFire',
    scenes: [
      scene('smokeRoom', 'Ruangan penuh asap!', 'smoke', 'Asap panas berkumpul di atas.', [
        ['Merunduk rendah', 'CrawlLow'],
        ['Lari tegak', 'RunUpright'],
        ['Sembunyi di lemari', 'HideCloset'],
      ]),
      scene('closedDoor', 'Ada pintu tertutup.', 'smoke', 'Pintu panas berarti ada api.', [
        ['Raba dengan punggung tangan', 'FeelDoor'],
        ['Langsung buka', 'OpenDoor'],
        ['Tendang pintunya', 'KickDoor'],
      ]),
      scene('haze', 'Udara luar penuh asap karhutla.', 'smoke', 'Kurangi menghirup asap.', [
        ['Tetap di dalam ruangan', 'StayInside'],
        ['Main bola di luar', 'PlayBall'],
        ['Bakar sampah', 'BurnTrash'],
      ]),
    ],
    items: bagItems(
      [['Masker N95', 'Mask'], ['Handuk', 'Towel'], ['Senter', 'Torch'], ['Peluit', 'Whistle']],
      [['Korek api', 'Matches'], ['Kembang api', 'Firework'], ['Balon', 'Balloon'], ['Boneka besar', 'Teddy']],
    ),
  },
  {
    id: 5,
    name: 'Kota Pabrik',
    sticker: 'StickerChemical',
    scenes: [
      scene('gasLeak', 'Gas bocor, angin ke arah Komo.', 'gas', 'Keluar dari jalur sebaran gas.', [
        ['Menyingkir ke samping', 'StepAside'],
        ['Mendekat memotret', 'TakePhoto'],
        ['Turun ke basement', 'Basement'],
      ]),
      scene('chemicalSpill', 'Tangan kena cairan kimia!', 'gas', 'Air menghilangkan zat kimia.', [
        ['Bilas air mengalir 20 menit', 'Rinse'],
        ['Oles pasta gigi', 'Toothpaste'],
        ['Gosok pakai kain', 'RubCloth'],
      ]),
      scene('shelter', 'Petugas minta berlindung di dalam.', 'gas', 'Ruang tertutup mengurangi paparan.', [
        ['Tutup rapat, pantau info', 'SealAndListen'],
        ['Buka jendela', 'OpenWindow'],
        ['Keluar melihat', 'GoOutside'],
      ]),
    ],
    items: bagItems(
      [['Radio', 'Radio'], ['Air bersih', 'Water'], ['Baju ganti', 'Clothes'], ['Kotak P3K', 'FirstAid']],
      [['Parfum', 'Perfume'], ['Pistol air', 'WaterGun'], ['Raket', 'Racket'], ['Bingkai foto', 'PhotoFrame']],
    ),
  },
];

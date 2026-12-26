# PRD: Bantu Komo!

Gim web petualangan mitigasi bencana bergaya kartun arcade. Pemain membantu **Komo**, anak komodo berhelm kuning, memilih tindakan yang aman lewat kartu bergambar.

## 0. Instruksi untuk AI coding assistant

- Bangun sesuai dokumen ini, tanpa fitur tambahan.
- Utamakan kode sederhana dan mudah dibaca.
- Kerjakan per tahap (bagian 11); `npm run build` harus lolos di tiap tahap.
- Teks antarmuka berbahasa Indonesia santai. Nama variabel dan fungsi berbahasa Inggris.
- Semua gambar dibuat sendiri dengan SVG dan CSS. Jangan memakai karakter, logo, atau aset milik orang lain.

## 1. Prinsip pengalaman

1. Satu layar, satu hal yang harus dilakukan.
2. Gambar dulu, teks belakangan: maksimal 1 kalimat pertanyaan.
3. Semua bisa dimainkan dengan ketukan.
4. Tidak ada game over. Salah berarti belajar lalu coba lagi.
5. Satu level selesai sekitar 2 menit.

**Pengguna:** anak sekolah, pelajar, dan keluarga, terutama lewat HP.

**Di luar cakupan:** login, backend, database, papan peringkat, multibahasa.

## 2. Teknologi

React + Vite + TypeScript, CSS biasa, `useReducer`, `localStorage` (dibungkus `try/catch`), Web Audio API, font dari Google Fonts, hosting Vercel. Tanpa router dan tanpa pustaka animasi.

## 3. Alur

```
BERANDA -> PETA PULAU -> KEJADIAN -> REAKSI KOMO
                           ^             |
                           |   salah: coba lagi
                           |   benar: kejadian berikutnya (3 per level)
                           v
                     MINI GAME TAS -> STIKER -> PETA PULAU
                     Level 5 selesai -> SERTIFIKAT
```

## 4. Layar

| Layar | Isi | Aksi utama |
| --- | --- | --- |
| Beranda | Judul, Komo melambai, tombol suara | MAIN |
| Peta pulau | 5 wilayah: terkunci, aktif, selesai (dengan bintang) | Ketuk wilayah aktif |
| Kejadian | Adegan kartun, 1 kalimat, 3 kartu pilihan bergambar berlabel 2 sampai 5 kata | Ketuk kartu |
| Reaksi | Komo melakukan pilihan, penjelasan 1 kalimat | LANJUT atau COBA LAGI |
| Mini game tas | 8 barang, 20 detik, masukkan 4 barang penting | Ketuk barang |
| Stiker | Stiker Komo baru dan jumlah bintang | KEMBALI KE PETA |
| Sertifikat | Total bintang, semua stiker, nomor darurat | MAIN LAGI |

Nomor darurat: 112 (darurat), 113 (pemadam), 115 (SAR), 119 (ambulans).

Tersedia juga halaman kecil **Buku Stiker** dari peta.

## 5. Aturan

- Urutan kartu diacak setiap kali tampil.
- Pilihan salah: kartu itu meredup, Komo bereaksi lucu, pemain memilih lagi.
- Bintang level: 3 benar pada percobaan pertama = 3 bintang; 2 = 2 bintang; 0 atau 1 = 1 bintang.
- Level berikutnya terbuka setelah level sebelumnya selesai.
- Level selesai boleh diulang; simpan bintang tertinggi.
- Mini game tas: barang salah hanya memantul keluar. Waktu habis: barang yang benar ditunjukkan, lalu lanjut. Tidak memengaruhi bintang.
- Timer hanya ada di mini game dan berhenti saat tab tidak aktif.

## 6. Model data

```ts
export interface Choice { id: string; label: string; icon: string; correct: boolean; feedback: string; }
export interface Scene { id: string; prompt: string; effect: 'shake' | 'water' | 'ash' | 'smoke' | 'gas'; choices: Choice[]; }
export interface Item { id: string; label: string; icon: string; essential: boolean; }
export interface Level { id: number; name: string; sticker: string; scenes: Scene[]; items: Item[]; }
export interface Progress { unlockedLevel: number; stars: Record<number, number>; soundOn: boolean; }
```

`icon` berisi nama komponen SVG.

## 7. Konten

Draf materi. Cek ke panduan resmi BNPB/BMKG sebelum dipublikasikan.

Format: **pertanyaan** / pilihan benar / dua pilihan salah / penjelasan.

### Level 1: Pulau Goyang (gempa & tsunami)

| Pertanyaan | Benar | Salah | Penjelasan |
| --- | --- | --- | --- |
| Gempa! Komo di kamar. | Berlindung di bawah meja | Lari ke lift; Dekat jendela | Lindungi diri dari benda jatuh dan kaca. |
| Goyangan berhenti. Keluar lewat mana? | Tangga darurat | Lift; Lompat balkon | Lift bisa macet. |
| Gempa kuat di pantai! | Segera ke tempat tinggi | Menonton laut; Menunggu sirene | Jangan menunggu tanda lain. |

Barang penting: air minum, senter, kotak P3K, peluit. Barang iseng: bantal guling, konsol gim, setrika, pot bunga.

### Level 2: Rawa Basah (banjir & longsor)

| Pertanyaan | Benar | Salah | Penjelasan |
| --- | --- | --- | --- |
| Jalan banjir berarus deras. | Putar balik | Terobos; Berenang | Arus bisa menyeret. |
| Air mulai masuk rumah. Komo masih kering. | Matikan listrik lalu naik | Cabut kabel di air; Biarkan menyala | Air menghantarkan listrik. |
| Lereng bergemuruh! | Menjauh ke samping | Lurus ke bawah; Mendekat | Keluar dari jalur longsor. |

Barang penting: jas hujan, dokumen dalam plastik, makanan tahan lama, obat pribadi. Barang iseng: televisi, sepatu roda, akuarium, gitar.

### Level 3: Gunung Bara (erupsi)

| Pertanyaan | Benar | Salah | Penjelasan |
| --- | --- | --- | --- |
| Hujan abu! Komo harus keluar. | Pakai masker dan kacamata | Pakai lensa kontak; Tanpa pelindung | Abu mengiritasi mata dan napas. |
| Abu masuk ke rumah. | Tutup pintu dan jendela | Buka semua; Kipas-kipas abu | Cegah abu masuk. |
| Mau mengungsi. Lewat mana? | Jalur evakuasi resmi | Tepi sungai; Ke arah kawah | Lahar mengalir lewat lembah sungai. |

Barang penting: masker N95, kacamata pelindung, air minum, radio. Barang iseng: layang-layang, es krim, kamera mainan, sandal sebelah.

### Level 4: Hutan Asap (kebakaran)

| Pertanyaan | Benar | Salah | Penjelasan |
| --- | --- | --- | --- |
| Ruangan penuh asap! | Merunduk rendah | Lari tegak; Sembunyi di lemari | Asap panas berkumpul di atas. |
| Ada pintu tertutup. | Raba dengan punggung tangan | Langsung buka; Tendang | Pintu panas berarti ada api. |
| Udara luar penuh asap karhutla. | Tetap di dalam ruangan | Main bola di luar; Bakar sampah | Kurangi menghirup asap. |

Barang penting: masker N95, handuk, senter, peluit. Barang iseng: korek api, kembang api, balon, boneka besar.

### Level 5: Kota Pabrik (bahan kimia)

| Pertanyaan | Benar | Salah | Penjelasan |
| --- | --- | --- | --- |
| Gas bocor, angin ke arah Komo. | Menyingkir ke samping | Mendekat memotret; Turun ke basement | Keluar dari jalur sebaran gas. |
| Tangan kena cairan kimia! | Bilas air mengalir 20 menit | Oles pasta gigi; Gosok kain | Air menghilangkan zat kimia. |
| Petugas minta berlindung di dalam. | Tutup rapat, pantau info | Buka jendela; Keluar melihat | Ruang tertutup mengurangi paparan. |

Barang penting: radio, air bersih, baju ganti, kotak P3K. Barang iseng: parfum, pistol air, raket, bingkai foto.

## 8. Desain

### 8.1 Warna

```css
:root {
  --navy: #0E1089; --lime: #AFFB4F; --ink: #010048;
  --btn: #58B769; --btn-ink: #142C11; --coin: #F2BB41;
  --brick: #D89754; --water: #62ACC0; --white: #FFFFFF;
}
```

Latar gradasi lime ke navy. Jangan menaruh teks putih di atas lime.

### 8.2 Font
- Judul: **Bungee**, outline `--ink` tebal.
- Tombol dan angka: **Press Start 2P**, minimal 12px.
- Kalimat dan label kartu: **Nunito**, minimal 16px.

### 8.3 Komo (komponen `<Komo mood="..." />`)
Kepala bulat besar, badan kecil hijau-kecokelatan, helm kuning, mata besar, garis luar `--ink` tebal.

| Mood | Tampilan | Gerak |
| --- | --- | --- |
| idle | Senyum | Napas naik turun, berkedip |
| panic | Mata membesar | Gemetar, keringat |
| happy | Jempol | Melompat, koin berhamburan |
| oops | Muka cemong, helm miring | Goyang pelan |

Reaksi salah harus lucu dan ringan, tidak menampilkan cedera.

### 8.4 Layout
- Mobile first, mulai lebar 360px, kolom tengah maksimal 480px.
- Adegan di atas (sekitar 50% tinggi), pertanyaan, lalu 3 kartu sejajar atau bertumpuk.
- Semua terlihat tanpa menggulir di 360x740.
- Area ketuk minimal 56px.

### 8.5 Animasi dan suara
- Efek adegan: layar bergetar, air naik, abu turun, asap bergerak, awan gas.
- Gunakan `transform` dan `opacity` agar ringan.
- Bunyi: ketuk, benar, salah, stiker.
- Hormati `prefers-reduced-motion`.

## 9. Struktur folder

```
src/
  App.tsx
  components/  Komo, Button, ChoiceCard, SceneStage, Stars, Modal
  screens/     Home, IslandMap, SceneScreen, BagGame, StickerReward, StickerBook, Certificate
  icons/
  data/        levels.ts
  game/        reducer.ts, types.ts, shuffle.ts, stars.ts
  lib/         sound.ts, storage.ts
  styles/      tokens.css, global.css, animations.css
```

## 10. Kriteria penerimaan

- [ ] Dari Beranda ke kejadian pertama cukup 2 ketukan.
- [ ] Posisi kartu benar berubah-ubah.
- [ ] Pilihan salah tidak pernah mengakhiri permainan.
- [ ] Bintang dihitung sesuai bagian 5.
- [ ] Progres tetap ada setelah halaman dimuat ulang.
- [ ] Bisa dimainkan dengan keyboard; benar/salah ditandai ikon dan teks.
- [ ] Rapi di 360px, 768px, dan 1440px.

## 11. Tahapan

1. Setup proyek, token warna, font, komponen Button.
2. Komo dengan 4 mood.
3. Data, reducer, layar kejadian dan reaksi (Level 1 saja).
4. Peta pulau, bintang, penyimpanan.
5. Mini game tas, stiker, sertifikat.
6. Level 2 sampai 5, animasi adegan, suara.
7. Uji bagian 10, lalu deploy.

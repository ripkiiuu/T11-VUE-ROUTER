# T11-VUE-ROUTER: Wisata Lombok

Tugas 11 PWL. Aplikasi kecil pakai Vue 3 + Vue Router buat lihat-lihat destinasi wisata di Lombok. Temanya Lombok karena saya orang sini, jadi datanya juga tempat yang saya tahu.

| | |
|---|---|
| Nama | Muhammad Rifqy Habibi |
| NIM | F1D02410080 |
| Tema | Destinasi Wisata Lombok |

## Cara menjalankan

Butuh Node.js. Di folder project:

```bash
npm install
npm run dev
```

Lalu buka `http://localhost:5173` (kalau port itu dipakai, Vite akan kasih port lain, cek di terminal).

Kalau mau build:

```bash
npm run build
```

Hasilnya masuk ke folder `dist/`. Folder ini dan `node_modules` sengaja tidak di-push.

## Isi aplikasi

Datanya ada di `src/data/destinasi.js`: 7 destinasi, tiap destinasi punya `id`, `nama`, `kategori`, `lokasi`, `hargaTiket`, dan `deskripsi`. Harga tiketnya perkiraan, bukan harga resmi.

| Route | Halaman | Isinya |
|---|---|---|
| `/` | Home | Sambutan singkat + tombol ke daftar destinasi |
| `/destinasi` | Daftar | Semua destinasi dalam bentuk kartu (`v-for` + `:key`). Klik kartu untuk ke detail |
| `/destinasi/:id` | Detail | Semua data satu destinasi. Kalau id-nya tidak ada, muncul pesan "tidak ditemukan" dan tombol kembali |
| `/tentang` | Tentang | Nama, NIM, tema, dan jumlah data (dihitung dari `destinasi.length`, bukan ditulis manual) |
| `/:pathMatch(.*)*` | 404 | Muncul kalau URL-nya ngawur |

Halaman-halamannya ada di `src/views/`, daftar route-nya di `src/router/index.js`. Nama dan NIM juga saya taruh di footer supaya kelihatan di semua halaman.

## Pengujian

Saya coba tiga skenario dari soal: pindah halaman lewat menu, buka detail (yang ada dan yang tidak ada), dan buka URL asal-asalan.

| No | Screenshot | Keterangan |
|---|---|---|
| 1 | ![Home](screenshot/01-home.png) | Halaman Home, menu Home yang menyala. |
| 2 | ![Daftar](screenshot/02-daftar.png) | Pindah ke Daftar lewat menu, halaman tidak reload dan menu Destinasi yang menyala. |
| 3 | ![Detail](screenshot/03-detail.png) | Klik kartu Air Terjun Sendang Gile, masuk ke `/destinasi/3`. |
| 4 | ![Detail tidak ditemukan](screenshot/04-detail-tidak-ditemukan.png) | Buka `/destinasi/99`, muncul pesan tidak ditemukan + tombol kembali. |
| 5 | ![Tentang](screenshot/05-tentang.png) | Halaman Tentang, jumlah data 7 sesuai isi array. |
| 6 | ![404](screenshot/06-404.png) | Buka `/halaman-ngawur`, yang muncul halaman 404. |
| 7 | ![Build](screenshot/07-build.png) | `npm run build` jalan tanpa error (terminal bagian bawah). |

## Deklarasi penggunaan AI

Di tugas ini saya pakai AI (Claude) sebatas untuk membantu di beberapa bagian saja, bukan full dikerjakan AI. Rinciannya:

| Bagian | Sumber / Tool | Keterangan | Cara saya cek |
|---|---|---|---|
| Kode (router, `App.vue`, semua views) | Sendiri + Claude | Beberapa bagian kode saya kerjakan sendiri, tidak full AI; Claude saya pakai untuk membantu di bagian yang masih bingung | Saya jalankan, coba semua route satu-satu, lalu baca ulang kodenya sambil cocokkan dengan materi bagian Vue Router |
| Data destinasi | Google (tanpa AI) | Data 7 destinasi wisata di Lombok saya cari sendiri lewat Google | Nama tempat dan kabupatennya saya cek sendiri karena memang tempat di Lombok. Harga tiket saya tulis perkiraan karena bisa berubah |
| Error saat `npm run dev` | Claude | Cari tahu kenapa Vite tidak mau jalan di laptop saya dan cara membetulkannya | Saya terapkan solusinya lalu jalankan `npm install`, `npm run dev`, dan `npm run build` sampai semuanya berhasil |
| Screenshot | Sendiri (tanpa AI) | Semua screenshot (01–07) saya ambil sendiri langsung dari browser dan editor | Diambil langsung waktu saya mencoba semua skenario pengujian di aplikasi |
| README | Sendiri (tanpa AI) | Seluruh isi README saya tulis sendiri | Saya baca ulang untuk memastikan penjelasannya sesuai dengan isi kode dan hasil pengujian |

Contoh prompt yang saya pakai:

- Saya tanyakan beberapa bagian kode Vue Router yang masih kurang paham untuk dibantu arahkan atau lengkapi
- Saya tempel error dari terminal waktu `npm run dev` gagal, lalu minta dicari penyebab dan cara membetulkannya

## Kesimpulan dan kendala

**Bedanya `RouterLink` dengan `<a href>` biasa?**

Kalau pakai `<a href>`, browser minta halaman baru ke server. Semuanya dimuat ulang dari awal, dan data yang sedang ada di halaman ikut hilang. `RouterLink` tidak begitu: dia cuma ganti URL, lalu Vue Router menukar komponen di dalam `<RouterView />`. Halamannya tidak reload, jadi pindahnya cepat. Bonusnya, `RouterLink` otomatis kasih class `router-link-exact-active` ke link yang sedang aktif. Class itu yang saya pakai untuk mewarnai menu.

**Kenapa `route.params.id` harus diubah ke number dulu?**

Semua yang diambil dari URL itu string. Jadi `/destinasi/3` menghasilkan `"3"`, bukan `3`. Sementara `id` di data saya tipenya number. Kalau langsung dibandingkan pakai `===`, `"3" === 3` hasilnya `false` (karena tipenya beda), dan datanya tidak akan pernah ketemu. Makanya saya pakai `Number(route.params.id)`. Kalau id-nya huruf, misalnya `/destinasi/abc`, hasilnya `NaN`, `find()` tidak menemukan apa-apa, dan yang tampil pesan "tidak ditemukan".

**Kendala**

1. **Vite tidak mau jalan di laptop saya.** Pertama kali `npm run dev`, langsung error `Cannot find native binding`. Di bagian bawah error-nya ada tulisan `An Application Control policy has blocked this file`. Ternyata Windows (Smart App Control) memblokir file `.node` yang dipakai Vite 8 untuk build. Install ulang `node_modules` tidak membantu. Sempat dicoba pakai versi WebAssembly dari rolldown, tapi versi itu tidak bisa membaca path `D:\`. Akhirnya pakai Vite 7, lalu di `package.json` saya tambahkan `overrides` supaya `rollup` dan `esbuild` diganti versi WebAssembly-nya (`@rollup/wasm-node` dan `esbuild-wasm`). Sekarang jalan, cuma build-nya sedikit lebih lambat. Saya tidak mematikan Smart App Control karena itu fitur keamanan.
2. **Menu Destinasi tidak menyala di halaman detail.** Ketahuan waktu dites. `router-link-active` ternyata hanya terpasang kalau route detail-nya route anak (nested), sedangkan punya saya route terpisah. Solusinya, link Destinasi saya kasih class tambahan `aktif` kalau path-nya diawali `/destinasi`.

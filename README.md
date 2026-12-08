# OJIC — Osaka Japan Indonesia Community

Landing page komunitas Osaka yang mempertemukan orang Jepang dan Indonesia melalui bahasa, budaya lokal, dan pertemanan. Halaman saat ini adalah company profile satu halaman dengan konten contoh; belum terhubung ke pendaftaran maupun backend konten.

## Teknologi

- Laravel, Inertia.js, React, dan Vite.
- GSAP + ScrollTrigger untuk reveal judul saat section masuk viewport.
- Motion untuk animasi masuk dan interaksi kartu.
- Penekanan judul memakai warna statis; implementasi Rough Notation tetap tersedia, tetapi sementara tidak dipakai.
- Smooth anchor scroll native CSS, tanpa Lenis.
- Zen Kaku Gothic New untuk Latin dan Jepang; font ini tersedia di Google Fonts di bawah SIL Open Font License 1.1.

## Menjalankan project

```bash
npm install
npm run dev
```

Untuk membuat bundle produksi:

```bash
npm run build
```

Jalankan Laravel melalui lingkungan PHP yang biasa digunakan project ini. Route `/` merender halaman Inertia `FrontEnd/Home/Welcome`.

## Struktur halaman

- Page composer: `resources/js/Pages/FrontEnd/Home/Welcome.jsx`
- Layout frontend: `resources/js/Layouts/FrontEndLayout.jsx`
- Komponen publik bersama: `resources/js/Pages/FrontEnd/Components/`
- Section halaman utama: `resources/js/Pages/FrontEnd/Home/Sections/`
- Provider bahasa: `resources/js/Contexts/LanguageContext.jsx`
- Copy bahasa Inggris, Indonesia, dan Jepang: `resources/js/Data/en.js`, `id.js`, dan `ja.js`
- URL foto contoh bersama: `resources/js/Data/media.js`
- Animasi scroll dan reveal: `resources/js/Pages/FrontEnd/Hooks/`
- Layout dan halaman backend: `resources/js/Layouts/BackEndLayout.jsx` dan `resources/js/Pages/BackEnd/`

Bahasa Inggris menjadi default; pilihan bahasa terakhir disimpan di `localStorage`. Theme light/dark memakai `ThemeContext` yang sudah tersedia. Navbar dan CTA hanya menuju section pada halaman utama.

Konten mencakup hero, tentang komunitas, statistik, benefit, galeri, news, event, pengurus, partner, testimoni, FAQ, CTA, dan footer. Angka, berita, acara, nama pengurus, mitra, dan testimoni merupakan data dummy dan diberi keterangan di halaman.
Hero memiliki tiga pilihan pengalaman—berbincang, kuliner, atau menjelajah Osaka—yang mengubah visual, deskripsi, dan CTA tanpa carousel otomatis.

## Lisensi aset dan animasi

- Zen Kaku Gothic New menggunakan SIL Open Font License 1.1: [lisensi font](https://github.com/google/fonts/blob/main/ofl/zenkakugothicnew/OFL.txt).
- Motion dan Rough Notation menggunakan MIT.
- GSAP menggunakan [Standard “No Charge” License](https://gsap.com/community/standard-license/) untuk penggunaan web/app umum; ada batasan khusus terhadap builder visual no-code yang bersaing dengan Webflow.
- GSAP ScrollTrigger termasuk dalam distribusi GSAP.

Foto menggunakan URL Unsplash sementara dan harus diganti atau dipastikan izin penggunaannya sebelum peluncuran publik.

Detail produk dan teknis ada di [PRD.md](./PRD.md), [DESIGN.md](./DESIGN.md), dan [ARCHITECTURE.md](./ARCHITECTURE.md).

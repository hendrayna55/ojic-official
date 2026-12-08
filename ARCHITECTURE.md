# Architecture — OJIC Landing Page

## Stack

- Laravel melayani route dan view Inertia.
- Inertia React 2 + React 18 merender halaman dari Vite.
- Tailwind tetap tersedia untuk utility; landing page memakai custom properties dan komponen CSS di `resources/css/app.css`.
- `gsap` + ScrollTrigger: reveal judul saat masuk viewport.
- `motion`: reveal dan interaksi hover card.
- `rough-notation`: dependency dipertahankan, tetapi tidak aktif digunakan pada halaman saat ini.
- Native CSS `scroll-behavior` menyediakan smooth scrolling; tidak ada Lenis dependency atau scroll loop khusus.

## Struktur halaman

```text
resources/js/
├── app.jsx
└── Pages/
    └── FrontEnd/
        ├── Contexts/
        │   └── LanguageContext.jsx
        └── Home/
            ├── Welcome.jsx
            ├── components/
            │   ├── section components
            │   └── shared UI components
            ├── data/
            │   ├── en.js
            │   ├── id.js
            │   ├── ja.js
            │   ├── index.js
            │   ├── media.js
            └── hooks/
                └── useHomepageAnimations.js
```

`Pages/FrontEnd/` menjadi batas area publik. Halaman backend/admin dapat ditambahkan sebagai `Pages/BackEnd/` tanpa bercampur dengan komponen landing page.

## Alur request dan data

1. `routes/web.php` merender komponen Inertia `FrontEnd/Home/Welcome` pada `/`.
2. `resources/js/app.jsx` menemukan page melalui glob `./Pages/**/*.jsx` dengan pengecualian folder helper FrontEnd, lalu membungkus seluruh page dengan `LanguageProvider`, `AlertProvider`, dan `ThemeProvider`.
3. `LanguageProvider` memilih locale `en` secara default, memuat preferensi `ojic-language` dari `localStorage`, dan menyediakan copy statis bagi komponen lewat `useLanguage()`.
4. Setiap locale memiliki berkas sendiri di `Home/data/`; `index.js` mengekspos registry bahasa dan copy pilihan pengalaman hero. URL foto dummy dikelola di `media.js`.
5. `Welcome.jsx` menggabungkan komponen section. Seluruh menu menggunakan anchor dalam halaman utama.
6. `ThemeProvider` mengatur class `dark` dan `color-scheme` pada elemen root. Landing page menggunakan token CSS yang merespons class tersebut.
7. Tidak ada request API, form submit, atau route halaman lain pada MVP.

## Keputusan teknis

- **Pisahkan section dari page composer:** setiap section dapat dirawat/diganti sendiri dan layout page tetap ringkas.
- **Pisahkan locale:** copy EN, ID, dan JA berkembang secara mandiri tanpa satu dictionary multilingual yang menumpuk.
- **Anchor internal:** memenuhi navigasi navbar tanpa membuat halaman baru dan tetap bekerja sebagai progressive enhancement.
- **Native scrolling:** browser mengelola anchor smooth scrolling; `prefers-reduced-motion` memulihkannya menjadi auto.
- **Motion berbasis preference:** animasi diinisialisasi hanya jika pengguna tidak meminta reduced motion. GSAP context dibersihkan saat bahasa berubah atau page unmount.
- **Pilihan hero tanpa autoplay:** tombol native memilih satu dari tiga jalur perkenalan, memperbarui visual/copy/CTA, dan mengumumkan perubahan bagi pembaca layar.
- **Rough Notation sementara tidak aktif:** dependency dan komponen `HighlightedText` dipertahankan; penekanan hero menggunakan warna statis.
- **Lisensi:** Zen Kaku Gothic New memakai SIL Open Font License 1.1; Motion dan Rough Notation memakai MIT; GSAP menggunakan Standard “No Charge” License untuk penggunaan web/app umum, dengan batasan untuk builder visual no-code yang bersaing dengan Webflow. Referensi: https://gsap.com/community/standard-license/.

## Batasan dan langkah integrasi

- Statistik, news, event, pengurus, mitra, dan testimoni bersifat dummy serta ditandai sebagai contoh pada UI.
- Registrasi, RSVP, dan CMS harus disambungkan setelah endpoint dan tujuan CTA disepakati.
- Foto remote harus diganti atau dipastikan hak pakainya sebelum peluncuran publik.
- Theme toggle global yang ada pada aplikasi tetap dikelola oleh `ThemeContext`.

# Design — OJIC Landing Page

## Arah visual

Identitas editorial Kansai: hangat seperti kertas washi, tegas dengan merah vermilion, dan diseimbangkan indigo seperti tinta. Layout bersih dengan bentuk meterai, komposisi asimetris, detail tipografi Jepang, serta aksen Naniwa/Nusantara. Tidak memakai simbol bendera sebagai dekorasi berlebihan.

## Design system

### Warna

| Token | Light | Dark |
| --- | --- | --- |
| Vermilion | `#B4232F` | `#F17D78` |
| CTA | `#B4232F` | `#A9212D` |
| Indigo | `#293B58` | `#A6B8D5` |
| Text utama | `#292824` | `#F4EFE6` |
| Text sekunder | `#68645E` | `#C1BAAF` |
| Washi / page | `#FAF6ED` | `#171B23` |
| Surface | `#FFFDF8` | `#202630` |
| Soft surface | `#F1EBDF` | `#242C38` |
| Border | `#E3DACB` | `#3A424E` |

Token didefinisikan sebagai custom properties di `resources/css/app.css`. Dark mode mengikuti class `dark` pada root dokumen.

### Tipografi dan bentuk

- Zen Kaku Gothic New memberi bentuk Latin dan Jepang yang konsisten; stack menyediakan fallback Jepang sistem.
- Judul memiliki skala fluid dan line-height lega untuk karakter Jepang.
- Card memakai sudut sederhana dan CTA berbentuk pill. Hero baru memakai komposisi editorial asimetris: headline besar, kartu foto berlengkung, serta tiga pilihan pengalaman yang mengubah foto, copy, dan CTA.
- Konten dibatasi sekitar 1160px dengan spacing fluid.

## Alur UX

1. Navbar melayang menyediakan anchor ke komunitas, manfaat, momen, acara, dan FAQ; kontrol bahasa ada di navbar.
2. Hero mengundang pengunjung memilih cara berkenalan dengan Osaka: percakapan bahasa, kuliner, atau jelajah lokal. Pilihan memperbarui teaser, foto, dan CTA yang mengarah ke section terkait.
3. About dan statistik menjelaskan komunitas serta menandai data contoh.
4. Benefit, galeri, news, event, pengurus, partner, dan testimoni menjelaskan pengalaman yang ditawarkan; data contoh diberi label.
5. FAQ menjawab pertanyaan calon anggota.
6. CTA akhir mengarahkan ke bagian temu komunitas; fungsi pendaftaran belum tersedia.

## Komponen

- `Navigation`: menu anchor, pemilih bahasa, dan layout floating/responsif.
- `Footer`: footer publik di `FrontEnd/Components/`.
- Section di `Home/Sections/`: Hero, About, Stats, Benefits, Gallery, News, Events, Team, Partners, Testimonials, FAQ, dan Join.
- `SectionHeading` dan `AnimatedHeading`: pola heading dan animasi judul saat discroll.
- `HeroSection`: headline, pilihan pengalaman dengan status tombol terpilih, foto dan deskripsi dinamis, serta pengumuman perubahan untuk pembaca layar.
- `RevealCard`: animasi masuk/hover menggunakan Motion.
- `HighlightedText`: implementasi Rough Notation dipertahankan, tetapi sementara tidak digunakan; hero memakai penekanan warna statis.

## Aksesibilitas dan motion

- Sediakan landmark, heading konsisten, skip link, link anchor, focus-visible, label pemilih bahasa, alt text, dan elemen `details/summary`.
- `prefers-reduced-motion` menonaktifkan smooth scrolling dan animasi non-esensial; konten hero tetap dapat dipilih tanpa transisi.
- Hero tidak memakai autoplay atau animasi loop; pilihan pengalaman dapat dioperasikan dengan keyboard dan statusnya tidak hanya dibedakan oleh warna.
- Perubahan bahasa memperbarui `lang` dokumen. Bahasa default `en`.
